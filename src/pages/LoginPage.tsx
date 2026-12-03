import { Link } from 'react-router'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from '@/hooks/useForm'
import { ROUTES } from '@/routes/paths'
import type { LoginCredentials } from '@/types/auth.types'
import { validateLogin } from '@/utils/validators'

// Fuera del componente: no se vuelve a crear en cada render
const INITIAL_VALUES: LoginCredentials = { email: '', password: '' }

export function LoginPage() {
  const { login } = useAuth()
  const { values, errors, submitError, isSubmitting, handleChange, handleSubmit } = useForm(
    INITIAL_VALUES,
    validateLogin,
  )

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">Iniciar sesión</h1>
      <p className="mt-1 text-sm text-slate-600">Bienvenido de nuevo, ingresa tus datos.</p>

      {/* No hace falta navegar al terminar: GuestRoute redirige solo */}
      <form onSubmit={handleSubmit(login)} noValidate className="mt-6 flex flex-col gap-4">
        {submitError && <Alert message={submitError} />}

        <Input
          label="Correo electrónico"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />

        <Input
          label="Contraseña"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit" isLoading={isSubmitting} className="mt-2 w-full">
          {isSubmitting ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        ¿No tienes cuenta?{' '}
        <Link to={ROUTES.register} className="font-semibold text-indigo-600 hover:text-indigo-500">
          Regístrate
        </Link>
      </p>
    </>
  )
}
