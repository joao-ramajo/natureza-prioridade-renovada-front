const defaultApiBaseUrl = 'http://localhost/api'

export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl,
  apiKey: import.meta.env.VITE_API_KEY ?? '',
}
