import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { secureHeaders } from 'hono/secure-headers';

import { quizzes } from './routes/quizzes';
import type { AppEnv } from './types';

// Routes are chained so their types flow into `AppType` for the typed client.
const app = new Hono<AppEnv>()
  .basePath('/api')
  .use(logger())
  .use(secureHeaders())
  .get('/health', (c) =>
    c.json({ status: 'ok', environment: c.env.ENVIRONMENT, time: new Date().toISOString() }),
  )
  .route('/quizzes', quizzes);

app.notFound((c) => c.json({ error: 'Not found' }, 404));

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: 'Internal server error' }, 500);
});

/** Type of the API, for use with `hono/client` on the frontend. */
export type AppType = typeof app;

export default app;
