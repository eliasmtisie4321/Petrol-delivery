# HoodToHood API

Base path: `/api`. Requests and responses are JSON. Timestamps are ISO 8601 strings in UTC.

## Error format

Every error response has the same shape:

```json
{ "error": { "code": "NOT_FOUND", "message": "The requested resource was not found." } }
```

| HTTP | `code`                | When                                                           |
| ---- | --------------------- | -------------------------------------------------------------- |
| 400  | `INVALID_JSON`        | The request body is not valid JSON                             |
| 404  | `NOT_FOUND`           | No route matches                                               |
| 500  | `INTERNAL_ERROR`      | An unexpected server error. Details are logged, never returned |
| 503  | `SERVICE_UNAVAILABLE` | The API could not start (for example, invalid configuration)   |

Later phases add validation, authentication and authorisation codes here.

## `GET /api/health`

Reports the real health of the API and its database. No authentication is needed. The response
is never cached (`Cache-Control: no-store`).

| Status | Meaning                                                                        |
| ------ | ------------------------------------------------------------------------------ |
| 200    | `status: "ok"`. The API answered and the database answered `SELECT 1`          |
| 503    | `status: "degraded"`. The API is up but the database failed or timed out (3 s) |

```json
{
  "status": "ok",
  "service": "hoodtohood-api",
  "version": "abc1234",
  "environment": "preview",
  "timestamp": "2026-12-08T10:00:00.000Z",
  "checks": {
    "database": { "status": "up", "latencyMs": 12 }
  }
}
```

When the database is down, `checks.database` is
`{ "status": "down", "latencyMs": 3000, "reason": "timeout" | "unavailable" }`. Raw driver
errors, hostnames and credentials are never included.

- `environment` comes from `APP_ENV`: `local`, `preview` or `production`.
- `version` is `APP_VERSION`, or else the short Vercel git commit SHA, or else `dev`.
