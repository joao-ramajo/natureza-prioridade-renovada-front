import { Box, CircularProgress, Grid, Stack, Typography } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-hot-toast'

import { CollectionPointCard } from '@/collection-points/components/CollectionPointCard'
import { CollectionPointFilters } from '@/collection-points/components/CollectionPointFilters'
import { useCollectionPointsQuery } from '@/collection-points/hooks/useCollectionPointsQuery'
import { EmptyState } from '@/shared/components/EmptyState'
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue'

export function HomePage() {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [category, setCategory] = useState('')
  const debouncedSearch = useDebouncedValue(search, 300)
  const collectionPointsQuery = useCollectionPointsQuery({
    search: debouncedSearch,
  })

  useEffect(() => {
    if (!collectionPointsQuery.isError) {
      return
    }

    toast.error(
      'Nao foi possivel carregar os pontos de coleta. Configure VITE_API_BASE_URL e VITE_API_KEY.',
    )
  }, [collectionPointsQuery.isError])

  const collectionPoints = collectionPointsQuery.data?.data ?? []

  const availableCities = useMemo(
    () =>
      [...new Set(collectionPoints.map((item) => item.city.trim()))]
        .filter(Boolean)
        .sort((firstCity, secondCity) => firstCity.localeCompare(secondCity)),
    [collectionPoints],
  )
  const availableStates = useMemo(
    () =>
      [
        ...new Set(
          collectionPoints.map((item) => item.state.trim().toUpperCase()),
        ),
      ]
        .filter(Boolean)
        .sort((firstState, secondState) =>
          firstState.localeCompare(secondState),
        ),
    [collectionPoints],
  )
  const availableCategories = useMemo(
    () =>
      [...new Set(collectionPoints.map((item) => item.category.trim()))]
        .filter(Boolean)
        .sort((firstCategory, secondCategory) =>
          firstCategory.localeCompare(secondCategory),
        ),
    [collectionPoints],
  )

  const filteredCollectionPoints = useMemo(
    () =>
      collectionPoints.filter((collectionPoint) => {
        const matchesCity = city
          ? collectionPoint.city.trim().toLowerCase() === city.toLowerCase()
          : true
        const matchesState = state
          ? collectionPoint.state.trim().toUpperCase() === state.toUpperCase()
          : true
        const matchesCategory = category
          ? collectionPoint.category.trim().toLowerCase() ===
            category.toLowerCase()
          : true

        return matchesCity && matchesState && matchesCategory
      }),
    [category, city, collectionPoints, state],
  )

  function handleClearFilters() {
    setSearch('')
    setCity('')
    setState('')
    setCategory('')
  }

  return (
    <Stack spacing={4}>
      <Stack maxWidth={720} spacing={{ xs: 1.5, sm: 2 }}>
        <Typography color="primary" fontWeight={700}>
          MVP NPR
        </Typography>
        <Typography
          sx={{ fontSize: { md: '2.75rem', sm: '2.2rem', xs: '1.9rem' } }}
          variant="h1"
        >
          Encontre pontos de coleta com uma base pronta para evoluir.
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ fontSize: { xs: '1rem', sm: '1.1rem' } }}
          variant="h6"
        >
          O projeto ja nasce organizado por contexto, com router, tema, TanStack
          Query e estrutura inicial para consumo da API NPR.
        </Typography>
      </Stack>

      <CollectionPointFilters
        availableCategories={availableCategories}
        availableCities={availableCities}
        availableStates={availableStates}
        category={category}
        city={city}
        onCategoryChange={setCategory}
        onCityChange={setCity}
        onClearFilters={handleClearFilters}
        onSearchChange={setSearch}
        onStateChange={setState}
        resultCount={filteredCollectionPoints.length}
        search={search}
        state={state}
      />

      {collectionPointsQuery.isLoading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : null}

      {!collectionPointsQuery.isLoading &&
      !collectionPointsQuery.isError &&
      filteredCollectionPoints.length ? (
        <Grid container spacing={{ xs: 2, sm: 3 }}>
          {filteredCollectionPoints.map((collectionPoint) => (
            <Grid key={collectionPoint.id} size={{ md: 4, xs: 12 }}>
              <CollectionPointCard collectionPoint={collectionPoint} />
            </Grid>
          ))}
        </Grid>
      ) : null}

      {!collectionPointsQuery.isLoading &&
      (!filteredCollectionPoints.length || collectionPointsQuery.isError) ? (
        <EmptyState
          description={
            collectionPointsQuery.isError
              ? 'Verifique a configuracao da API para carregar os pontos de coleta.'
              : 'Tente ajustar cidade, estado, tipo de coleta ou termo de busca.'
          }
          title={
            collectionPointsQuery.isError
              ? 'Nao foi possivel carregar os pontos'
              : 'Nenhum ponto encontrado'
          }
        />
      ) : null}
    </Stack>
  )
}
