import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '@/utils/errors'

interface FetchState<T> {
  data: T | null
  error: string | null
  isLoading: boolean
}

/**
 * Hook genérico para CONSUMIR TU API en cualquier página.
 *
 *   const { data, error, isLoading, refetch } = useFetch(productService.getAll)
 *
 * ⚠️ `fetcher` debe ser una función estable: definida fuera del componente
 * (como los métodos de un service) o envuelta en useCallback.
 * Si cambia en cada render, el efecto se ejecutaría en bucle.
 */
export function useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<FetchState<T>>({ data: null, error: null, isLoading: true })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    // AbortController cancela la petición si el componente se desmonta
    const controller = new AbortController()

    fetcher(controller.signal)
      .then((data) => setState({ data, error: null, isLoading: false }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setState({ data: null, error: getErrorMessage(error), isLoading: false })
      })

    return () => controller.abort()
  }, [fetcher, reloadKey])

  const refetch = useCallback(() => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    setReloadKey((key) => key + 1)
  }, [])

  return { ...state, refetch }
}
