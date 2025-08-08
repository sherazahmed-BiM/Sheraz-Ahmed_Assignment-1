import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { users } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { createSession } from '$lib/server/session';

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        try {
            const data = await request.formData();
            const email = data.get('email') as string;
            const password = data.get('password') as string;

            if (!email || !password) {
                return fail(400, { error: 'Email and password are required' });
            }

            // Manual validation + cookie session (fallback flow to keep app working)
            const user = await db.query.users.findFirst({ where: eq(users.email, email) });
            if (!user || !user.password) return fail(400, { error: 'Invalid email or password' });
            if (!user.emailVerified) return fail(400, { error: 'Please verify your email before logging in.' });
            const ok = await bcrypt.compare(password, user.password);
            if (!ok) return fail(400, { error: 'Invalid email or password' });
            await createSession(cookies as any, user.id);
            // Redirect after successful login
            throw redirect(303, '/dashboard');
        } catch (err: unknown) {
            // Re-throw SvelteKit redirects
            if (err && typeof err === 'object' && 'status' in err && 'location' in err) {
                throw err as any;
            }
            console.error('Login error:', err);
            return fail(500, { error: 'Login failed. Please try again.' });
        }
    }
};
