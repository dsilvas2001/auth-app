import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authService } from '@/services/auth.service'
import type { AuthResponse, LoginCredentials, RegisterData, User } from '@/types/auth.types'
import { tokenStorage } from '@/utils/storage'
import { AuthContext, type AuthContextValue } from './auth-context'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  // Si hay un token guardado, empezamos "cargando" hasta validar la sesión
  const [isLoading, setIsLoading] = useState(() => tokenStorage.get() !== null)

  // Al abrir la app: si hay token, pedimos el perfil para restaurar la sesión
  useEffect(() => {
    if (!tokenStorage.get()) return

    let ignore = false // evita actualizar el estado si el efecto ya se limpió

    authService
      .getProfile()
      .then((profile) => {
        if (!ignore) setUser(profile)
      })
      .catch(() => {
        if (!ignore) tokenStorage.remove() // token inválido o expirado
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  const startSession = useCallback(({ token, user }: AuthResponse) => {
    tokenStorage.set(token)
    setUser(user)
  }, [])

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      startSession(await authService.login(credentials))
    },
    [startSession],
  )

  const register = useCallback(
    async (data: RegisterData) => {
      startSession(await authService.register(data))
    },
    [startSession],
  )

  const logout = useCallback(() => {
    tokenStorage.remove()
    setUser(null)
  }, [])

  // useMemo evita que todos los consumidores se re-rendericen en cada render del provider
  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: user !== null, isLoading, login, register, logout }),
    [user, isLoading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
