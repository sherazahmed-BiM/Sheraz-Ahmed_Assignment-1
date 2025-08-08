import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { users, emailVerificationOtps } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { getEmailTransporter } from '$lib/server/email';
import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const POST: RequestHandler = async ({ request }) => {
  const data = await request.formData();
  const userId = data.get('userId') as string;
  if (!userId) return json({ error: 'Invalid request' }, { status: 400 });

  const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
  if (!user) return json({ success: true });
  if (user.emailVerified) return json({ success: true });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpHash = await bcrypt.hash(otp, 12);
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  await db.delete(emailVerificationOtps).where(eq(emailVerificationOtps.userId, userId));
  await db.insert(emailVerificationOtps).values({ userId, otpHash, expiresAt, attempts: 0 });

  const { transporter } = await getEmailTransporter();
  await transporter.sendMail({
    from: env.MAIL_FROM || env.EMAIL_ID || 'no-reply@authapp.local',
    to: user.email,
    subject: 'Your verification code for Auth App',
    text: `Your verification code is: ${otp}\nThis code will expire in 10 minutes.`
  });

  return json({ success: true });
};
