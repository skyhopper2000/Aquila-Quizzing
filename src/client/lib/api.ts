import { hc } from 'hono/client';

import type { AppType } from '@/worker';

/** Type-safe API client generated from the Worker's Hono routes. */
export const api = hc<AppType>('/').api;
