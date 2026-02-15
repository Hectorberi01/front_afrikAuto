// Configuration et utilitaires pour les appels API
import { getAuthToken } from "./auth"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


// Helpers pour parser les donnees du backend
export function parsePrice(value: any): number {
  if (typeof value === "number") return value
  if (typeof value === "string") return Number(value.replace(/[^0-9.]/g, "")) || 0
  return 0
}

export function getVehicleImage(vehicle: any): string {
  if (vehicle?.images?.length > 0) return vehicle.images[0].url
  if (vehicle?.primaryImage?.url) return vehicle.primaryImage.url
  return "/placeholder.svg"
}

export function getAllVehicleImages(vehicle: any): string[] {
  if (vehicle?.images?.length > 0) return vehicle.images.map((img: any) => img.url)
  if (vehicle?.primaryImage?.url) return [vehicle.primaryImage.url]
  return ["/placeholder.svg"]
}

// Fonction utilitaire pour les appels API
export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  
  // Récupérer le token d'authentification
  const token = getAuthToken()

  const config: RequestInit = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, config)

    const data = await response.json()

    if (!response.ok) {
      const errorMessage = data?.message || data?.error || `API Error: ${response.status} ${response.statusText}`
      throw new Error(errorMessage)
    }

    return data
  } catch (error) {
    throw error
  }
}

// Fonctions spécifiques pour chaque ressource

// Véhicules
export const vehiclesAPI = {
  getAll: () => apiRequest<any[]>("/api/vehicles"),
  getById: (id: string) => apiRequest<any>(`/api/vehicles/${id}`),
  create: (data: any) =>
    apiRequest<any>("/api/vehicles", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest<any>(`/api/vehicles/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest<any>(`/api/vehicles/${id}`, {
      method: "DELETE",
    }),
}

export const getVehicles = (params?: { limit?: number; available?: boolean }) => {
  const queryParams = new URLSearchParams()
  if (params?.limit) queryParams.append("limit", params.limit.toString())
  if (params?.available !== undefined) queryParams.append("available", params.available.toString())

  const query = queryParams.toString()
  return apiRequest<any[]>(`/api/vehicles${query ? `?${query}` : ""}`)
}

export const getVehicleById = (id: string) => vehiclesAPI.getById(id)

export const createVehicle = (data: any) => {
  // Handle FormData for file uploads
  if (data instanceof FormData) {
    const token = getAuthToken()
    return fetch(`${API_BASE_URL}/api/vehicles`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: data,
    }).then((res) => {
      if (!res.ok) throw new Error(`API Error: ${res.status}`)
      return res.json()
    })
  }
  return vehiclesAPI.create(data)
}

export const updateVehicle = (id: string, data: any) => vehiclesAPI.update(id, data)
export const deleteVehicle = (id: string) => vehiclesAPI.delete(id)

// Réservations
export const reservationsAPI = {
  getAll: () => apiRequest<any[]>("/api/reservations"),
  getById: (id: string) => apiRequest<any>(`/api/reservations/${id}`),
  create: (data: any) =>
    apiRequest<any>("/api/reservations", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest<any>(`/api/reservations/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest<any>(`/api/reservations/${id}`, {
      method: "DELETE",
    }),
}

export const getReservations = () => reservationsAPI.getAll()
export const getReservationById = (id: string) => reservationsAPI.getById(id)
export const createReservation = (data: any) => reservationsAPI.create(data)
export const updateReservation = (id: string, data: any) => reservationsAPI.update(id, data)
export const deleteReservation = (id: string) => reservationsAPI.delete(id)

// Ventes
export const salesAPI = {
  getAll: () => apiRequest<any[]>("/api/sales"),
  getById: (id: string) => apiRequest<any>(`/api/sales/${id}`),
  create: (data: any) =>
    apiRequest<any>("/api/sales", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStatus: (id: string, data: { status: string }) =>
    apiRequest<any>(`/api/sales/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
}

export const getSales = () => salesAPI.getAll()
export const getSaleById = (id: string) => salesAPI.getById(id)
export const createSale = (data: any) => salesAPI.create(data)
export const updateSaleStatus = (id: string, data: { status: string }) => salesAPI.updateStatus(id, data)

// Locations
export const rentalsAPI = {
  getAll: () => apiRequest<any[]>("/api/rentals"),
  getById: (id: string) => apiRequest<any>(`/api/rentals/${id}`),
  create: (data: any) =>
    apiRequest<any>("/api/rentals", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStatus: (id: string, data: { status: string }) =>
    apiRequest<any>(`/api/rentals/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
}

export const getRentals = () => rentalsAPI.getAll()
export const getRentalById = (id: string) => rentalsAPI.getById(id)
export const createRental = (data: any) => rentalsAPI.create(data)
export const updateRentalStatus = (id: string, data: { status: string }) => rentalsAPI.updateStatus(id, data)

// Rendez-vous
export const appointmentsAPI = {
  getAll: () => apiRequest<any[]>("/api/appointments"),
  getById: (id: string) => apiRequest<any>(`/api/appointments/${id}`),
  create: (data: any) =>
    apiRequest<any>("/api/appointments", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest<any>(`/api/appointments/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  patch: (id: string, data: any) =>
    apiRequest<any>(`/api/appointments/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest<any>(`/api/appointments/${id}`, {
      method: "DELETE",
    }),
}

export const getAppointments = () => appointmentsAPI.getAll()
export const getAppointmentById = (id: string) => appointmentsAPI.getById(id)
export const createAppointment = (data: any) => appointmentsAPI.create(data)
export const updateAppointment = (id: string, data: any) => appointmentsAPI.update(id, data)
export const patchAppointment = (id: string, data: any) => appointmentsAPI.patch(id, data)
export const deleteAppointment = (id: string) => appointmentsAPI.delete(id)

// Clients
export const clientsAPI = {
  getAll: () => apiRequest<any[]>("/api/clients"),
  getById: (id: string) => apiRequest<any>(`/api/clients/${id}`),
  create: (data: any) =>
    apiRequest<any>("/api/clients", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest<any>(`/api/clients/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  patch: (id: string, data: any) =>
    apiRequest<any>(`/api/clients/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest<any>(`/api/clients/${id}`, {
      method: "DELETE",
    }),
}

export const getClients = () => clientsAPI.getAll()
export const getClientById = (id: string) => clientsAPI.getById(id)
export const createClient = (data: any) => clientsAPI.create(data)
export const updateClient = (id: string, data: any) => clientsAPI.update(id, data)
export const deleteClient = (id: string) => clientsAPI.delete(id)

// Newsletter
export const newsletterAPI = {
  subscribe: (email: string) =>
    apiRequest<any>("/api/newsletter/subscribe", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
}

export const subscribeNewsletter = (data: { email: string }) => newsletterAPI.subscribe(data.email)

// Authentification
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    apiRequest<{ token: string; user: { id: number; firstName: string; lastName: string; email: string; role: string } }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  clientLogin: (email: string) =>
    apiRequest<{ token: string; user: { id: number; firstName: string; lastName: string; email: string; role: string } }>("/api/auth/login-client", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  register: (data: { firstName: string; lastName: string; email: string; phone: string; password: string }) =>
    apiRequest<{ token: string; user: { id: number; firstName: string; lastName: string; email: string; role: string } }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    apiRequest<any>("/api/auth/change-password", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  forgotPassword: (email: string) =>
    apiRequest<any>("/api/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  logout: () => apiRequest<any>("/api/auth/logout", { method: "POST" }),
}

export const login = (credentials: { email: string; password: string }) => authAPI.login(credentials)
export const register = (data: { firstName: string; lastName: string; email: string; phone: string; password: string }) => authAPI.register(data)
export const logout = () => authAPI.logout()

// Client Account (Espace Client)
export interface ClientProfile {
  id: number
  name: string
  email: string
  phone: string
  totalReservations: number
  totalSpent: number
  status: string
  newsletterSubscribed: boolean
}

export interface ClientSale {
  id: number
  clientId: number
  vehicleId: number
  price: number
  status: string
  createdAt: string
  updatedAt: string
  vehicle?: any
}

export interface ClientRental {
  id: number
  clientId: number
  vehicleId: number
  startDate: string
  endDate: string
  totalPrice: number
  status: string
  createdAt: string
  updatedAt: string
  vehicle?: any
}

export interface ClientAppointment {
  id: number
  client: string
  email: string
  type: string
  vehicle: any
  vehicleId?: number
  date: string
  time: string
  status: string
}

export interface ClientReservation {
  id: number
  name: string
  email: string
  phone: string
  vehicle: any
  vehicleId?: number
  startDate: string
  endDate: string
  status: string
  amount: number
  deposit: number
  createdAt: string
}

export const clientAccountAPI = {
  getProfile: () => apiRequest<ClientProfile>("/api/me/profile"),
  getSales: () => apiRequest<ClientSale[]>("/api/me/sales"),
  getRentals: () => apiRequest<ClientRental[]>("/api/me/rentals"),
  getAppointments: () => apiRequest<ClientAppointment[]>("/api/me/appointments"),
  getReservations: () => apiRequest<ClientReservation[]>("/api/me/reservations"),
}

// Dashboard Statistics
export interface DashboardOverview {
  activeReservations: { value: number; trendPercent: number }
  todayAppointments: { value: number; trendDelta: number }
  availableVehicles: { value: number; trendDelta: number }
  monthlyRevenue: { value: number; trendPercent: number }
  recentReservations?: any[]
}

export interface DashboardVehicles {
  totalVehicles: number
  available: { count: number; percentage: number }
  rented: { count: number; percentage: number }
  maintenance: { count: number; percentage: number }
}

export interface DashboardClients {
  totalClients: { value: number; trendDelta: number }
  vipClients: { value: number; percentage: number }
  newClientsThisMonth: number
  averageClientValue: number
}

export interface DashboardReports {
  totalRevenue: { value: number; trendPercent: number }
  reservationsCount: { value: number; trendPercent: number }
  utilizationRate: { value: number; trendPercent: number }
  newClients: { value: number; trendPercent: number }
  revenueByCategory: any[]
  topVehicles: any[]
}

export const dashboardAPI = {
  getOverview: () => apiRequest<DashboardOverview>("/api/dashboard/overview"),
  getVehicles: () => apiRequest<DashboardVehicles>("/api/dashboard/vehicles"),
  getClients: () => apiRequest<DashboardClients>("/api/dashboard/clients"),
  getReports: () => apiRequest<DashboardReports>("/api/dashboard/reports"),
}

export const getDashboardOverview = () => dashboardAPI.getOverview()
export const getDashboardVehicles = () => dashboardAPI.getVehicles()
export const getDashboardClients = () => dashboardAPI.getClients()
export const getDashboardReports = () => dashboardAPI.getReports()
