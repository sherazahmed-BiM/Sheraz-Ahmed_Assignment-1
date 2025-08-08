import { db } from './db';
import { users } from './db/schema';
import bcrypt from 'bcryptjs';

export async function seed() {
	try {
		// Check if admin user already exists
		const existingAdmin = await db.query.users.findFirst({
			where: (users, { eq }) => eq(users.email, 'admin@example.com')
		});

		if (existingAdmin) {
			console.log('Admin user already exists');
			return;
		}

		// Create admin user
		const hashedPassword = await bcrypt.hash('admin123', 12);
		
		await db.insert(users).values({
			id: crypto.randomUUID(),
			email: 'admin@example.com',
			password: hashedPassword,
			name: 'Admin User',
			role: 'admin',
			isActive: true
		});

		console.log('Admin user created successfully');
		console.log('Email: admin@example.com');
		console.log('Password: admin123');
	} catch (error) {
		console.error('Error seeding database:', error);
	}
}
