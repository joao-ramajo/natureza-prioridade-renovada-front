import FilterAltOffRoundedIcon from '@mui/icons-material/FilterAltOffRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import TuneRoundedIcon from '@mui/icons-material/TuneRounded'
import {
  Button,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

interface CollectionPointFiltersProps {
  availableCategories: string[]
  availableCities: string[]
  availableStates: string[]
  category: string
  city: string
  onCategoryChange: (value: string) => void
  onCityChange: (value: string) => void
  onClearFilters: () => void
  onSearchChange: (value: string) => void
  onStateChange: (value: string) => void
  resultCount: number
  search: string
  state: string
}

export function CollectionPointFilters({
  availableCategories,
  availableCities,
  availableStates,
  category,
  city,
  onCategoryChange,
  onCityChange,
  onClearFilters,
  onSearchChange,
  onStateChange,
  resultCount,
  search,
  state,
}: CollectionPointFiltersProps) {
  return (
    <Paper sx={{ p: { md: 3, xs: 2 } }}>
      <Stack spacing={2.5}>
        <Stack
          alignItems={{ md: 'center', xs: 'flex-start' }}
          direction={{ md: 'row', xs: 'column' }}
          justifyContent="space-between"
          spacing={1.5}
        >
          <Stack spacing={0.5}>
            <Stack alignItems="center" direction="row" spacing={1}>
              <TuneRoundedIcon color="primary" fontSize="small" />
              <Typography fontWeight={700}>Filtros de busca</Typography>
            </Stack>
            <Typography color="text.secondary" variant="body2">
              {resultCount} resultado(s) encontrado(s) com os filtros atuais.
            </Typography>
          </Stack>

          <Button
            onClick={onClearFilters}
            startIcon={<FilterAltOffRoundedIcon />}
            size="small"
            sx={{ alignSelf: { xs: 'stretch', md: 'auto' } }}
            variant="text"
          >
            Limpar filtros
          </Button>
        </Stack>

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
            size="small"
            value={search}
          />

          <TextField
            label="Cidade"
            onChange={(event) => onCityChange(event.target.value)}
            select
            size="small"
            sx={{ minWidth: { md: 180 }, width: { xs: '100%', md: 'auto' } }}
            value={city}
          >
            <MenuItem value="">Todas</MenuItem>
            {availableCities.map((availableCity) => (
              <MenuItem key={availableCity} value={availableCity}>
                {availableCity}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Estado"
            onChange={(event) => onStateChange(event.target.value)}
            select
            size="small"
            sx={{ minWidth: { md: 140 }, width: { xs: '100%', md: 'auto' } }}
            value={state}
          >
            <MenuItem value="">Todos</MenuItem>
            {availableStates.map((availableState) => (
              <MenuItem key={availableState} value={availableState}>
                {availableState}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Tipo de coleta"
            onChange={(event) => onCategoryChange(event.target.value)}
            select
            size="small"
            sx={{ minWidth: { md: 200 }, width: { xs: '100%', md: 'auto' } }}
            value={category}
          >
            <MenuItem value="">Todos</MenuItem>
            {availableCategories.map((availableCategory) => (
              <MenuItem key={availableCategory} value={availableCategory}>
                {availableCategory}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </Stack>
    </Paper>
  )
}
