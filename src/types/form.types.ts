/** Un mensaje de error opcional por cada campo del formulario. */
export type FormErrors<T> = Partial<Record<keyof T, string>>
