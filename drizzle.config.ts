import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/**/*.table.ts',
  out: './database/postgresql/migrations',
  migrations: { schema: 'public', table: '__drizzle_migrations' },
  dbCredentials: {
    url: process.env.POSTGRES_DB_CONNECTION!,
  },
  strict: true,
  verbose: true,
});
