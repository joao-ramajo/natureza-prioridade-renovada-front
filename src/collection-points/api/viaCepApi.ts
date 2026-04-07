import type { ViaCepAddress } from '@/collection-points/types/viaCep'

export async function getAddressByZipCode(
  zipCode: string,
  signal?: AbortSignal,
) {
  const sanitizedZipCode = zipCode.replace(/\D/g, '')
  const response = await fetch(
    `https://viacep.com.br/ws/${sanitizedZipCode}/json/`,
    {
      signal,
    },
  )

  if (!response.ok) {
    throw new Error('Nao foi possivel consultar o CEP informado.')
  }

  const data = (await response.json()) as ViaCepAddress

  if (data.erro) {
    throw new Error('CEP nao encontrado.')
  }

  return data
}
