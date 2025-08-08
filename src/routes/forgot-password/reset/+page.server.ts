import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { users, passwordResetTokens } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { fail } from '@sveltejs/kit';

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const password = (data.get('password') as string | null) || '';
    const confirm = (data.get('confirm') as string | null) || '';
    const token = (data.get('token') as string | null) || '';
    const userId = (data.get('userId') as string | null) || '';

    if (!password || !confirm || !token || !userId) return fail(400, { error: 'Invalid request' });
    if (password !== confirm) return fail(400, { error: 'Passwords do not match' });
    if (password.length < 6) return fail(400, { error: 'Password must be at least 6 characters' });

    // Read the most recent token for this user
    const row = await db.query.passwordResetTokens.findFirst({ where: eq(passwordResetTokens.userId, userId) });
    if (!row) return fail(400, { error: 'Invalid or expired reset token. Please restart the reset flow.' });
    if (row.expiresAt < new Date()) return fail(400, { error: 'Reset token has expired. Please restart the reset flow.' });

    const tokenValid = await bcrypt.compare(token, row.tokenHash);
    if (!tokenValid) return fail(400, { error: 'Invalid or expired reset token. Please restart the reset flow.' });

    const hashed = await bcrypt.hash(password, 12);
    await db.update(users).set({ password: hashed }).where(eq(users.id, row.userId));
    await db.delete(passwordResetTokens).where(eq(passwordResetTokens.id, row.id));

    return { success: true } as const;
  }
};


