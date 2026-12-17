import { useEffect, useState } from 'react';

import { api } from '../lib/api';

type Status = { state: 'loading' } | { state: 'ok'; environment: string } | { state: 'error' };

export function ApiStatus() {
  const [status, setStatus] = useState<Status>({ state: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    api.health
      .$get(undefined, { init: { signal: controller.signal } })
      .then((res) => res.json())
      .then((data) => setStatus({ state: 'ok', environment: data.environment }))
      .catch(() => {
        if (!controller.signal.aborted) setStatus({ state: 'error' });
      });
    return () => controller.abort();
  }, []);

  const label =
    status.state === 'loading'
      ? 'Checking API…'
      : status.state === 'ok'
        ? `API online (${status.environment})`
        : 'API unreachable';

  const dot =
    status.state === 'ok'
      ? 'bg-emerald-500'
      : status.state === 'error'
        ? 'bg-rose-500'
        : 'bg-slate-300';

  return (
    <p
      role="status"
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700"
    >
      <span className={`size-2 rounded-full ${dot}`} aria-hidden />
      {label}
    </p>
  );
}
