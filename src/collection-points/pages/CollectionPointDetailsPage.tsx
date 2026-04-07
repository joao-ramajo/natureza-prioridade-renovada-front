import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded'
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
import MapRoundedIcon from '@mui/icons-material/MapRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import {
  Box,
  Button,
  ButtonBase,
  Chip,
  CircularProgress,
  Dialog,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { useParams } from 'react-router-dom'

import { getCollectionPointStatusLabel } from '@/collection-points/constants/status'
import { useCollectionPointQuery } from '@/collection-points/hooks/useCollectionPointQuery'
import { EmptyState } from '@/shared/components/EmptyState'
import { env } from '@/shared/config/env'

export function CollectionPointDetailsPage() {
  const { collectionPointId = '' } = useParams()
  const collectionPointQuery = useCollectionPointQuery(collectionPointId)
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  useEffect(() => {
    if (!collectionPointQuery.isError) {
      return
    }

    toast.error('Nao foi possivel carregar os detalhes deste ponto de coleta.')
  }, [collectionPointQuery.isError])

  if (collectionPointQuery.isLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (collectionPointQuery.isError || !collectionPointQuery.data) {
    return (
      <EmptyState
        description="Tente novamente em instantes ou verifique a configuracao da API."
        title="Detalhes indisponiveis"
      />
    )
  }

  const { data: collectionPoint } = collectionPointQuery
  const bannerImageUrl = collectionPoint.principal_image
    ? `${env.bucketUrl}/${collectionPoint.principal_image}`
    : `${env.bucketUrl}/1600x720?text=Sem+Imagem`
  const createdAt = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'long',
  }).format(new Date(collectionPoint.created_at))
  const googleMapsUrl =
    collectionPoint.lat !== null && collectionPoint.lng !== null
      ? `https://www.google.com/maps?q=${collectionPoint.lat},${collectionPoint.lng}`
      : null

  return (
    <Stack spacing={3}>
      <ButtonBase
        focusRipple
        onClick={() => setIsImageModalOpen(true)}
        sx={{
          borderRadius: 2,
          display: 'block',
          overflow: 'hidden',
          textAlign: 'left',
          width: '100%',
        }}
      >
        <Paper
          sx={{
            minHeight: { md: 360, xs: 240 },
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <Box
            alt={collectionPoint.name}
            component="img"
            src={bannerImageUrl}
            sx={{
              height: '100%',
              inset: 0,
              objectFit: 'cover',
              position: 'absolute',
              width: '100%',
            }}
          />
          <Box
            sx={{
              background:
                'linear-gradient(180deg, rgba(7,28,21,0.08) 0%, rgba(7,28,21,0.78) 100%)',
              inset: 0,
              position: 'absolute',
            }}
          />
          <Stack
            justifyContent="flex-end"
            spacing={2}
            sx={{
              color: '#FFFDF8',
              minHeight: { md: 360, xs: 240 },
              p: { md: 5, xs: 2.25 },
              position: 'relative',
            }}
          >
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
              <Chip
                label={collectionPoint.category}
                size="small"
                sx={{
                  backgroundColor: 'rgba(162, 226, 189, 0.88)',
                  color: '#103227',
                  fontWeight: 700,
                }}
              />
              <Chip
                label={getCollectionPointStatusLabel(collectionPoint.status)}
                size="small"
                sx={{
                  backgroundColor: 'rgba(255,253,248,0.12)',
                  color: 'inherit',
                }}
              />
            </Stack>

            <Stack spacing={1.25}>
              <Typography
                sx={{
                  fontSize: { md: '3.75rem', sm: '2.7rem', xs: '2rem' },
                  maxWidth: 760,
                }}
                variant="h2"
              >
                {collectionPoint.name}
              </Typography>
              <Stack alignItems="flex-start" direction="row" spacing={1}>
                <LocationOnRoundedIcon fontSize="small" />
                <Typography sx={{ lineHeight: 1.35 }}>
                  {collectionPoint.address} • {collectionPoint.city},{' '}
                  {collectionPoint.state}
                </Typography>
              </Stack>
            </Stack>

            <Typography
              fontWeight={600}
              sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
              variant="body2"
            >
              Clique no banner para ampliar a imagem
            </Typography>
          </Stack>
        </Paper>
      </ButtonBase>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ md: 8, xs: 12 }}>
          <Paper sx={{ height: '100%', p: { md: 4, xs: 2.25 } }}>
            <Stack spacing={2.5}>
              <Typography variant="h4">Informações do ponto</Typography>
              <Typography color="text.secondary">
                Confira os principais dados deste ponto de coleta cadastrados no
                NPR.
              </Typography>

              <Stack spacing={2}>
                <Stack direction="row" spacing={1.5}>
                  <LocationOnRoundedIcon color="primary" />
                  <Box>
                    <Typography fontWeight={700}>Endereço</Typography>
                    <Typography color="text.secondary">
                      {collectionPoint.address}
                    </Typography>
                    <Typography color="text.secondary">
                      {collectionPoint.city}, {collectionPoint.state}
                    </Typography>
                    {googleMapsUrl ? (
                      <Button
                        href={googleMapsUrl}
                        rel="noreferrer"
                        startIcon={<MapRoundedIcon />}
                        sx={{ mt: 1 }}
                        target="_blank"
                        variant="text"
                      >
                        Abrir no Google Maps
                      </Button>
                    ) : null}
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1.5}>
                  <CategoryRoundedIcon color="primary" />
                  <Box>
                    <Typography fontWeight={700}>Categoria</Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ textTransform: 'capitalize' }}
                    >
                      {collectionPoint.category}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1.5}>
                  <CalendarTodayRoundedIcon color="primary" />
                  <Box>
                    <Typography fontWeight={700}>Criado em</Typography>
                    <Typography color="text.secondary">{createdAt}</Typography>
                  </Box>
                </Stack>
              </Stack>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ md: 4, xs: 12 }}>
          <Paper sx={{ height: '100%', p: { md: 4, xs: 2.25 } }}>
            <Stack spacing={2.5}>
              <Typography variant="h5">Responsável</Typography>

              <Stack direction="row" spacing={1.5}>
                <PersonRoundedIcon color="primary" />
                <Box>
                  <Typography fontWeight={700}>
                    {collectionPoint.created_by?.name ?? 'Não informado'}
                  </Typography>
                  <Typography color="text.secondary">
                    {collectionPoint.created_by?.email ??
                      'Sem email disponível'}
                  </Typography>
                </Box>
              </Stack>

              <Typography color="text.secondary">
                Esta tela já está preparada para evoluir com mais imagens,
                geolocalização e outros dados do ponto de coleta.
              </Typography>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Dialog
        fullWidth
        maxWidth="lg"
        onClose={() => setIsImageModalOpen(false)}
        open={isImageModalOpen}
        PaperProps={{
          sx: {
            backgroundColor: '#0C1713',
            overflow: 'hidden',
          },
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <IconButton
            onClick={() => setIsImageModalOpen(false)}
            sx={{
              backgroundColor: 'rgba(255,255,255,0.12)',
              color: '#FFFDF8',
              position: 'absolute',
              right: { sm: 16, xs: 10 },
              top: { sm: 16, xs: 10 },
              zIndex: 1,
            }}
          >
            <CloseRoundedIcon />
          </IconButton>

          <Box
            alt={`Imagem ampliada de ${collectionPoint.name}`}
            component="img"
            src={bannerImageUrl}
            sx={{
              display: 'block',
              maxHeight: { sm: '85vh', xs: '70vh' },
              objectFit: 'contain',
              width: '100%',
            }}
          />
        </Box>
      </Dialog>
    </Stack>
  )
}
