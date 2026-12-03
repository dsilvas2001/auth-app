/** Convierte cualquier error capturado en un mensaje legible para el usuario. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  return 'Ocurrió un error inesperado. Intenta de nuevo.'
}
