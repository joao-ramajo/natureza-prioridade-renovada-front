import {
  Alert,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { type FormEvent, useState } from 'react'

import { collectionPointCategories } from '@/collection-points/constants/categories'
import type { CreateCollectionPointPayload } from '@/collection-points/types/collectionPoint'

interface CollectionPointFormProps {
  isSubmitting?: boolean
  onSubmit: (payload: CreateCollectionPointPayload) => Promise<void> | void
}

const initialFormValues: CreateCollectionPointPayload = {
  address: '',
  category: collectionPointCategories[0],
  city: '',
  name: '',
  state: '',
}

export function CollectionPointForm({
  isSubmitting = false,
  onSubmit,
}: CollectionPointFormProps) {
  const [formValues, setFormValues] =
    useState<CreateCollectionPointPayload>(initialFormValues)
  const [successMessage, setSuccessMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    await onSubmit(formValues)
    setFormValues(initialFormValues)
    setSuccessMessage('Ponto de coleta enviado com sucesso.')
  }

  function updateField<Key extends keyof CreateCollectionPointPayload>(
    field: Key,
    value: CreateCollectionPointPayload[Key],
  ) {
    setFormValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }))
  }

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{ p: { md: 4, xs: 3 } }}
    >
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Typography variant="h5">Cadastrar novo ponto</Typography>
          <Typography color="text.secondary">
            Estrutura inicial simples para o MVP, sem campos fora do escopo.
          </Typography>
        </Stack>

        {successMessage ? (
          <Alert severity="success">{successMessage}</Alert>
        ) : null}

        <TextField
          fullWidth
          label="Nome"
          onChange={(event) => updateField('name', event.target.value)}
          required
          value={formValues.name}
        />

        <TextField
          fullWidth
          label="Endereço"
          onChange={(event) => updateField('address', event.target.value)}
          required
          value={formValues.address}
        />

        <Stack direction={{ md: 'row', xs: 'column' }} spacing={2}>
          <TextField
            fullWidth
            label="Cidade"
            onChange={(event) => updateField('city', event.target.value)}
            required
            value={formValues.city}
          />

          <TextField
            fullWidth
            label="Estado"
            onChange={(event) => updateField('state', event.target.value)}
            required
            value={formValues.state}
          />
        </Stack>

        <TextField
          fullWidth
          label="Categoria"
          onChange={(event) => updateField('category', event.target.value)}
          select
          value={formValues.category}
        >
          {collectionPointCategories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </TextField>

        <Stack direction="row" justifyContent="flex-end">
          <Button disabled={isSubmitting} type="submit" variant="contained">
            {isSubmitting ? 'Salvando...' : 'Salvar ponto'}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  )
}
