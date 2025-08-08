import { seed } from '../src/lib/server/seed.js';

console.log('Seeding database...');
await seed();
console.log('Seeding complete!');
process.exit(0);
