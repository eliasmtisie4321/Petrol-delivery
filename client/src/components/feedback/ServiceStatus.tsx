import { useCallback, useEffect, useState } from 'react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { ApiError } from '../../services/api-client';
import { fetchHealth, type HealthReport } from '../../services/health';

type Result = { kind: 'loaded'; report: HealthReport } | { kind: 'error'; message: string };
type State = { kind: 'loading' } | Result;

const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: 'medium' });

/**
 * Shows the real API and database health. Nothing here is hardcoded: "operational" is shown
 * only after the server has answered the health check (implementation plan §5.1).
 */
export function ServiceStatus() {
  const online = useOnlineStatus();
  const [attempt, setAttempt] = useState(0);
  // Each result is tagged with the request that produced it. A result from an earlier request
  // (before a retry or reconnect) is never shown as current: the view falls back to loading.
  const [result, setResult] = useState<{ key: string; value: Result } | null>(null);
  const requestKey = `${online}:${attempt}`;
  const state: State = result?.key === requestKey ? result.value : { kind: 'loading' };

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    if (!online) return;
    const controller = new AbortController();
    const key = `${online}:${attempt}`;
    fetchHealth(controller.signal)
      .then((report) => setResult({ key, value: { kind: 'loaded', report } }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setResult({
          key,
          value: {
            kind: 'error',
            message:
              error instanceof ApiError && error.kind === 'network'
                ? 'Could not reach the HoodToHood service.'
                : 'The HoodToHood service returned an unexpected response.',
          },
        });
      });
    return () => controller.abort();
  }, [online, attempt]);

  if (!online) {
    return (
      <Panel>
        <p role="alert" className="flex items-start gap-2 text-error">
          <Dot className="bg-error" />
          You are offline. Service status can&apos;t be checked until your connection returns.
        </p>
      </Panel>
    );
  }

  if (state.kind === 'loading') {
    return (
      <Panel>
        <p
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 text-on-surface-variant"
        >
          <Dot className="animate-pulse bg-outline" />
          Checking service status…
        </p>
      </Panel>
    );
  }

  if (state.kind === 'error') {
    return (
      <Panel>
        <p role="alert" className="flex items-start gap-2 text-error">
          <Dot className="bg-error" />
          {state.message}
        </p>
        <RetryButton onClick={retry} />
      </Panel>
    );
  }

  const { report } = state;
  const healthy = report.status === 'ok';
  const db = report.checks.database;

  return (
    <Panel>
      <p role="status" className="flex items-center gap-2 font-semibold text-secondary-900">
        <Dot className={healthy ? 'bg-success' : 'bg-error'} />
        {healthy ? 'All systems operational' : 'Service degraded'}
      </p>
      <dl className="mt-3 grid gap-1 text-sm text-on-surface-variant">
        <div>
          <dt className="sr-only">Database</dt>
          <dd>
            Database:{' '}
            {db.status === 'up'
              ? `connected (${db.latencyMs} ms)`
              : db.reason === 'timeout'
                ? 'unavailable (timed out)'
                : 'unavailable'}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Environment</dt>
          <dd>Environment: {report.environment}</dd>
        </div>
        <div>
          <dt className="sr-only">Checked at</dt>
          <dd className="tabular-nums">
            Checked at {timeFormat.format(new Date(report.timestamp))} · v{report.version}
          </dd>
        </div>
      </dl>
      <RetryButton onClick={retry} label="Refresh status" />
    </Panel>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <section
      aria-label="Service status"
      className="rounded-lg border border-border bg-white p-4 md:p-6"
    >
      {children}
    </section>
  );
}

function Dot({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`mt-1.5 inline-block size-2.5 shrink-0 rounded-full ${className}`}
    />
  );
}

function RetryButton({ onClick, label = 'Retry' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-4 min-h-12 rounded border-[1.5px] border-secondary-900 bg-white px-5 text-sm font-semibold tracking-wide text-secondary-900 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {label}
    </button>
  );
}
