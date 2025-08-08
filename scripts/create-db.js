import 'dotenv/config';
import postgres from 'postgres';

async function main() {
  const urlStr = process.env.DATABASE_URL;
  if (!urlStr) {
    console.error('DATABASE_URL is not set');
    process.exit(1);
  }
  const url = new URL(urlStr);
  const targetDb = url.pathname.replace(/^\//, '');
  const adminUrl = new URL(urlStr);
  adminUrl.pathname = '/postgres';

  const sql = postgres(adminUrl.toString(), { max: 1 });
  try {
    const rows = await sql`SELECT 1 FROM pg_database WHERE datname = ${targetDb}`;
    if (rows.length === 0) {
      await sql.unsafe(`CREATE DATABASE "${targetDb}"`);
      console.log(`Created database: ${targetDb}`);
    } else {
      console.log(`Database already exists: ${targetDb}`);
    }
  } finally {
    await sql.end({ timeout: 1 });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
