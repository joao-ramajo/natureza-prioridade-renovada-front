import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
import {
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'

import type { CollectionPoint } from '@/collection-points/types/collectionPoint'

interface CollectionPointCardProps {
  collectionPoint: CollectionPoint
}

export function CollectionPointCard({
  collectionPoint,
}: CollectionPointCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" spacing={2}>
          <Chip
            color="secondary"
            label={collectionPoint.category}
            sx={{ textTransform: 'capitalize' }}
          />
          <Chip label={collectionPoint.status} variant="outlined" />
        </Stack>

        <Stack spacing={0.75}>
          <Typography variant="h6">{collectionPoint.name}</Typography>
          <Typography color="text.secondary">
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

        <Button
          component={Link}
          to={`/collection-points/${collectionPoint.id}`}
          variant="text"
        >
          Ver detalhes
        </Button>
      </CardContent>
    </Card>
  )
}
