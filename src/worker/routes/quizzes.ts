import { zValidator } from '@hono/zod-validator';
import { desc } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';

import { getDb, schema } from '../db';
import type { AppEnv } from '../types';

const createQuizSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(2000).optional(),
});

export const quizzes = new Hono<AppEnv>()
  .get('/', async (c) => {
    const db = getDb(c.env.DB);
    const rows = await db
      .select()
      .from(schema.quizzes)
      .orderBy(desc(schema.quizzes.createdAt))
      .limit(50);
    return c.json(rows);
  })
  .post('/', zValidator('json', createQuizSchema), async (c) => {
    const db = getDb(c.env.DB);
    const [created] = await db.insert(schema.quizzes).values(c.req.valid('json')).returning();
    return c.json(created, 201);
  });
