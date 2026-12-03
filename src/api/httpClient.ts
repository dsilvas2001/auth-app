import { env } from '@/config/env'
import { tokenStorage } from '@/utils/storage'

/** Error con el código HTTP, para poder reaccionar distinto a un 401, 404, 500... */
export class ApiError extends Error {
  readonly status: number
  readonly data: unknown

  constructor(message: string, status: number, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestOptions {
  method?: HttpMethod
  body?: unknown
  headers?: Record<string, string>
  /** Permite cancelar la petición (por ejemplo, si el componente se desmonta). */
  signal?: AbortSignal
}

type GetOptions = Omit<RequestOptions, 'method' | 'body'>

async function parseBody(response: Response): Promise<unknown> {
  if (response.status === 204) return null

  const contentType = response.headers.get('content-type') ?? ''
  return contentType.includes('application/json') ? response.json() : response.text()
}

/** Intenta sacar el mensaje de error que manda el backend: { "message": "..." } */
function extractErrorMessage(data: unknown, status: number): string {
  if (typeof data === 'object' && data !== null && 'message' in data && typeof data.message === 'string') {
    return data.message
  }
  return `Error ${status} en la petición`
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers, signal } = options
  const token = tokenStorage.get()

  let response: Response
  try {
    response = await fetch(`${env.apiUrl}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    })
  } catch (error) {
    // Si la petición fue cancelada a propósito, dejamos pasar el error tal cual
    if (signal?.aborted) throw error
    throw new ApiError('No se pudo conectar con el servidor', 0)
  }

  const data = await parseBody(response)

  if (!response.ok) {
    throw new ApiError(extractErrorMessage(data, response.status), response.status, data)
  }

  return data as T
}

/**
 * Cliente HTTP de la app. Todos los servicios lo usan para hablar con la API:
 *   http.get<Product[]>('/products')
 *   http.post<Product>('/products', nuevoProducto)
 */
export const http = {
  get: <T>(endpoint: string, options?: GetOptions) =>
    request<T>(endpoint, { ...options, method: 'GET' }),

  post: <T>(endpoint: string, body?: unknown, options?: GetOptions) =>
    request<T>(endpoint, { ...options, method: 'POST', body }),

  put: <T>(endpoint: string, body?: unknown, options?: GetOptions) =>
    request<T>(endpoint, { ...options, method: 'PUT', body }),

  patch: <T>(endpoint: string, body?: unknown, options?: GetOptions) =>
    request<T>(endpoint, { ...options, method: 'PATCH', body }),

  delete: <T>(endpoint: string, options?: GetOptions) =>
    request<T>(endpoint, { ...options, method: 'DELETE' }),
}
