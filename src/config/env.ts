/**
 * Único lugar donde se lee import.meta.env.
 * El resto de la app importa `env` y no sabe de dónde vienen los valores.
 */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api',
  useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true',
} as const
