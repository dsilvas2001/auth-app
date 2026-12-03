import { env } from '@/config/env'
import type { AuthService } from '@/types/auth.types'
import { authApi } from './auth.api'
import { authMock } from './auth.mock'

/**
 * El resto de la app SOLO importa `authService`.
 * Para pasar de la API simulada a la real, cambia VITE_USE_MOCK_API=false en .env
 */
export const authService: AuthService = env.useMockApi ? authMock : authApi
