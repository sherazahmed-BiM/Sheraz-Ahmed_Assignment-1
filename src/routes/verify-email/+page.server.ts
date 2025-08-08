import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { users, emailVerificationTokens } from '$lib/server/db/schema';
import { eq, and, lt } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

export const load: PageServerLoad = async ({ url }) => {
  const token = url.searchParams.get('token');
  const email = url.searchParams.get('email');

  if (!token || !email) {
    return { status: 'error', message: 'Invalid verification link.' };
  }

  // Find user by email
  const user = await db.query.users.findFirst({ where: eq(users.email, email) });
  if (!user) return { status: 'error', message: 'Invalid verification link.' };

  // Get the latest token for the user
  const tokenRow = await db.query.emailVerificationTokens.findFirst({
    where: eq(emailVerificationTokens.userId, user.id)
  });

  if (!tokenRow) return { status: 'error', message: 'Verification link is invalid or expired.' };
  if (tokenRow.expiresAt < new Date()) return { status: 'error', message: 'Verification link has expired.' };

  const ok = await bcrypt.compare(token, tokenRow.tokenHash);
  if (!ok) return { status: 'error', message: 'Verification link is invalid.' };

  // Mark user verified and delete token
  await db.update(users).set({ emailVerified: new Date() }).where(eq(users.id, user.id));
  await db.delete(emailVerificationTokens).where(eq(emailVerificationTokens.id, tokenRow.id));

  return { status: 'success', message: 'Email verified! You can now log in.' };
};
