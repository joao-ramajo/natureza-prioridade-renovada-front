import {
  Alert,
  Button,
  CircularProgress,
  Divider,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'

import { getAddressByZipCode } from '@/collection-points/api/viaCepApi'
import { collectionPointCategories } from '@/collection-points/constants/categories'
import type { CreateCollectionPointPayload } from '@/collection-points/types/collectionPoint'
import {
  getFormErrorMessage,
  getFormFieldError,
} from '@/shared/lib/getFormError'

interface CollectionPointFormProps {
  error?: unknown
  isSubmitting?: boolean
  onSubmit: (payload: CreateCollectionPointPayload) => Promise<void> | void
}

interface CollectionPointFormValues
  extends Omit<CreateCollectionPointPayload, 'address'> {
  number: string
  street: string
}

const initialFormValues: CollectionPointFormValues = {
  category: collectionPointCategories[0],
  city: '',
  name: '',
  number: '',
  principal_image: null,
  state: '',
  street: '',
  zip_code: '',
}

function formatZipCode(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 8)

  if (digits.length <= 5) {
    return digits
  }

  return `${digits.slice(0, 5)}-${digits.slice(5)}`
}

function buildAddress(street: string, number: string) {
  if (street && number) {
    return `${street}, ${number}`
  }

  return street || number
}

export function CollectionPointForm({
  error,
  isSubmitting = false,
  onSubmit,
}: CollectionPointFormProps) {
  const [formValues, setFormValues] =
    useState<CollectionPointFormValues>(initialFormValues)
  const [zipCodeLookupMessage, setZipCodeLookupMessage] = useState('')
  const [isFetchingZipCode, setIsFetchingZipCode] = useState(false)
  const [isZipCodeResolved, setIsZipCodeResolved] = useState(false)
  const [selectedImageName, setSelectedImageName] = useState('')
  const [imagePreviewUrl, setImagePreviewUrl] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    await onSubmit({
      address: buildAddress(formValues.street, formValues.number),
      category: formValues.category,
      city: formValues.city,
      name: formValues.name,
      principal_image: formValues.principal_image,
      state: formValues.state,
      zip_code: formValues.zip_code,
    })
    setFormValues(initialFormValues)
    setSelectedImageName('')
    setImagePreviewUrl('')
    setZipCodeLookupMessage('')
    setIsZipCodeResolved(false)
    toast.success('Ponto de coleta enviado com sucesso.')
  }

  function updateField<Key extends keyof CollectionPointFormValues>(
    field: Key,
    value: CollectionPointFormValues[Key],
  ) {
    setFormValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }))
  }

  function handleZipCodeChange(value: string) {
    setZipCodeLookupMessage('')
    setIsZipCodeResolved(false)
    updateField('zip_code', formatZipCode(value))
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null

    updateField('principal_image', file)
    setSelectedImageName(file?.name ?? '')
  }

  const nameError = getFormFieldError(error, 'name')
  const addressError = getFormFieldError(error, 'address')
  const cityError = getFormFieldError(error, 'city')
  const stateError = getFormFieldError(error, 'state')
  const categoryError = getFormFieldError(error, 'category')
  const zipCodeError = getFormFieldError(error, 'zip_code')
  const principalImageError = getFormFieldError(error, 'principal_image')
  const numberError = getFormFieldError(error, 'address')
  const formErrorMessage =
    error &&
    !nameError &&
    !addressError &&
    !cityError &&
    !stateError &&
    !categoryError &&
    !zipCodeError &&
    !principalImageError
      ? getFormErrorMessage(
          error,
          'Nao foi possivel salvar o ponto. Verifique os dados enviados.',
        )
      : null

  useEffect(() => {
    if (!formValues.principal_image) {
      setImagePreviewUrl('')
      return
    }

    const previewUrl = URL.createObjectURL(formValues.principal_image)
    setImagePreviewUrl(previewUrl)

    return () => {
      URL.revokeObjectURL(previewUrl)
    }
  }, [formValues.principal_image])

  useEffect(() => {
    if (!formErrorMessage) {
      return
    }

    toast.error(formErrorMessage)
  }, [formErrorMessage])

  useEffect(() => {
    const sanitizedZipCode = formValues.zip_code.replace(/\D/g, '')

    if (sanitizedZipCode.length !== 8) {
      setIsFetchingZipCode(false)
      return
    }

    const abortController = new AbortController()

    async function fillAddressByZipCode() {
      try {
        setIsFetchingZipCode(true)
        setZipCodeLookupMessage('')

        const address = await getAddressByZipCode(
          sanitizedZipCode,
          abortController.signal,
        )

        setFormValues((currentValues) => ({
          ...currentValues,
          street: address.logradouro || currentValues.street,
          city: address.localidade || currentValues.city,
          state: address.uf || currentValues.state,
        }))
        setIsZipCodeResolved(true)
      } catch (lookupError) {
        if (abortController.signal.aborted) {
          return
        }

        setIsZipCodeResolved(false)
        const errorMessage =
          lookupError instanceof Error
            ? lookupError.message
            : 'Nao foi possivel buscar o CEP informado.'
        setZipCodeLookupMessage(errorMessage)
        toast.error(errorMessage)
      } finally {
        if (!abortController.signal.aborted) {
          setIsFetchingZipCode(false)
        }
      }
    }

    void fillAddressByZipCode()

    return () => {
      abortController.abort()
    }
  }, [formValues.zip_code])

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{ p: { md: 4, xs: 2.25 } }}
    >
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Typography variant="h5">Cadastrar novo ponto</Typography>
          <Typography color="text.secondary">
            Estrutura inicial simples para o MVP, sem campos fora do escopo.
          </Typography>
        </Stack>

        <Paper sx={{ p: { md: 3, xs: 2 } }} variant="outlined">
          <Stack spacing={3}>
            <Stack spacing={1}>
              <Typography variant="h6">Bloco principal</Typography>
              <Typography color="text.secondary" variant="body2">
                Informacoes principais do ponto de coleta.
              </Typography>
            </Stack>

            <Divider />

            <TextField
              error={Boolean(nameError)}
              fullWidth
              helperText={nameError}
              label="Nome"
              onChange={(event) => updateField('name', event.target.value)}
              required
              value={formValues.name}
            />

            <TextField
              error={Boolean(categoryError)}
              fullWidth
              helperText={categoryError}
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

            <Stack spacing={1}>
              <Button
                component="label"
                fullWidth
                sx={{ justifyContent: 'center' }}
                variant="outlined"
              >
                {selectedImageName
                  ? 'Trocar imagem principal'
                  : 'Selecionar imagem principal'}
                <input
                  hidden
                  accept="image/*"
                  onChange={handleImageChange}
                  type="file"
                />
              </Button>

              <Typography color="text.secondary" variant="body2">
                {selectedImageName || 'Nenhuma imagem selecionada.'}
              </Typography>

              {imagePreviewUrl ? (
                <Paper
                  sx={{
                    alignItems: 'center',
                    backgroundColor: 'background.default',
                    borderRadius: 3,
                    display: 'flex',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    p: 1,
                  }}
                  variant="outlined"
                >
                  <img
                    alt="Preview da imagem principal"
                    src={imagePreviewUrl}
                    style={{
                      borderRadius: 12,
                      display: 'block',
                      maxHeight: 220,
                      maxWidth: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </Paper>
              ) : null}

              {principalImageError ? (
                <Alert severity="error">{principalImageError}</Alert>
              ) : null}
            </Stack>
          </Stack>
        </Paper>

        <Paper sx={{ p: { md: 3, xs: 2 } }} variant="outlined">
          <Stack spacing={3}>
            <Stack spacing={1}>
              <Typography variant="h6">Bloco de localização</Typography>
              <Typography color="text.secondary" variant="body2">
                O endereco enviado para a API sera composto por rua e numero.
              </Typography>
            </Stack>

            <Divider />

            <Stack direction={{ md: 'row', xs: 'column' }} spacing={2}>
              <TextField
                error={Boolean(zipCodeError || zipCodeLookupMessage)}
                fullWidth
                helperText={zipCodeError ?? zipCodeLookupMessage}
                inputProps={{ inputMode: 'numeric', maxLength: 9 }}
                label="CEP"
                onChange={(event) => handleZipCodeChange(event.target.value)}
                required
                slotProps={{
                  input: {
                    endAdornment: isFetchingZipCode ? (
                      <CircularProgress size={18} />
                    ) : undefined,
                  },
                }}
                value={formValues.zip_code}
              />

              <TextField
                error={Boolean(numberError)}
                fullWidth
                helperText={numberError}
                label="Numero"
                onChange={(event) => updateField('number', event.target.value)}
                required
                value={formValues.number}
              />
            </Stack>

            <TextField
              disabled={isZipCodeResolved}
              error={Boolean(addressError)}
              fullWidth
              helperText={
                addressError ??
                (isZipCodeResolved
                  ? 'Rua preenchida automaticamente pelo CEP.'
                  : undefined)
              }
              label="Rua"
              onChange={(event) => updateField('street', event.target.value)}
              required
              value={formValues.street}
            />

            <Stack direction={{ md: 'row', xs: 'column' }} spacing={2}>
              <TextField
                disabled={isZipCodeResolved}
                error={Boolean(cityError)}
                fullWidth
                helperText={
                  cityError ??
                  (isZipCodeResolved
                    ? 'Cidade preenchida automaticamente pelo CEP.'
                    : undefined)
                }
                label="Cidade"
                onChange={(event) => updateField('city', event.target.value)}
                required
                value={formValues.city}
              />

              <TextField
                disabled={isZipCodeResolved}
                error={Boolean(stateError)}
                fullWidth
                helperText={
                  stateError ??
                  (isZipCodeResolved
                    ? 'Estado preenchido automaticamente pelo CEP.'
                    : undefined)
                }
                inputProps={{ maxLength: 2 }}
                label="Estado"
                onChange={(event) =>
                  updateField('state', event.target.value.toUpperCase())
                }
                required
                value={formValues.state}
              />
            </Stack>
          </Stack>
        </Paper>

        <Stack direction="row" justifyContent="flex-end">
          <Button
            disabled={isSubmitting}
            fullWidth
            sx={{ maxWidth: { md: 220, xs: '100%' } }}
            type="submit"
            variant="contained"
          >
            {isSubmitting ? 'Salvando...' : 'Salvar ponto'}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  )
}
