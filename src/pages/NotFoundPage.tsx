import { Link } from 'react-router'
import { ROUTES } from '@/routes/paths'

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
      <p className="text-6xl font-bold text-indigo-600">404</p>
      <h1 className="text-xl font-semibold text-slate-900">Página no encontrada</h1>
      <p className="text-slate-600">La página que buscas no existe o fue movida.</p>
      <Link
        to={ROUTES.home}
        className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
