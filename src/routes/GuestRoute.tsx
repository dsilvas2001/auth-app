import { Navigate, Outlet, useLocation } from 'react-router'
import { FullPageSpinner } from '@/components/ui/Spinner'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES, type RedirectState } from './paths'

/**
 * Solo para usuarios SIN sesión (login y registro).
 * En cuanto el usuario inicia sesión o se registra, este componente
 * lo redirige solo: las páginas no necesitan llamar a navigate().
 */
export function GuestRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <FullPageSpinner />

  if (isAuthenticated) {
    const from = (location.state as RedirectState | null)?.from ?? ROUTES.home
    return <Navigate to={from} replace />
  }

  return <Outlet />
}
