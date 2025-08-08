import { pgTable, serial, text, timestamp, varchar, boolean, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table - Auth.js compatible
export const users = pgTable('users', {
	id: varchar('id', { length: 255 }).primaryKey(),
	name: varchar('name', { length: 255 }),
	email: varchar('email', { length: 255 }).notNull().unique(),
	emailVerified: timestamp('email_verified', { mode: 'date' }),
	image: varchar('image', { length: 255 }),
	password: varchar('password', { length: 255 }),
	role: varchar('role', { length: 50 }).notNull().default('user'),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull(),
	isActive: boolean('is_active').default(true).notNull()
});

// Accounts table for Auth.js
export const accounts = pgTable('accounts', {
	userId: varchar('user_id', { length: 255 }).notNull(),
	type: varchar('type', { length: 255 }).notNull(),
	provider: varchar('provider', { length: 255 }).notNull(),
	providerAccountId: varchar('provider_account_id', { length: 255 }).notNull(),
	refresh_token: varchar('refresh_token', { length: 255 }),
	access_token: varchar('access_token', { length: 255 }),
	expires_at: integer('expires_at'),
	token_type: varchar('token_type', { length: 255 }),
	scope: varchar('scope', { length: 255 }),
	id_token: varchar('id_token', { length: 255 }),
	session_state: varchar('session_state', { length: 255 })
});

// Sessions table for Auth.js
export const sessions = pgTable('sessions', {
	sessionToken: varchar('session_token', { length: 255 }).primaryKey(),
	userId: varchar('user_id', { length: 255 }).notNull(),
	expires: timestamp('expires', { mode: 'date' }).notNull()
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
	sessions: many(sessions),
	accounts: many(accounts)
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
	user: one(users, {
		fields: [sessions.userId],
		references: [users.id]
	})
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
	user: one(users, {
		fields: [accounts.userId],
		references: [users.id]
	})
}));

// Email verification tokens
export const emailVerificationTokens = pgTable('email_verification_tokens', {
    id: serial('id').primaryKey(),
    userId: varchar('user_id', { length: 255 }).notNull(),
    tokenHash: varchar('token_hash', { length: 255 }).notNull(),
    expiresAt: timestamp('expires_at', { mode: 'date' }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
});

// Email verification OTPs
export const emailVerificationOtps = pgTable('email_verification_otps', {
    id: serial('id').primaryKey(),
    userId: varchar('user_id', { length: 255 }).notNull(),
    otpHash: varchar('otp_hash', { length: 255 }).notNull(),
    expiresAt: timestamp('expires_at', { mode: 'date' }).notNull(),
    attempts: integer('attempts').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
});

// Password reset OTPs
export const passwordResetOtps = pgTable('password_reset_otps', {
    id: serial('id').primaryKey(),
    userId: varchar('user_id', { length: 255 }).notNull(),
    otpHash: varchar('otp_hash', { length: 255 }).notNull(),
    expiresAt: timestamp('expires_at', { mode: 'date' }).notNull(),
    attempts: integer('attempts').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
});

// Password reset tokens (issued after OTP verification)
export const passwordResetTokens = pgTable('password_reset_tokens', {
    id: serial('id').primaryKey(),
    userId: varchar('user_id', { length: 255 }).notNull(),
    tokenHash: varchar('token_hash', { length: 255 }).notNull(),
    expiresAt: timestamp('expires_at', { mode: 'date' }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
});
