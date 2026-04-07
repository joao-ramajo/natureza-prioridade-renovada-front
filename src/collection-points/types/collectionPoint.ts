export interface CollectionPoint {
  id: string
  name: string
  principal_image: string | null
  category: string
  status: string
  address: string
  city: string
  state: string
  lat: number | null
  lng: number | null
  created_at: string
  updated_at: string
}

export interface CollectionPointFilters {
  search?: string
}

export interface CreateCollectionPointPayload {
  address: string
  category: string
  city: string
  name: string
  principal_image: File | null
  state: string
  zip_code: string
}
