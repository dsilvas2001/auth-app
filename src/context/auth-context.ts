import { createContext } from 'react'
import type { LoginCredentials, RegisterData, User } from '@/types/auth.types'

export interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  /** true mientras se comprueba si hay una sesión guardada al abrir la app */
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
}

// El contexto vive en su propio archivo para que AuthProvider.tsx
// exporte solo componentes (requisito de Fast Refresh).
export const AuthContext = createContext<AuthContextValue | null>(null)
