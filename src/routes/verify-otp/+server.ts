import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { users, emailVerificationOtps } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request }) => {
  const data = await request.formData();
  const userId = (data.get('userId') as string | null)?.trim() || '';
  const otp = (data.get('otp') as string | null)?.trim() || '';

  if (!userId || !otp) return json({ error: 'Invalid request' }, { status: 400 });
  if (!/^\d{6}$/.test(otp)) return json({ error: 'Code must be 6 digits' }, { status: 400 });

  const row = await db.query.emailVerificationOtps.findFirst({ where: eq(emailVerificationOtps.userId, userId) });
  if (!row) return json({ error: 'No code found for this user. Please resend a new code.' }, { status: 400 });
  if (row.expiresAt < new Date()) return json({ error: 'Code has expired. Please resend a new code.' }, { status: 400 });

  // Optional: increment attempts to mitigate brute force
  if ((row.attempts ?? 0) >= 5) return json({ error: 'Too many attempts. Please resend a new code.' }, { status: 429 });

  const ok = await bcrypt.compare(otp, row.otpHash);
  if (!ok) {
    await db.update(emailVerificationOtps).set({ attempts: (row.attempts ?? 0) + 1 }).where(eq(emailVerificationOtps.id, row.id));
    return json({ error: 'Invalid code. Please try again.' }, { status: 400 });
  }

  await db.update(users).set({ emailVerified: new Date() }).where(eq(users.id, userId));
  await db.delete(emailVerificationOtps).where(eq(emailVerificationOtps.id, row.id));

  return json({ success: true });
};
