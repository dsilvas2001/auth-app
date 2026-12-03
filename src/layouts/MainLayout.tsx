import { Outlet } from 'react-router'
import { Navbar } from '@/components/Navbar'

/** Diseño de las páginas privadas: barra superior + contenido. */
export function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
