import type {
  CollectionPoint,
  CollectionPointDetailsResponse,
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
  const { data } = await httpClient.get<CollectionPointDetailsResponse>(
    `/collection-points/${collectionPointId}`,
  )

  return data.data
}

export async function createCollectionPoint(
  payload: CreateCollectionPointPayload,
) {
  const formData = new FormData()

  formData.append('name', payload.name)
  formData.append('category', payload.category)
  formData.append('address', payload.address)
  formData.append('city', payload.city)
  formData.append('state', payload.state)
  formData.append('zip_code', payload.zip_code)

  if (payload.principal_image) {
    formData.append('principal_image', payload.principal_image)
  }

  const { data } = await httpClient.post('/collection-points', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return data
}
