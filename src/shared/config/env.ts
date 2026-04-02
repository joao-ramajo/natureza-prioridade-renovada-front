const defaultApiBaseUrl = 'http://localhost/api'
const defaultBucketUrl = 'https://placehold.co'

export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl,
  apiKey: import.meta.env.VITE_API_KEY ?? '',
  bucketUrl: import.meta.env.VITE_BUCKET_URL ?? defaultBucketUrl,
}
