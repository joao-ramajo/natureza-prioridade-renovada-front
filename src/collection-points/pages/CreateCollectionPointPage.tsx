import { Alert, Stack, Typography } from '@mui/material'

import { CollectionPointForm } from '@/collection-points/components/CollectionPointForm'
import { useCreateCollectionPointMutation } from '@/collection-points/hooks/useCreateCollectionPointMutation'

export function CreateCollectionPointPage() {
  const createCollectionPointMutation = useCreateCollectionPointMutation()

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h3">Cadastro de ponto de coleta</Typography>
        <Typography color="text.secondary">
          Estrutura inicial pronta para evoluir com validacoes e feedbacks da
          API.
        </Typography>
      </Stack>

      {createCollectionPointMutation.isError ? (
        <Alert severity="error">
          Nao foi possivel salvar o ponto. Verifique a configuracao da API.
        </Alert>
      ) : null}

      <CollectionPointForm
        isSubmitting={createCollectionPointMutation.isPending}
        onSubmit={async (payload) => {
          await createCollectionPointMutation.mutateAsync(payload)
        }}
      />
    </Stack>
  )
}
