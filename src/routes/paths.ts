/** Todas las rutas en un solo lugar: si cambias una URL, la cambias solo aquí. */
export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
} as const

/** Lo que ProtectedRoute guarda al redirigir al login, para volver después. */
export interface RedirectState {
  from?: string
}
