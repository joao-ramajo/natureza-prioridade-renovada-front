import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded'
import { Paper, Stack, Typography } from '@mui/material'

interface EmptyStateProps {
  description: string
  title: string
}

export function EmptyState({ description, title }: EmptyStateProps) {
  return (
    <Paper sx={{ p: 4 }}>
      <Stack alignItems="center" spacing={1.5} textAlign="center">
        <SearchOffRoundedIcon color="disabled" fontSize="large" />
        <Typography variant="h6">{title}</Typography>
        <Typography color="text.secondary">{description}</Typography>
      </Stack>
    </Paper>
  )
}
