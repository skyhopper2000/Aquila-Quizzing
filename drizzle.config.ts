import { defineConfig } from 'drizzle-kit';

// `npm run db:generate` turns changes in the schema into SQL files in ./migrations,
// which Wrangler applies with `npm run db:migrate:local` / `db:migrate:remote`.
export default defineConfig({
  dialect: 'sqlite',
  schema: './src/worker/db/schema.ts',
  out: './migrations',
});
