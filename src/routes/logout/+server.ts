import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ cookies }) => {
    cookies.delete('auth_session', { path: '/' });
    // Ensure no cached content is shown
    throw redirect(303, '/login');
};
