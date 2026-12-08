import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ServiceStatus } from './ServiceStatus';

function report(database: 'up' | 'down') {
  return {
    status: database === 'up' ? 'ok' : 'degraded',
    service: 'hoodtohood-api',
    version: 'abc1234',
    environment: 'preview',
    timestamp: '2026-12-08T10:00:00.000Z',
    checks: {
      database:
        database === 'up'
          ? { status: 'up', latencyMs: 12 }
          : { status: 'down', latencyMs: 3000, reason: 'unavailable' },
    },
  };
}

function respond(body: unknown, status = 200) {
  return Promise.resolve(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
}

describe('<ServiceStatus />', () => {
  it('shows a loading state while the health check runs', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    );
    render(<ServiceStatus />);

    expect(screen.getByRole('status')).toHaveTextContent(/checking service status/i);
  });

  it('shows operational only after the server confirms it', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => respond(report('up'))),
    );
    render(<ServiceStatus />);

    expect(await screen.findByText(/all systems operational/i)).toBeInTheDocument();
    expect(screen.getByText(/database: connected/i)).toBeInTheDocument();
    expect(screen.getByText(/environment: preview/i)).toBeInTheDocument();
  });

  it('shows a degraded state when the database is down', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => respond(report('down'), 503)),
    );
    render(<ServiceStatus />);

    expect(await screen.findByText(/service degraded/i)).toBeInTheDocument();
    expect(screen.getByText(/database: unavailable/i)).toBeInTheDocument();
  });

  it('shows an error with a working retry when the API is unreachable', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockImplementationOnce(() => respond(report('up')));
    vi.stubGlobal('fetch', fetchMock);
    render(<ServiceStatus />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /could not reach the hoodtohood service/i,
    );
    await userEvent.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findByText(/all systems operational/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('identifies offline connectivity and does not claim the service is up', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const fetchMock = vi.fn(() => respond(report('up')));
    vi.stubGlobal('fetch', fetchMock);
    render(<ServiceStatus />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/you are offline/i);
    expect(screen.queryByText(/all systems operational/i)).not.toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
