// Constantes de configuration de l'application

export const API_BASE_URL = "https://afrikauto-backend.onrender.com"

export const APP_CONFIG = {
  name: "Afrikauto",
  description: "Vente et location de véhicules",
  email: "contact@afrikauto.com",
  phone: "+237 123 456 789",
  address: "Yaoundé, Cameroun",
}

export const VEHICLE_CATEGORIES = ["Berline", "SUV", "Pick-up", "Minibus", "Utilitaire", "Luxe"]

export const VEHICLE_BRANDS = [
  "Toyota",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Honda",
  "Nissan",
  "Ford",
  "Hyundai",
  "Kia",
  "Peugeot",
]

export const TRANSMISSION_TYPES = ["Automatique", "Manuelle"]

export const FUEL_TYPES = ["Essence", "Diesel", "Électrique", "Hybride"]

export const VEHICLE_STATUS = {
  AVAILABLE: "Disponible",
  RENTED: "Loué",
  SOLD: "Vendu",
  MAINTENANCE: "En maintenance",
}

export const APPOINTMENT_TYPES = ["Essai routier", "Consultation", "Visite showroom"]

export const APPOINTMENT_STATUS = {
  PENDING: "En attente",
  CONFIRMED: "Confirmé",
  COMPLETED: "Terminé",
  CANCELLED: "Annulé",
}

export const RESERVATION_STATUS = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  ACTIVE: "Active",
  COMPLETED: "Terminée",
  CANCELLED: "Annulée",
}
