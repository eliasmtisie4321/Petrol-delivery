#!/usr/bin/env node
// Deployment smoke test: verifies a deployed HoodToHood environment reports real, healthy status.
//
//   npm run smoke -- https://your-deployment.vercel.app
//
// Exits non-zero when the API is unreachable, unhealthy, or the client page does not load.

const baseUrl = (process.argv[2] ?? process.env.SMOKE_BASE_URL ?? '').replace(/\/$/, '');
if (!baseUrl) {
  console.error('Usage: npm run smoke -- <base-url>   (or set SMOKE_BASE_URL)');
  process.exit(2);
}

const headers = {};
// Vercel deployment protection bypass for preview deployments (optional).
if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET) {
  headers['x-vercel-protection-bypass'] = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
}

let failed = false;
function check(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failed = true;
}

try {
  const res = await fetch(`${baseUrl}/api/health`, {
    headers,
    signal: AbortSignal.timeout(15_000),
  });
  const body = await res.json().catch(() => null);
  check('GET /api/health returns 200', res.status === 200, `status ${res.status}`);
  check('API status is ok', body?.status === 'ok', `status=${body?.status}`);
  check(
    'database is up',
    body?.checks?.database?.status === 'up',
    `database=${body?.checks?.database?.status}`,
  );
  if (body) console.log(`      environment=${body.environment} version=${body.version}`);
} catch (error) {
  check('GET /api/health reachable', false, error.message);
}

try {
  const res = await fetch(`${baseUrl}/`, { headers, signal: AbortSignal.timeout(15_000) });
  const html = await res.text();
  check(
    'client page loads',
    res.status === 200 && html.includes('id="root"'),
    `status ${res.status}`,
  );
} catch (error) {
  check('client page reachable', false, error.message);
}

process.exit(failed ? 1 : 0);
