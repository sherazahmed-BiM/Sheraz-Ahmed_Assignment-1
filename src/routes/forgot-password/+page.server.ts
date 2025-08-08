import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { users, passwordResetOtps } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { fail } from '@sveltejs/kit';
import { getEmailTransporter } from '$lib/server/email';
import { env } from '$env/dynamic/private';

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const email = (data.get('email') as string | null)?.trim().toLowerCase();
    if (!email || !email.includes('@')) return fail(400, { error: 'Enter a valid email' });

    const user = await db.query.users.findFirst({ where: eq(users.email, email) });
    if (!user) return { success: true };

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otp, 12);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await db.delete(passwordResetOtps).where(eq(passwordResetOtps.userId, user.id));
    await db.insert(passwordResetOtps).values({ userId: user.id, otpHash, expiresAt, attempts: 0 });

    try {
      const { transporter } = await getEmailTransporter();
      await transporter.sendMail({
        from: env.MAIL_FROM || env.EMAIL_ID || 'no-reply@authapp.local',
        to: email,
        subject: 'Your password reset code',
        text: `Your code is: ${otp}\nThis code will expire in 10 minutes.`
      });
    } catch (err) {
      console.error('Forgot password email error:', err);
    }

    return { success: true, userId: user.id };
  }
};


