import { BrowserRouter } from 'react-router'
import { AuthProvider } from '@/context/AuthProvider'
import { AppRouter } from '@/routes/AppRouter'

/** Punto de entrada de la app: aquí se montan los providers globales. */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </BrowserRouter>
  )
}
