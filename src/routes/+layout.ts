import type { LayoutLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: LayoutLoad = async ({ data, url }) => {
	const auth = data.auth;
	const path = url.pathname;

	const protectedRoutes = ['/dashboard', '/profile', '/admin'];
	const isProtected = protectedRoutes.some((p) => path.startsWith(p));

	if (isProtected && !auth) {
		throw redirect(303, '/login');
	}

    if (path.startsWith('/admin') && (auth as any)?.user?.role !== 'admin') {
		throw redirect(303, '/dashboard');
	}

    return { auth };
};
