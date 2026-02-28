/**
 * API base URL. Override at build time with VITE_API_URL (e.g. in Docker/staging).
 * Default: http://localhost:3333/api (works when API is mapped to host port 3333).
 */
export const API_URL =
  (typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL) ||
  'http://localhost:3333/api';
