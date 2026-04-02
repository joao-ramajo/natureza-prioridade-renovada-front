import { useEffect, useState } from 'react'

export function useDebouncedValue<T>(value: T, delayInMs: number) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedValue(value)
    }, delayInMs)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [delayInMs, value])

  return debouncedValue
}
