import {
  Alert,
  Box,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { useState } from 'react'

import { CollectionPointCard } from '@/collection-points/components/CollectionPointCard'
import { CollectionPointFilters } from '@/collection-points/components/CollectionPointFilters'
import { useCollectionPointsQuery } from '@/collection-points/hooks/useCollectionPointsQuery'
import { EmptyState } from '@/shared/components/EmptyState'
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue'

export function HomePage() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, 900)
  const collectionPointsQuery = useCollectionPointsQuery({
    search: debouncedSearch,
  })

  return (
    <Stack spacing={4}>
      <Stack maxWidth={720} spacing={2}>
        <Typography color="primary" fontWeight={700}>
          MVP NPR
        </Typography>
        <Typography variant="h1">
          Encontre pontos de coleta com uma base pronta para evoluir.
        </Typography>
        <Typography color="text.secondary" variant="h6">
          O projeto ja nasce organizado por contexto, com router, tema, TanStack
          Query e estrutura inicial para consumo da API NPR.
        </Typography>
      </Stack>

      <CollectionPointFilters onSearchChange={setSearch} search={search} />

      {collectionPointsQuery.isLoading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : null}

      {collectionPointsQuery.isError ? (
        <Alert severity="warning">
          Nao foi possivel carregar os pontos de coleta. Configure
          `VITE_API_BASE_URL` e `VITE_API_KEY` para integrar com a API.
        </Alert>
      ) : null}

      {!collectionPointsQuery.isLoading &&
      !collectionPointsQuery.isError &&
      collectionPointsQuery.data?.data.length ? (
        <Grid container spacing={3}>
          {collectionPointsQuery.data.data.map((collectionPoint) => (
            <Grid key={collectionPoint.id} size={{ md: 4, xs: 12 }}>
              <CollectionPointCard collectionPoint={collectionPoint} />
            </Grid>
          ))}
        </Grid>
      ) : null}

      {!collectionPointsQuery.isLoading &&
      !collectionPointsQuery.isError &&
      !collectionPointsQuery.data?.data.length ? (
        <EmptyState
          description="Assim que a API responder com dados, os cards aparecerao aqui."
          title="Nenhum ponto encontrado"
        />
      ) : null}
    </Stack>
  )
}
