import { useMutation } from '@tanstack/react-query'

import { login } from '@/auth/api/authApi'

export function useLoginMutation() {
  return useMutation({
    mutationFn: login,
  })
}
