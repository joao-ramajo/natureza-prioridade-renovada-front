import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import { InputAdornment, Paper, Stack, TextField } from '@mui/material'

interface CollectionPointFiltersProps {
  search: string
  onSearchChange: (value: string) => void
}

export function CollectionPointFilters({
  search,
  onSearchChange,
}: CollectionPointFiltersProps) {
  return (
    <Paper sx={{ p: 2 }}>
      <Stack direction={{ md: 'row', xs: 'column' }} spacing={2}>
        <TextField
          fullWidth
          label="Buscar ponto de coleta"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Digite um nome para filtrar"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon />
                </InputAdornment>
              ),
            },
          }}
          value={search}
        />
      </Stack>
    </Paper>
  )
}
