import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { users, emailVerificationOtps } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { fail } from '@sveltejs/kit';

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const userId = (data.get('userId') as string | null)?.trim() || '';
    const otp = (data.get('otp') as string | null)?.trim() || '';

    if (!userId || !otp) return fail(400, { error: 'Invalid request' });
    if (!/^\d{6}$/.test(otp)) return fail(400, { error: 'Code must be 6 digits' });

    const row = await db.query.emailVerificationOtps.findFirst({ where: eq(emailVerificationOtps.userId, userId) });
    if (!row) return fail(400, { error: 'No code found for this user. Please resend a new code.' });
    if (row.expiresAt < new Date()) return fail(400, { error: 'Code has expired. Please resend a new code.' });

    if ((row.attempts ?? 0) >= 5) return fail(429, { error: 'Too many attempts. Please resend a new code.' });

    const ok = await bcrypt.compare(otp, row.otpHash);
    if (!ok) {
      await db
        .update(emailVerificationOtps)
        .set({ attempts: (row.attempts ?? 0) + 1 })
        .where(eq(emailVerificationOtps.id, row.id));
      return fail(400, { error: 'Invalid code. Please try again.' });
    }

    await db.update(users).set({ emailVerified: new Date() }).where(eq(users.id, userId));
    await db.delete(emailVerificationOtps).where(eq(emailVerificationOtps.id, row.id));

    return { success: true } as const;
  }
};

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  return {};
};
