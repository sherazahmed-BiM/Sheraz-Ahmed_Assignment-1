import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { eq, and, count } from 'drizzle-orm';

export const load: PageServerLoad = async ({ locals }) => {
    const session = await locals.getSession?.();
    if ((session?.user as any)?.role !== 'admin') {
		throw redirect(303, '/dashboard');
	}

	try {
		// Get all users
		const allUsers = await db.query.users.findMany({
			orderBy: (users, { desc }) => [desc(users.createdAt)]
		});

		// Get statistics
		const totalUsers = await db.select({ count: count() }).from(users);
		const activeUsers = await db.select({ count: count() }).from(users).where(eq(users.isActive, true));
		const adminUsers = await db.select({ count: count() }).from(users).where(eq(users.role, 'admin'));

		return {
			users: allUsers,
			stats: {
				totalUsers: totalUsers[0].count,
				activeUsers: activeUsers[0].count,
				adminUsers: adminUsers[0].count
			}
		};
	} catch (error) {
		console.error('Admin load error:', error);
		throw redirect(500, '/dashboard');
	}
};

export const actions: Actions = {
    toggleRole: async ({ request, locals }) => {
        const session = await locals.getSession?.();
        if ((session?.user as any)?.role !== 'admin') {
			return fail(403, { error: 'Unauthorized' });
		}

		const data = await request.formData();
		const userId = data.get('userId') as string;

		if (!userId) {
			return fail(400, { error: 'User ID is required' });
		}

		try {
			const user = await db.query.users.findFirst({
				where: eq(users.id, userId)
			});

			if (!user) {
				return fail(400, { error: 'User not found' });
			}

			// Prevent admin from removing their own admin role
            if (user.id === (session?.user as any).id) {
				return fail(400, { error: 'Cannot modify your own role' });
			}

			const newRole = user.role === 'admin' ? 'user' : 'admin';

			await db.update(users)
				.set({ role: newRole })
				.where(eq(users.id, userId));

			return { success: true };
		} catch (error) {
			console.error('Toggle role error:', error);
			return fail(500, { error: 'Failed to update user role' });
		}
	},

    toggleStatus: async ({ request, locals }) => {
        const session = await locals.getSession?.();
        if ((session?.user as any)?.role !== 'admin') {
			return fail(403, { error: 'Unauthorized' });
		}

		const data = await request.formData();
		const userId = data.get('userId') as string;

		if (!userId) {
			return fail(400, { error: 'User ID is required' });
		}

		try {
			const user = await db.query.users.findFirst({
				where: eq(users.id, userId)
			});

			if (!user) {
				return fail(400, { error: 'User not found' });
			}

			// Prevent admin from deactivating themselves
            if (user.id === (session?.user as any).id) {
				return fail(400, { error: 'Cannot deactivate your own account' });
			}

			const newStatus = !user.isActive;

			await db.update(users)
				.set({ isActive: newStatus })
				.where(eq(users.id, userId));

			return { success: true };
		} catch (error) {
			console.error('Toggle status error:', error);
			return fail(500, { error: 'Failed to update user status' });
		}
	}
};
