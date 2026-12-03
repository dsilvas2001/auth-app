const TOKEN_KEY = 'auth_token'

/**
 * Guarda el token de sesión.
 * Nota: localStorage es simple pero accesible desde JavaScript (riesgo ante XSS).
 * En producción, lo más seguro es que el backend use cookies httpOnly.
 */
export const tokenStorage = {
  get: (): string | null => localStorage.getItem(TOKEN_KEY),
  set: (token: string): void => localStorage.setItem(TOKEN_KEY, token),
  remove: (): void => localStorage.removeItem(TOKEN_KEY),
}
