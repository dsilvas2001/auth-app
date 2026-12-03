export interface User {
  id: string
  name: string
  email: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

/** Lo que el backend responde al hacer login o registro. Ajústalo a tu API. */
export interface AuthResponse {
  token: string
  user: User
}

/**
 * Contrato que cumple cualquier implementación del servicio de auth.
 * Tanto la API real como la simulada lo implementan, así que puedes
 * cambiar una por otra sin tocar el resto de la app.
 */
export interface AuthService {
  login(credentials: LoginCredentials): Promise<AuthResponse>
  register(data: RegisterData): Promise<AuthResponse>
  getProfile(): Promise<User>
}
