/**
 * Typed HTTP client for the HoodToHood API. All business-critical operations go through the
 * API; the browser never talks to the database or holds privileged keys.
 */

export type ApiErrorKind = 'network' | 'http' | 'invalid_response';

export class ApiError extends Error {
  override name = 'ApiError';
  constructor(
    readonly kind: ApiErrorKind,
    message: string,
    readonly status?: number,
    readonly code?: string,
  ) {
    super(message);
  }
}

/** Empty by default: the client and API are served from the same origin. */
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '';

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  try {
    return await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...init.headers },
    });
  } catch {
    throw new ApiError('network', 'Could not reach the HoodToHood service.');
  }
}

export async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new ApiError(
      'invalid_response',
      'The service returned an unexpected response.',
      response.status,
    );
  }
}
