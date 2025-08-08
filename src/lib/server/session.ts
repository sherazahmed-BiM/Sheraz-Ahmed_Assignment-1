import { db } from './db';
import { users } from './db/schema';
import { eq } from 'drizzle-orm';
import type { RequestEvent, Cookies } from '@sveltejs/kit';

export async function getSession(event: RequestEvent) {
	const sessionId = event.cookies.get('auth_session');
	
	if (!sessionId) {
		return null;
	}

	try {
		const user = await db.query.users.findFirst({
			where: eq(users.id, sessionId)
		});

		if (!user || !user.isActive) {
			return null;
		}

		return {
			user: {
				id: user.id,
				email: user.email,
				name: user.name,
				role: user.role
			}
		};
	} catch (error) {
		console.error('Session error:', error);
		return null;
	}
}

export async function createSession(cookies: Cookies, userId: string) {
    cookies.set('auth_session', userId, {
		path: '/',
		httpOnly: true,
		secure: false, // Set to true in production
		sameSite: 'lax',
		maxAge: 60 * 60 * 24 * 30 // 30 days
	});
}

export async function destroySession(event: RequestEvent) {
	event.cookies.delete('auth_session', { path: '/' });
}
