import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { passwordResetOtps, passwordResetTokens } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { fail } from '@sveltejs/kit';

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const userId = (data.get('userId') as string | null)?.trim() || '';
    const otp = (data.get('otp') as string | null)?.trim() || '';
    if (!userId || !/^\d{6}$/.test(otp)) return fail(400, { error: 'Enter a valid 6-digit code' });

    const row = await db.query.passwordResetOtps.findFirst({ where: eq(passwordResetOtps.userId, userId) });
    if (!row) return fail(400, { error: 'No code found. Please restart the reset flow.' });
    if (row.expiresAt < new Date()) return fail(400, { error: 'Code expired. Please request a new one.' });
    if ((row.attempts ?? 0) >= 5) return fail(429, { error: 'Too many attempts. Please request a new code.' });

    const ok = await bcrypt.compare(otp, row.otpHash);
    if (!ok) {
      await db.update(passwordResetOtps).set({ attempts: (row.attempts ?? 0) + 1 }).where(eq(passwordResetOtps.id, row.id));
      return fail(400, { error: 'Incorrect code' });
    }

    const rawToken = crypto.randomUUID();
    const tokenHash = await bcrypt.hash(rawToken, 12);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    // Ensure only one active reset token per user
    await db.delete(passwordResetTokens).where(eq(passwordResetTokens.userId, userId));
    await db.insert(passwordResetTokens).values({ userId, tokenHash, expiresAt });
    await db.delete(passwordResetOtps).where(eq(passwordResetOtps.id, row.id));

    return { token: rawToken, userId } as const;
  }
};


