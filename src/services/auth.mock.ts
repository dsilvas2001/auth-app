import { ApiError } from '@/api/httpClient'
import type { AuthResponse, AuthService, User } from '@/types/auth.types'
import { tokenStorage } from '@/utils/storage'

/**
 * Implementación SIMULADA: permite usar la app sin backend.
 * Guarda los usuarios en localStorage y simula la demora de la red.
 * ⚠️ Solo para desarrollo: guarda las contraseñas sin cifrar.
 */

interface StoredUser extends User {
  password: string
}

const USERS_KEY = 'mock_users'
const NETWORK_DELAY_MS = 600
const TOKEN_PREFIX = 'mock-token.'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function readUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]') as StoredUser[]
  } catch {
    return []
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

/** Nunca devolvemos la contraseña al resto de la app. */
function toPublicUser(user: StoredUser): User {
  return { id: user.id, name: user.name, email: user.email }
}

function buildAuthResponse(user: StoredUser): AuthResponse {
  return { token: `${TOKEN_PREFIX}${user.id}`, user: toPublicUser(user) }
}

const normalizeEmail = (email: string) => email.trim().toLowerCase()

export const authMock: AuthService = {
  async login({ email, password }) {
    await wait(NETWORK_DELAY_MS)
    const user = readUsers().find((u) => u.email === normalizeEmail(email))

    if (!user || user.password !== password) {
      throw new ApiError('Correo o contraseña incorrectos', 401)
    }
    return buildAuthResponse(user)
  },

  async register({ name, email, password }) {
    await wait(NETWORK_DELAY_MS)
    const users = readUsers()
    const normalizedEmail = normalizeEmail(email)

    if (users.some((u) => u.email === normalizedEmail)) {
      throw new ApiError('Ya existe una cuenta con ese correo', 409)
    }

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    }
    saveUsers([...users, newUser])
    return buildAuthResponse(newUser)
  },

  async getProfile() {
    await wait(NETWORK_DELAY_MS)
    const token = tokenStorage.get()
    const userId = token?.startsWith(TOKEN_PREFIX) ? token.slice(TOKEN_PREFIX.length) : null
    const user = readUsers().find((u) => u.id === userId)

    if (!user) throw new ApiError('Sesión inválida o expirada', 401)
    return toPublicUser(user)
  },
}
