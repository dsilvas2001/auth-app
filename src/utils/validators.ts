import type { LoginCredentials, RegisterData } from '@/types/auth.types'
import type { FormErrors } from '@/types/form.types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const MIN_PASSWORD_LENGTH = 6
const MIN_NAME_LENGTH = 2

export type RegisterFormValues = RegisterData & { confirmPassword: string }

function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'El correo es obligatorio'
  if (!EMAIL_REGEX.test(email.trim())) return 'Ingresa un correo válido'
  return undefined
}

export function validateLogin(values: LoginCredentials): FormErrors<LoginCredentials> {
  const errors: FormErrors<LoginCredentials> = {}

  const emailError = validateEmail(values.email)
  if (emailError) errors.email = emailError

  if (!values.password) errors.password = 'La contraseña es obligatoria'

  return errors
}

export function validateRegister(values: RegisterFormValues): FormErrors<RegisterFormValues> {
  const errors: FormErrors<RegisterFormValues> = {}

  if (values.name.trim().length < MIN_NAME_LENGTH) {
    errors.name = `El nombre debe tener al menos ${MIN_NAME_LENGTH} caracteres`
  }

  const emailError = validateEmail(values.email)
  if (emailError) errors.email = emailError

  if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`
  }

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Las contraseñas no coinciden'
  }

  return errors
}
