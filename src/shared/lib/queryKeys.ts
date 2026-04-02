export const queryKeys = {
  collectionPoints: ['collectionPoints'] as const,
  collectionPointById: (id: string) => ['collectionPoints', id] as const,
}
