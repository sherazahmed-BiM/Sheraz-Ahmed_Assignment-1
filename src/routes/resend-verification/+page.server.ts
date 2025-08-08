import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { users, emailVerificationTokens } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { sendVerificationEmail } from '$lib/server/email';
import { fail } from '@sveltejs/kit';

export const load: PageServerLoad = async () => {
  return {};
};

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const email = (data.get('email') as string)?.trim().toLowerCase();
    if (!email || !email.includes('@')) return fail(400, { error: 'Enter a valid email' });

    const user = await db.query.users.findFirst({ where: eq(users.email, email) });
    if (!user) return { success: true }; // do not reveal
    if (user.emailVerified) return { success: true };

    const rawToken = crypto.randomUUID();
    const tokenHash = await bcrypt.hash(rawToken, 12);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await db.insert(emailVerificationTokens).values({ userId: user.id, tokenHash, expiresAt });

    await sendVerificationEmail({ to: email, rawToken });

    return { success: true };
  }
};
