import { useQuery } from '@tanstack/react-query'

import { getCollectionPoints } from '@/collection-points/api/collectionPointsApi'
import type { CollectionPointFilters } from '@/collection-points/types/collectionPoint'
import { queryKeys } from '@/shared/lib/queryKeys'

export function useCollectionPointsQuery(filters: CollectionPointFilters = {}) {
  return useQuery({
    queryKey: [...queryKeys.collectionPoints, filters],
    queryFn: () => getCollectionPoints(filters),
  })
}
