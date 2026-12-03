import { http } from '@/api/httpClient'
import type { AuthResponse, AuthService, User } from '@/types/auth.types'

/**
 * Implementación REAL: llama a tu backend.
 * 👉 Ajusta las rutas ("/auth/login", etc.) y los tipos a lo que devuelva tu API.
 */
export const authApi: AuthService = {
  login: (credentials) => http.post<AuthResponse>('/auth/login', credentials),
  register: (data) => http.post<AuthResponse>('/auth/register', data),
  getProfile: () => http.get<User>('/auth/me'),
}
