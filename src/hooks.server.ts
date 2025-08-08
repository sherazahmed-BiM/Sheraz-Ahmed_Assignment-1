import { redirect, type Handle } from '@sveltejs/kit';
import { getSession } from '$lib/server/session';

export const handle: Handle = async ({ event, resolve }) => {
    // Attach session to locals via event.locals.auth for layout usage
    event.locals.auth = await getSession(event) as any;

    const pathname = event.url.pathname;
    const publicPaths = new Set<string>([
        '/',
        '/login',
        '/register',
        '/logout',
        '/verify-otp',
        '/resend-otp',
        '/verify-email',
        '/resend-verification',
        '/forgot-password',
        '/forgot-password/verify',
        '/forgot-password/reset',
        // Dev-only debug route to test email sending
        ...(process.env.NODE_ENV !== 'production' ? ['/debug/send-test-email'] : [])
    ]);
    const isPublic = publicPaths.has(pathname);

    if (!isPublic && !event.locals.auth) {
        throw redirect(303, '/login');
    }

    if (pathname.startsWith('/admin')) {
        const role = (event.locals.auth as any)?.user?.role;
        if (role !== 'admin') throw redirect(303, '/dashboard');
    }

    return resolve(event);
};
