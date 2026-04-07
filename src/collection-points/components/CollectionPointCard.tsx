import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'

import { getCollectionPointStatusLabel } from '@/collection-points/constants/status'
import type { CollectionPoint } from '@/collection-points/types/collectionPoint'
import { env } from '@/shared/config/env'

interface CollectionPointCardProps {
  collectionPoint: CollectionPoint
}

export function CollectionPointCard({
  collectionPoint,
}: CollectionPointCardProps) {
  const imageUrl = collectionPoint.principal_image
    ? `${env.bucketUrl}/${collectionPoint.principal_image}`
    : `${env.bucketUrl}/640x360?text=Sem+Imagem`

  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea
        component={Link}
        sx={{ alignItems: 'stretch', display: 'flex', height: '100%' }}
        to={`/collection-points/${collectionPoint.id}`}
      >
        <Stack sx={{ height: '100%', width: '100%' }}>
          <CardMedia
            alt={collectionPoint.name}
            component="img"
            height="220"
            image={imageUrl}
            sx={{ height: { sm: 220, xs: 190 } }}
          />
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 2, sm: 2.5 },
              p: { xs: 2, sm: 3 },
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              spacing={1.25}
            >
              <Chip
                label={collectionPoint.category}
                size="small"
                sx={{
                  backgroundColor: '#DFF3E8',
                  color: '#164436',
                  fontWeight: 700,
                  maxWidth: 'fit-content',
                  textTransform: 'capitalize',
                }}
              />
              <Chip
                label={getCollectionPointStatusLabel(collectionPoint.status)}
                size="small"
                sx={{ maxWidth: 'fit-content' }}
                variant="outlined"
              />
            </Stack>

            <Stack spacing={0.75}>
              <Typography sx={{ lineHeight: 1.2 }} variant="h6">
                {collectionPoint.name}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                {collectionPoint.address}
              </Typography>
              <Stack
                alignItems="center"
                color="text.secondary"
                direction="row"
                spacing={0.75}
              >
                <LocationOnRoundedIcon fontSize="small" />
                <Typography variant="body2">
                  {collectionPoint.city}, {collectionPoint.state}
                </Typography>
              </Stack>
            </Stack>

            <Typography
              color="primary"
              fontSize={{ xs: '0.925rem', sm: '1rem' }}
              fontWeight={700}
            >
              Ver detalhes
            </Typography>
          </CardContent>
        </Stack>
      </CardActionArea>
    </Card>
  )
}
