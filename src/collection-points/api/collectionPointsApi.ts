import type {
  CollectionPoint,
  CollectionPointFilters,
  CreateCollectionPointPayload,
} from '@/collection-points/types/collectionPoint'
import { httpClient } from '@/shared/lib/httpClient'
import type { PaginatedResponse } from '@/shared/types/api'

export async function getCollectionPoints(
  filters: CollectionPointFilters = {},
) {
  const { data } = await httpClient.get<PaginatedResponse<CollectionPoint>>(
    '/collection-points',
    {
      params: filters,
    },
  )

  return data
}

export async function getCollectionPointById(collectionPointId: string) {
  const { data } = await httpClient.get<CollectionPoint>(
    `/collection-points/${collectionPointId}`,
  )

  return data
}

export async function createCollectionPoint(
  payload: CreateCollectionPointPayload,
) {
  const { data } = await httpClient.post('/collection-points', payload)

  return data
}
