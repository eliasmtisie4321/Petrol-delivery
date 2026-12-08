/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional API origin. Leave unset when the API is served from the same origin (default). */
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
