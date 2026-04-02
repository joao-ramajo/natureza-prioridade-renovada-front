import { useQuery } from '@tanstack/react-query'

import { getCollectionPointById } from '@/collection-points/api/collectionPointsApi'
import { queryKeys } from '@/shared/lib/queryKeys'

export function useCollectionPointQuery(collectionPointId: string) {
  return useQuery({
    enabled: Boolean(collectionPointId),
    queryKey: queryKeys.collectionPointById(collectionPointId),
    queryFn: () => getCollectionPointById(collectionPointId),
  })
}
