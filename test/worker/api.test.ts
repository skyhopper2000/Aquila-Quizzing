import { SELF } from 'cloudflare:test';
import { describe, expect, it } from 'vitest';

describe('API', () => {
  it('GET /api/health reports ok', async () => {
    const res = await SELF.fetch('https://example.com/api/health');
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ status: 'ok', environment: 'production' });
  });

  it('returns JSON 404 for unknown API routes', async () => {
    const res = await SELF.fetch('https://example.com/api/nope');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Not found' });
  });

  it('creates and lists quizzes in D1', async () => {
    const created = await SELF.fetch('https://example.com/api/quizzes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: 'World capitals' }),
    });
    expect(created.status).toBe(201);
    expect(await created.json()).toMatchObject({ id: 1, title: 'World capitals' });

    const list = await SELF.fetch('https://example.com/api/quizzes');
    expect(await list.json()).toHaveLength(1);
  });

  it('rejects invalid quiz input', async () => {
    const res = await SELF.fetch('https://example.com/api/quizzes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: '' }),
    });
    expect(res.status).toBe(400);
  });
});
