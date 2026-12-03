import { Link } from 'react-router'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from '@/hooks/useForm'
import { ROUTES } from '@/routes/paths'
import { MIN_PASSWORD_LENGTH, validateRegister, type RegisterFormValues } from '@/utils/validators'

const INITIAL_VALUES: RegisterFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

export function RegisterPage() {
  const { register } = useAuth()
  const { values, errors, submitError, isSubmitting, handleChange, handleSubmit } = useForm(
    INITIAL_VALUES,
    validateRegister,
  )

  // confirmPassword solo se valida en el frontend: no se envía a la API
  const onSubmit = ({ name, email, password }: RegisterFormValues) => register({ name, email, password })

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">Crear cuenta</h1>
      <p className="mt-1 text-sm text-slate-600">Completa tus datos para registrarte.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-4">
        {submitError && <Alert message={submitError} />}

        <Input
          label="Nombre"
          name="name"
          autoComplete="name"
          placeholder="Tu nombre"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />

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
          autoComplete="new-password"
          placeholder={`Mínimo ${MIN_PASSWORD_LENGTH} caracteres`}
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Input
          label="Confirmar contraseña"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Repite tu contraseña"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <Button type="submit" isLoading={isSubmitting} className="mt-2 w-full">
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        ¿Ya tienes cuenta?{' '}
        <Link to={ROUTES.login} className="font-semibold text-indigo-600 hover:text-indigo-500">
          Inicia sesión
        </Link>
      </p>
    </>
  )
}
