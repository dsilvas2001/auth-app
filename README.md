# auth-app

Plantilla de React con **página principal, login y registro**, lista para conectarse a una API.

**Stack:** React 19 · TypeScript · Vite · React Router · Tailwind CSS

## Cómo correrlo

```bash
npm install
cp .env.example .env   # solo la primera vez
npm run dev
```

Abre http://localhost:5173. Por defecto usa una **API simulada** (`VITE_USE_MOCK_API=true`), así que puedes registrarte e iniciar sesión sin backend. Los usuarios se guardan en el `localStorage` del navegador.

| Comando           | Qué hace                                |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                  |
| `npm run build`   | Revisa los tipos y genera la versión de producción |
| `npm run lint`    | Revisa el código con oxlint             |

## Estructura

```
src/
├── api/
│   └── httpClient.ts      Cliente HTTP (fetch + token + manejo de errores)
├── components/
│   ├── ui/                Piezas reutilizables: Button, Input, Alert, Spinner
│   └── Navbar.tsx
├── config/
│   └── env.ts             Único lugar donde se leen las variables de entorno
├── context/
│   ├── auth-context.ts    Definición del contexto de sesión
│   └── AuthProvider.tsx   Estado de la sesión: user, login, register, logout
├── hooks/
│   ├── useAuth.ts         Acceso a la sesión desde cualquier componente
│   ├── useForm.ts         Formularios controlados con validación
│   └── useFetch.ts        Pedir datos a la API (loading / error / data)
├── layouts/               Diseño compartido (AuthLayout, MainLayout)
├── pages/                 Una página por ruta
├── routes/
│   ├── AppRouter.tsx      Definición de todas las rutas
│   ├── ProtectedRoute.tsx Solo con sesión
│   ├── GuestRoute.tsx     Solo sin sesión (login / registro)
│   └── paths.ts           Constantes con las URLs
├── services/
│   ├── auth.service.ts    Elige entre la API real y la simulada
│   ├── auth.api.ts        Llamadas reales al backend
│   └── auth.mock.ts       Backend simulado para desarrollo
├── types/                 Tipos de TypeScript compartidos
└── utils/                 Validaciones, storage, mensajes de error
```

**Regla general:** las páginas no llaman a `fetch` directamente.
`Página → hook → service → httpClient → API`

## Conectar tu backend real

1. En `.env` pon `VITE_USE_MOCK_API=false` y `VITE_API_URL` con la URL de tu API.
2. Reinicia `npm run dev` (Vite solo lee el `.env` al arrancar).
3. Revisa que tu backend responda lo que espera [src/services/auth.api.ts](src/services/auth.api.ts):

| Método | Ruta             | Body                        | Respuesta           |
| ------ | ---------------- | --------------------------- | ------------------- |
| POST   | `/auth/login`    | `{ email, password }`       | `{ token, user }`   |
| POST   | `/auth/register` | `{ name, email, password }` | `{ token, user }`   |
| GET    | `/auth/me`       | header `Authorization`      | `user`              |

`user` tiene la forma `{ id, name, email }`. Si los errores llegan como `{ "message": "..." }`, ese texto se muestra en el formulario.

Si tu API usa otras rutas o devuelve otra forma, ajusta solo `auth.api.ts` y `types/auth.types.ts`.

> Si el backend está en otro dominio, debe tener **CORS** habilitado para `http://localhost:5173`.

## Agregar un recurso nuevo (ejemplo: productos)

**1. Tipo:** `src/types/product.types.ts`

```ts
export interface Product {
  id: string
  name: string
  price: number
}
```

**2. Servicio:** `src/services/product.service.ts`

```ts
import { http } from '@/api/httpClient'
import type { Product } from '@/types/product.types'

export const productService = {
  getAll: (signal?: AbortSignal) => http.get<Product[]>('/products', { signal }),
  create: (data: Omit<Product, 'id'>) => http.post<Product>('/products', data),
  remove: (id: string) => http.delete<void>(`/products/${id}`),
}
```

**3. Usarlo en una página** con `useFetch`:

```tsx
const { data: products, error, isLoading, refetch } = useFetch(productService.getAll)

if (isLoading) return <Spinner />
if (error) return <Alert message={error} />

return (
  <ul>
    {products?.map((product) => (
      <li key={product.id}>{product.name}</li>
    ))}
  </ul>
)
```

El token se envía solo en cada petición; no tienes que agregarlo a mano.

**4. Nueva página privada:** agrega la ruta en `routes/paths.ts` y en `routes/AppRouter.tsx`, dentro del bloque de `ProtectedRoute`.

## Buenas prácticas aplicadas

- **Separación por responsabilidades:** UI (pages/components), estado (context/hooks) y datos (services/api) en capas distintas.
- **Servicio detrás de una interfaz (`AuthService`):** la API real y la simulada son intercambiables sin tocar componentes.
- **Rutas protegidas** con redirección y regreso a la página que el usuario quería ver.
- **Sesión persistente:** al recargar se valida el token con `/auth/me`; si es inválido se borra.
- **Formularios controlados** con validación en el cliente, errores por campo y error del servidor.
- **Accesibilidad:** `label` asociado a cada input, `aria-invalid`, `aria-describedby` y `role="alert"`.
- **TypeScript estricto** y alias `@/` para imports limpios.
- **Configuración por entorno** con `.env` (no se sube a git; se versiona `.env.example`).

## Para producción, considera

- Guardar la sesión en **cookies httpOnly** en vez de `localStorage` (más seguro ante XSS).
- Manejar la expiración del token (refresh token).
- Agregar tests (Vitest + Testing Library).
