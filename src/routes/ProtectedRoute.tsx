import { Navigate, Outlet, useLocation } from 'react-router'
import { FullPageSpinner } from '@/components/ui/Spinner'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES, type RedirectState } from './paths'

/** Solo deja pasar a usuarios con sesión. Si no hay sesión, manda al login. */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <FullPageSpinner />

  if (!isAuthenticated) {
    // Guardamos a dónde quería ir, para regresarlo ahí después del login
    const state: RedirectState = { from: location.pathname }
    return <Navigate to={ROUTES.login} replace state={state} />
  }

  return <Outlet />
}
