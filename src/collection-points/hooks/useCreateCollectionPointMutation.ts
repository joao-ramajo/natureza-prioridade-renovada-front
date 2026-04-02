import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createCollectionPoint } from '@/collection-points/api/collectionPointsApi'
import type { CreateCollectionPointPayload } from '@/collection-points/types/collectionPoint'
import { queryKeys } from '@/shared/lib/queryKeys'

export function useCreateCollectionPointMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateCollectionPointPayload) =>
      createCollectionPoint(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.collectionPoints,
      })
    },
  })
}
