import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { users, emailVerificationOtps } from '$lib/server/db/schema';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';
import { getEmailTransporter } from '$lib/server/email';
import nodemailer from 'nodemailer';
import { env } from '$env/dynamic/private';
import { signIn } from '$lib/server/auth';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
        const password = data.get('password') as string;
        const confirm = data.get('confirm') as string;
		const name = data.get('name') as string;

		// Validation
        if (!email || !password || !name || !confirm) {
			return fail(400, { error: 'All fields are required' });
		}

        if (password.length < 6) {
			return fail(400, { error: 'Password must be at least 6 characters long' });
		}

        if (password !== confirm) {
            return fail(400, { error: 'Passwords do not match' });
        }

		if (!email.includes('@')) {
			return fail(400, { error: 'Please enter a valid email address' });
		}

        try {
			// Check if user already exists
			const existingUser = await db.query.users.findFirst({
				where: eq(users.email, email)
			});

			if (existingUser) {
				return fail(400, { error: 'User with this email already exists' });
			}

			// Hash password
			const hashedPassword = await bcrypt.hash(password, 12);

			// Create user
			await db.insert(users).values({
				id: crypto.randomUUID(),
				email,
				password: hashedPassword,
				name,
				role: 'user'
			});

        } catch (error) {
            console.error('Registration error:', error);
            return fail(500, { error: 'Failed to create account. Please try again.' });
        }

        try {
            // Generate 6-digit OTP (expires in 10 minutes)
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const otpHash = await bcrypt.hash(otp, 12);
            const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

            // Find created user (by email)
            const createdUser = await db.query.users.findFirst({ where: eq(users.email, email) });
            if (!createdUser) return fail(500, { error: 'User creation failed' });

            // Upsert/insert OTP (overwrite any existing)
            await db.delete(emailVerificationOtps).where(eq(emailVerificationOtps.userId, createdUser.id));
            await db.insert(emailVerificationOtps).values({
                userId: createdUser.id,
                otpHash,
                expiresAt
            });

            // Send OTP email
            const { transporter, usesEthereal } = await getEmailTransporter();
            const info = await transporter.sendMail({
                from: env.MAIL_FROM || env.EMAIL_ID || 'no-reply@authapp.local',
                to: email,
                subject: 'Your verification code for Auth App',
                text: `Your verification code is: ${otp}\nThis code will expire in 10 minutes.`
            });

            // Log OTP in development to aid testing when SMTP is unavailable
            if (process.env.NODE_ENV !== 'production') {
                console.log('[DEV] OTP for', email, '=>', otp);
                if (usesEthereal) {
                    const preview = nodemailer.getTestMessageUrl(info);
                    if (preview) console.log('[DEV] Ethereal email preview URL:', preview);
                }
            }

            // Redirect directly to OTP page (more robust than client-side redirect)
            throw redirect(303, `/verify-otp?userId=${encodeURIComponent(createdUser.id)}`);
        } catch (error) {
            console.error('OTP/email error:', error);
            // Still proceed to OTP page; user can request resend
            const createdUser = await db.query.users.findFirst({ where: eq(users.email, email) });
            if (!createdUser) return fail(500, { error: 'Failed to prepare verification. Please try again.' });
            throw redirect(303, `/verify-otp?userId=${encodeURIComponent(createdUser.id)}`);
        }
	}
};
