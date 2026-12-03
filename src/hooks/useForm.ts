import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { FormErrors } from '@/types/form.types'
import { getErrorMessage } from '@/utils/errors'

const hasErrors = <T>(errors: FormErrors<T>) => Object.values(errors).some(Boolean)

/**
 * Maneja un formulario controlado: valores, errores por campo,
 * estado de envío y error del servidor.
 *
 *   const { values, errors, handleChange, handleSubmit } = useForm(initial, validate)
 *   <form onSubmit={handleSubmit(async (values) => { ... })}>
 */
export function useForm<T extends object>(initialValues: T, validate: (values: T) => FormErrors<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors<T>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Requiere que cada <input> tenga un "name" igual a la propiedad en `values`
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // Borra el error del campo mientras el usuario lo corrige
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (onSubmit: (values: T) => Promise<void>) => async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitError(null)

    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (hasErrors(validationErrors)) return

    setIsSubmitting(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return { values, errors, submitError, isSubmitting, handleChange, handleSubmit }
}
