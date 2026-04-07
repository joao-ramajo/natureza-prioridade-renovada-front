export const collectionPointStatuses = {
  active: 'active',
  inactive: 'inactive',
  pending: 'pending',
} as const

export type CollectionPointStatus =
  (typeof collectionPointStatuses)[keyof typeof collectionPointStatuses]

export const collectionPointStatusLabels: Record<
  CollectionPointStatus,
  string
> = {
  [collectionPointStatuses.active]: 'Ativo',
  [collectionPointStatuses.inactive]: 'Inativo',
  [collectionPointStatuses.pending]: 'Pendente',
}

export function getCollectionPointStatusLabel(status: string) {
  return collectionPointStatusLabels[status as CollectionPointStatus] ?? status
}
