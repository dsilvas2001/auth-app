import { useAuth } from '@/hooks/useAuth'

export function HomePage() {
  const { user } = useAuth()

  /*
   * 👉 ESPACIO PARA CONSUMIR TU API
   * 1. Crea los tipos:       src/types/product.types.ts
   * 2. Crea el servicio:     src/services/product.service.ts  (usa `http` de @/api/httpClient)
   * 3. Úsalo aquí con el hook:
   *
   *    const { data, error, isLoading, refetch } = useFetch(productService.getAll)
   *
   *    if (isLoading) return <Spinner />
   *    if (error) return <Alert message={error} />
   *    return data?.map((product) => <ProductCard key={product.id} product={product} />)
   */

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold text-slate-900">Hola, {user?.name} 👋</h1>
        <p className="mt-2 text-slate-600">Esta es tu página principal.</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Tu perfil</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">Nombre</dt>
            <dd className="font-medium text-slate-900">{user?.name}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Correo</dt>
            <dd className="font-medium break-all text-slate-900">{user?.email}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-700">Contenido de tu API</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
          Este espacio está listo para mostrar los datos de tu backend. Revisa el comentario al inicio de{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">HomePage.tsx</code>.
        </p>
      </section>
    </div>
  )
}
