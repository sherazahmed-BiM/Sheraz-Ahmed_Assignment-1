import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const session = locals.auth as any;
        if (!session?.user) {
            throw redirect(303, '/login');
        }

        const data = await request.formData();
        const name = data.get('name') as string;
        const email = data.get('email') as string;
        const currentPassword = data.get('currentPassword') as string;
        const newPassword = data.get('newPassword') as string;

		// Validation
        if (!name || !email) {
			return fail(400, { error: 'Name and email are required' });
		}

		if (!email.includes('@')) {
			return fail(400, { error: 'Please enter a valid email address' });
		}
        if (!currentPassword) {
            return fail(400, { error: 'Current password is required to update your profile' });
        }

        try {
            // Get current user
            const currentUser = await db.query.users.findFirst({
                where: eq(users.id, session.user.id)
            });

			if (!currentUser) {
				return fail(400, { error: 'User not found' });
			}

            // Require and verify current password for ANY profile update
            if (!currentUser.password) {
                return fail(400, { error: 'Your account does not have a password set. Please contact support.' });
            }
            const isPasswordValid = await bcrypt.compare(currentPassword, currentUser.password);
            if (!isPasswordValid) {
                return fail(400, { error: 'Current password is incorrect' });
            }

			// Check if email is already taken by another user
			if (email !== currentUser.email) {
				const existingUser = await db.query.users.findFirst({
					where: eq(users.email, email)
				});

				if (existingUser && existingUser.id !== currentUser.id) {
					return fail(400, { error: 'Email is already taken by another user' });
				}
			}

			// Prepare update data
			const updateData: any = {
				name,
				email,
				updatedAt: new Date()
			};

			// Hash new password if provided
			if (newPassword) {
				if (newPassword.length < 6) {
					return fail(400, { error: 'New password must be at least 6 characters long' });
				}
				updateData.password = await bcrypt.hash(newPassword, 12);
			}

			// Update user
			await db.update(users)
				.set(updateData)
				.where(eq(users.id, currentUser.id));

			return { success: 'Profile updated successfully' };
		} catch (error) {
			console.error('Profile update error:', error);
			return fail(500, { error: 'Failed to update profile. Please try again.' });
		}
	}
};
