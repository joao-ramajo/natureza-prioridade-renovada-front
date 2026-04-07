import { isAxiosError } from 'axios'

import type { ValidationErrorResponse } from '@/shared/types/http'

export function getFormErrorMessage(error: unknown, fallbackMessage: string) {
  if (!isAxiosError<ValidationErrorResponse>(error)) {
    return fallbackMessage
  }

  return error.response?.data?.message ?? fallbackMessage
}

export function getFormFieldError(error: unknown, field: string) {
  if (!isAxiosError<ValidationErrorResponse>(error)) {
    return undefined
  }

  return error.response?.data?.errors?.[field]?.[0]
}
