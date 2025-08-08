import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
    // Use the session attached in hooks
    return { auth: locals.auth };
};
