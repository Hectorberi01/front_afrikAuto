// Utilitaires d'authentification

const AUTH_TOKEN_KEY = "afrikauto_auth_token"
const AUTH_USER_KEY = "afrikauto_auth_user"

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  role: string
  isActive?: boolean
  createdAt?: string
  updatedAt?: string
}

// Helper pour obtenir le nom complet
export const getFullName = (user: User | null): string => {
  if (!user) return "Administrateur"
  return `${user.firstName} ${user.lastName}`
}

export interface AuthResponse {
  token: string
  user: User
}

// Stocker le token et l'utilisateur
export const setAuthData = (data: AuthResponse) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(AUTH_TOKEN_KEY, data.token)
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user))
  }
}

// Récupérer le token
export const getAuthToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(AUTH_TOKEN_KEY)
  }
  return null
}

// Récupérer l'utilisateur connecté
export const getAuthUser = (): User | null => {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem(AUTH_USER_KEY)
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
  }
  return null
}

// Vérifier si l'utilisateur est connecté
export const isAuthenticated = (): boolean => {
  return !!getAuthToken()
}

// Déconnexion
export const clearAuthData = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(AUTH_USER_KEY)
  }
}

// Ajouter le token aux headers des requêtes
export const getAuthHeaders = (): HeadersInit => {
  const token = getAuthToken()
  if (token) {
    return {
      Authorization: `Bearer ${token}`,
    }
  }
  return {}
}
