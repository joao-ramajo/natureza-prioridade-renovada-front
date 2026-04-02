import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useParams } from 'react-router-dom'

import { useCollectionPointQuery } from '@/collection-points/hooks/useCollectionPointQuery'

export function CollectionPointDetailsPage() {
  const { collectionPointId = '' } = useParams()
  const collectionPointQuery = useCollectionPointQuery(collectionPointId)

  if (collectionPointQuery.isLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (collectionPointQuery.isError || !collectionPointQuery.data) {
    return (
      <Alert severity="warning">
        Nao foi possivel carregar os detalhes deste ponto de coleta.
      </Alert>
    )
  }

  const { data: collectionPoint } = collectionPointQuery

  return (
    <Paper sx={{ p: { md: 5, xs: 3 } }}>
      <Stack spacing={3}>
        <Stack
          direction={{ md: 'row', xs: 'column' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Stack spacing={1}>
            <Typography variant="h3">{collectionPoint.name}</Typography>
            <Stack
              alignItems="center"
              color="text.secondary"
              direction="row"
              spacing={1}
            >
              <LocationOnRoundedIcon fontSize="small" />
              <Typography>
                {collectionPoint.address} • {collectionPoint.city},{' '}
                {collectionPoint.state}
              </Typography>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1}>
            <Chip color="secondary" label={collectionPoint.category} />
            <Chip label={collectionPoint.status} variant="outlined" />
          </Stack>
        </Stack>

        <Typography color="text.secondary">
          Esta pagina ja deixa o fluxo de detalhes preparado para integrar dados
          completos retornados pela API do NPR.
        </Typography>
      </Stack>
    </Paper>
  )
}
