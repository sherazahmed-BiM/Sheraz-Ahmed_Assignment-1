import { SvelteKitAuth } from '@auth/sveltekit';
import Credentials from '@auth/core/providers/credentials';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import bcrypt from 'bcryptjs';
import { db } from '$lib/server/db';
import { users, sessions, accounts } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { env } from '$env/dynamic/private';

export const { handle, signIn, signOut } = SvelteKitAuth({
	adapter: DrizzleAdapter(db, {
		usersTable: users,
		sessionsTable: sessions,
		accountsTable: accounts
	}),
	providers: [
		Credentials({
			name: 'credentials',
			credentials: {
				email: { label: 'Email', type: 'email' },
				password: { label: 'Password', type: 'password' }
			},
        async authorize(credentials) {
                const email = credentials?.email as string | undefined;
                const password = credentials?.password as string | undefined;
                if (!email || !password) return null;

                const user = await db.query.users.findFirst({ where: eq(users.email, email) });
                if (!user || !user.password) return null;
                if (!user.emailVerified) {
                        // block login if not verified
                        return null;
                }

                const valid = await bcrypt.compare(password, user.password as string);
				if (!valid) return null;

				return { id: user.id, email: user.email, name: user.name } as any;
			}
		})
	],
	session: {
		strategy: 'database'
	},
	callbacks: {
		async session({ session }) {
			if (session.user?.email) {
				const dbUser = await db.query.users.findFirst({ where: eq(users.email, session.user.email) });
				if (dbUser) {
					(session.user as any).id = dbUser.id;
					(session.user as any).role = dbUser.role;
				}
			}
			return session;
		}
	},
	secret: env.AUTH_SECRET,
	trustHost: true
});
