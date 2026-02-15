"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ShoppingBag, Key, CalendarDays, Car, ChevronDown,
  LogOut, User, Loader2, AlertCircle, RefreshCw, BookOpen,
} from "lucide-react"
import Link from "next/link"
import { isAuthenticated, getAuthUser, clearAuthData, getFullName } from "@/lib/auth"
import {
  clientAccountAPI,
  getVehicleById,
  getVehicleImage,
  type ClientProfile,
  type ClientSale,
  type ClientRental,
  type ClientAppointment,
  type ClientReservation,
} from "@/lib/api"
import Image from "next/image"

export default function ClientDashboardPage() {
  const [activeTab, setActiveTab] = useState<"purchases" | "rentals" | "reservations" | "appointments">("purchases")
  const [user, setUser] = useState<any>(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const router = useRouter()

  // API data states
  const [profile, setProfile] = useState<ClientProfile | null>(null)
  const [sales, setSales] = useState<ClientSale[]>([])
  const [rentals, setRentals] = useState<ClientRental[]>([])
  const [appointments, setAppointments] = useState<ClientAppointment[]>([])
  const [reservations, setReservations] = useState<ClientReservation[]>([])
  const [vehiclesMap, setVehiclesMap] = useState<Record<number, any>>({})

  // Loading states
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [loadingSales, setLoadingSales] = useState(true)
  const [loadingRentals, setLoadingRentals] = useState(true)
  const [loadingAppointments, setLoadingAppointments] = useState(true)
  const [loadingReservations, setLoadingReservations] = useState(true)

  // Error states
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }
    const authUser = getAuthUser()
    if (authUser) {
      setUser(authUser)
    }
    fetchAllData()
  }, [])

  useEffect(() => {
    const handleClickOutside = () => setShowUserMenu(false)
    if (showUserMenu) {
      document.addEventListener("click", handleClickOutside)
      return () => document.removeEventListener("click", handleClickOutside)
    }
  }, [showUserMenu])

  const fetchAllData = async () => {
    setError(null)
    // Fetch all data in parallel
    await Promise.allSettled([
      fetchProfile(),
      fetchSales(),
      fetchRentals(),
      fetchAppointments(),
      fetchReservations(),
    ])
  }

  const fetchProfile = async () => {
    setLoadingProfile(true)
    try {
      const data = await clientAccountAPI.getProfile()
      setProfile(data)
    } catch (err: any) {
      console.error("Erreur chargement profil:", err)
      setError("Impossible de charger le profil")
    } finally {
      setLoadingProfile(false)
    }
  }

  const fetchSales = async () => {
    setLoadingSales(true)
    try {
      const data = await clientAccountAPI.getSales()
      setSales(data)
    } catch (err: any) {
      console.error("Erreur chargement achats:", err)
    } finally {
      setLoadingSales(false)
    }
  }

  const fetchRentals = async () => {
    setLoadingRentals(true)
    try {
      const data = await clientAccountAPI.getRentals()
      setRentals(data)
    } catch (err: any) {
      console.error("Erreur chargement locations:", err)
    } finally {
      setLoadingRentals(false)
    }
  }

  const fetchVehicleDetails = async (ids: number[]) => {
    const uniqueIds = [...new Set(ids.filter(Boolean))]
    const results = await Promise.allSettled(
      uniqueIds.map((id) => getVehicleById(String(id)))
    )
    const map: Record<number, any> = {}
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        map[uniqueIds[index]] = result.value
      }
    })
    setVehiclesMap((prev) => ({ ...prev, ...map }))
  }

  const fetchAppointments = async () => {
    setLoadingAppointments(true)
    try {
      const data = await clientAccountAPI.getAppointments()
      setAppointments(data)
      // Fetch vehicle details for images
      const vehicleIds = data
        .map((a) => a.vehicleId || (typeof a.vehicle === "object" ? a.vehicle?.id : null))
        .filter(Boolean)
      if (vehicleIds.length > 0) {
        fetchVehicleDetails(vehicleIds)
      }
    } catch (err: any) {
      console.error("Erreur chargement rendez-vous:", err)
    } finally {
      setLoadingAppointments(false)
    }
  }

  const fetchReservations = async () => {
    setLoadingReservations(true)
    try {
      const data = await clientAccountAPI.getReservations()
      console.log("Reservations fetched:", data)
      setReservations(data)
      const vehicleIds = data
        .map((r) => r.vehicleId || (typeof r.vehicle === "object" ? r.vehicle?.id : null))
        .filter(Boolean)
      if (vehicleIds.length > 0) {
        fetchVehicleDetails(vehicleIds)
      }
    } catch (err: any) {
      console.error("Erreur chargement reservations:", err)
    } finally {
      setLoadingReservations(false)
    }
  }

  const handleLogout = () => {
    clearAuthData()
    setShowUserMenu(false)
    router.push("/login")
  }

  const getStatusBadge = (status: string) => {
    const normalized = status.toLowerCase()
    const styles: Record<string, string> = {
      completed: "bg-[#22c55e]/10 text-[#22c55e] border-0",
      confirmed: "bg-[#22c55e]/10 text-[#22c55e] border-0",
      active: "bg-[#3b82f6]/10 text-[#3b82f6] border-0",
      pending: "bg-[#eab308]/10 text-[#eab308] border-0",
      processing: "bg-[#eab308]/10 text-[#eab308] border-0",
      upcoming: "bg-[#1e40af]/10 text-[#1e40af] border-0",
      cancelled: "bg-[#ef4444]/10 text-[#ef4444] border-0",
    }
    const statusLabels: Record<string, string> = {
      completed: "Terminé",
      confirmed: "Confirmé",
      active: "Actif",
      pending: "En attente",
      processing: "En cours",
      upcoming: "A venir",
      cancelled: "Annulé",
    }
    return (
      <Badge className={styles[normalized] || "bg-[#9ca3af]/10 text-muted-foreground/60"}>
        {statusLabels[normalized] || status}
      </Badge>
    )
  }

  const getVehicleName = (vehicle: any, vehicleId?: number): string => {
    if (!vehicle) return vehicleId ? `Vehicule #${vehicleId}` : "N/A"
    if (typeof vehicle === "string") return vehicle
    if (typeof vehicle === "object" && vehicle.brand) {
      return `${vehicle.brand} ${vehicle.model || ""}`.trim()
    }
    return vehicleId ? `Vehicule #${vehicleId}` : "N/A"
  }

  const getVehicleYear = (vehicle: any): string | null => {
    if (vehicle && typeof vehicle === "object" && vehicle.year) return vehicle.year
    return null
  }

  const getVehicleImg = (vehicle: any, vehicleId?: number): string | null => {
    // Try from the vehicle object itself
    if (vehicle && typeof vehicle === "object") {
      const img = getVehicleImage(vehicle)
      if (img && img !== "/placeholder.svg") return img
      // Try from vehiclesMap using the vehicle's id
      if (vehicle.id && vehiclesMap[vehicle.id]) {
        return getVehicleImage(vehiclesMap[vehicle.id])
      }
    }
    // Try from vehiclesMap using the vehicleId
    if (vehicleId && vehiclesMap[vehicleId]) {
      return getVehicleImage(vehiclesMap[vehicleId])
    }
    return null
  }

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    } catch {
      return dateStr
    }
  }

  const formatPrice = (price: number) => {
    return price.toLocaleString("fr-FR") + " FCFA"
  }

  const displayName = profile?.name || (user ? getFullName(user) : "Client")

  // Computed stats
  const activeRentals = rentals.filter((r) => r.status.toLowerCase() === "active").length
  const upcomingAppointments = appointments.filter(
    (a) => a.status.toLowerCase() === "pending" || a.status.toLowerCase() === "confirmed" || a.status.toLowerCase() === "upcoming"
  ).length

  const isLoading = loadingProfile || loadingSales || loadingRentals || loadingAppointments || loadingReservations

  return (
    <div className="min-h-screen bg-muted/50">
      {/* Client Portal Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border/50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e3a5f]">
                <Car className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-base font-bold text-foreground">Afrikauto</span>
                <p className="text-xs text-muted-foreground/60 leading-none">Espace Client</p>
              </div>
            </Link>

            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowUserMenu(!showUserMenu) }}
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors cursor-pointer"
              >
                <div className="h-9 w-9 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white text-sm font-semibold">
                  {displayName.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-foreground">{displayName}</p>
                  <p className="text-xs text-muted-foreground/60">
                    {profile?.status === "vip" ? "Membre VIP" : "Membre"}
                  </p>
                </div>
                <ChevronDown className={`h-4 w-4 text-muted-foreground/60 transition-transform ${showUserMenu ? "rotate-180" : ""}`} />
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-1 w-52 rounded-lg bg-card border border-border shadow-lg py-1 z-50">
                  <Link
                    href="/"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    <Car className="h-4 w-4 text-muted-foreground" />
                    Accueil
                  </Link>
                  <Link
                    href="/catalogue"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    <User className="h-4 w-4 text-muted-foreground" />
                    Catalogue
                  </Link>
                  <div className="my-1 border-t border-border" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-muted transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Deconnexion
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Mon tableau de bord</h1>
            <p className="text-muted-foreground mt-1">Gerez vos achats, locations et rendez-vous en un seul endroit.</p>
          </div>
          {!isLoading && (
            <Button variant="outline" size="sm" onClick={fetchAllData} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Actualiser
            </Button>
          )}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{error}</p>
            <Button variant="ghost" size="sm" onClick={fetchAllData} className="ml-auto text-destructive hover:text-destructive">
              Réessayer
            </Button>
          </div>
        )}

        {/* Stat Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card shadow-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#22c55e]/10">
                  <ShoppingBag className="h-5 w-5 text-[#22c55e]" />
                </div>
              </div>
              {loadingSales ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Chargement...</span>
                </div>
              ) : (
                <>
                  <p className="text-3xl font-bold text-foreground">{sales.length}</p>
                  <p className="text-sm text-muted-foreground">Achats totaux</p>
                  {profile && (
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      Total: {formatPrice(profile.totalSpent)}
                    </p>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card shadow-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3b82f6]/10">
                  <Key className="h-5 w-5 text-[#3b82f6]" />
                </div>
                {activeRentals > 0 && (
                  <Badge className="bg-[#3b82f6]/10 text-[#3b82f6] border-0 text-xs">
                    {activeRentals} active{activeRentals > 1 ? "s" : ""}
                  </Badge>
                )}
              </div>
              {loadingRentals ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Chargement...</span>
                </div>
              ) : (
                <>
                  <p className="text-3xl font-bold text-foreground">{rentals.length}</p>
                  <p className="text-sm text-muted-foreground">Locations</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card shadow-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f59e0b]/10">
                  <BookOpen className="h-5 w-5 text-[#f59e0b]" />
                </div>
              </div>
              {loadingReservations ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Chargement...</span>
                </div>
              ) : (
                <>
                  <p className="text-3xl font-bold text-foreground">{reservations.length}</p>
                  <p className="text-sm text-muted-foreground">Reservations</p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card shadow-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e40af]/10">
                  <CalendarDays className="h-5 w-5 text-[#1e40af]" />
                </div>
                {upcomingAppointments > 0 && (
                  <Badge className="bg-[#1e40af]/10 text-[#1e40af] border-0 text-xs">
                    {upcomingAppointments} a venir
                  </Badge>
                )}
              </div>
              {loadingAppointments ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Chargement...</span>
                </div>
              ) : (
                <>
                  <p className="text-3xl font-bold text-foreground">{appointments.length}</p>
                  <p className="text-sm text-muted-foreground">Rendez-vous</p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tabbed Table */}
        <Card className="bg-card shadow-sm border-border/50">
          <CardContent className="p-0">
            {/* Tabs */}
            <div className="flex border-b border-border/50">
              {[
                { key: "purchases" as const, label: "Achats", icon: ShoppingBag, count: sales.length },
                { key: "rentals" as const, label: "Locations", icon: Key, count: rentals.length },
                { key: "reservations" as const, label: "Reservations", icon: BookOpen, count: reservations.length },
                { key: "appointments" as const, label: "Rendez-vous", icon: CalendarDays, count: appointments.length },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? "border-[#1e40af] text-[#1e40af]"
                      : "border-transparent text-muted-foreground hover:text-foreground/80"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                  <span className="text-xs text-muted-foreground/60">({tab.count})</span>
                </button>
              ))}
            </div>

            {/* Table Content */}
            <div className="p-6">
              {/* Purchases Tab */}
              {activeTab === "purchases" && (
                <div>
                  {loadingSales ? (
                    <div className="flex items-center justify-center py-12 gap-3 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Chargement des achats...</span>
                    </div>
                  ) : sales.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <ShoppingBag className="h-12 w-12 mb-3 opacity-30" />
                      <p className="text-sm">Aucun achat pour le moment</p>
                      <Link href="/catalogue">
                        <Button variant="outline" size="sm" className="mt-4">
                          Voir le catalogue
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-4 gap-4 pb-3 border-b border-border/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        <span>Vehicule</span>
                        <span>Prix</span>
                        <span>Statut</span>
                        <span>Date</span>
                      </div>
                      {sales.map((sale) => (
                        <div key={sale.id} className="grid grid-cols-4 gap-4 py-4 border-b border-[#f3f4f6] items-center">
                          <div className="flex items-center gap-3">
                            {getVehicleImg(sale.vehicle, sale.vehicleId) ? (
                              <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                                <Image src={getVehicleImg(sale.vehicle, sale.vehicleId)!} alt={getVehicleName(sale.vehicle, sale.vehicleId)} fill className="object-cover" />
                              </div>
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50">
                                <Car className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {getVehicleName(sale.vehicle, sale.vehicleId)}
                              </p>
                              {getVehicleYear(sale.vehicle) && (
                                <p className="text-xs text-muted-foreground/60">{getVehicleYear(sale.vehicle)}</p>
                              )}
                            </div>
                          </div>
                          <p className="text-sm font-semibold text-foreground">{formatPrice(sale.price)}</p>
                          <div>{getStatusBadge(sale.status)}</div>
                          <p className="text-sm text-muted-foreground">{formatDate(sale.createdAt)}</p>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )}

              {/* Reservations Tab */}
              {activeTab === "reservations" && (
                <div>
                  {loadingReservations ? (
                    <div className="flex items-center justify-center py-12 gap-3 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Chargement des reservations...</span>
                    </div>
                  ) : reservations.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <BookOpen className="h-12 w-12 mb-3 opacity-30" />
                      <p className="text-sm">Aucune reservation pour le moment</p>
                      <Link href="/catalogue">
                        <Button variant="outline" size="sm" className="mt-4">
                          Voir le catalogue
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-4 gap-4 pb-3 border-b border-border/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        <span>Vehicule</span>
                        <span>Date de reservation</span>
                        <span>Statut</span>
                        <span>Actions</span>
                      </div>
                      {reservations.map((reservation) => (
                        <div key={reservation.id} className="grid grid-cols-4 gap-4 py-4 border-b border-[#f3f4f6] items-center">
                          <div className="flex items-center gap-3">
                            {getVehicleImg(reservation.vehicle, reservation.vehicleId) ? (
                              <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                                <Image src={getVehicleImg(reservation.vehicle, reservation.vehicleId)!} alt={getVehicleName(reservation.vehicle, reservation.vehicleId)} fill className="object-cover" />
                              </div>
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50">
                                <Car className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                            <p className="text-sm font-medium text-foreground">
                              {getVehicleName(reservation.vehicle, reservation.vehicleId)}
                            </p>
                          </div>
                          <p className="text-sm text-muted-foreground">{formatDate(reservation.createdAt)}</p>
                          <div>{getStatusBadge(reservation.status)}</div>
                          <div>
                              <Link href={`/vehicules/${reservation.vehicle.id}`}>
                                <Button variant="outline" size="sm" className="text-xs">Voir details</Button>
                              </Link>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )}

              {/* Rentals Tab */}
              {activeTab === "rentals" && (
                <div>
                  {loadingRentals ? (
                    <div className="flex items-center justify-center py-12 gap-3 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Chargement des locations...</span>
                    </div>
                  ) : rentals.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <Key className="h-12 w-12 mb-3 opacity-30" />
                      <p className="text-sm">Aucune location pour le moment</p>
                      <Link href="/catalogue">
                        <Button variant="outline" size="sm" className="mt-4">
                          Voir les vehicules disponibles
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-5 gap-4 pb-3 border-b border-border/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        <span>Vehicule</span>
                        <span>Prix total</span>
                        <span>Periode</span>
                        <span>Statut</span>
                        <span>Actions</span>
                      </div>
                      {rentals.map((rental) => (
                        <div key={rental.id} className="grid grid-cols-5 gap-4 py-4 border-b border-[#f3f4f6] items-center">
                          <div className="flex items-center gap-3">
                            {getVehicleImg(rental.vehicle, rental.vehicleId) ? (
                              <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                                <Image src={getVehicleImg(rental.vehicle, rental.vehicleId)!} alt={getVehicleName(rental.vehicle, rental.vehicleId)} fill className="object-cover" />
                              </div>
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50">
                                <Key className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                            <p className="text-sm font-medium text-foreground">
                              {getVehicleName(rental.vehicle, rental.vehicleId)}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-foreground">{formatPrice(rental.totalPrice)}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(rental.startDate)} - {formatDate(rental.endDate)}
                          </p>
                          <div>{getStatusBadge(rental.status)}</div>
                          <div>
                            {rental.status.toLowerCase() === "active" && (
                              <Button variant="outline" size="sm" className="text-xs">Prolonger</Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )}

              {/* Appointments Tab */}
              {activeTab === "appointments" && (
                <div>
                  {loadingAppointments ? (
                    <div className="flex items-center justify-center py-12 gap-3 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Chargement des rendez-vous...</span>
                    </div>
                  ) : appointments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <CalendarDays className="h-12 w-12 mb-3 opacity-30" />
                      <p className="text-sm">Aucun rendez-vous pour le moment</p>
                      <Link href="/rendez-vous">
                        <Button variant="outline" size="sm" className="mt-4">
                          Prendre un rendez-vous
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-5 gap-4 pb-3 border-b border-border/50 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        <span>Type</span>
                        <span>Vehicule</span>
                        <span>Date et heure</span>
                        <span>Statut</span>
                        <span>Actions</span>
                      </div>
                      {appointments.map((appt) => (
                        <div key={appt.id} className="grid grid-cols-5 gap-4 py-4 border-b border-[#f3f4f6] items-center">
                          <p className="text-sm font-medium text-foreground">{appt.type}</p>
                          <div className="flex items-center gap-3">
                            {getVehicleImg(appt.vehicle, appt.vehicleId) ? (
                              <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                                <Image src={getVehicleImg(appt.vehicle, appt.vehicleId)!} alt={getVehicleName(appt.vehicle)} fill className="object-cover" />
                              </div>
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50">
                                <CalendarDays className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                            <p className="text-sm text-foreground/80">{getVehicleName(appt.vehicle)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-foreground">{formatDate(appt.date)}</p>
                            <p className="text-xs text-muted-foreground/60">{appt.time}</p>
                          </div>
                          <div>{getStatusBadge(appt.status)}</div>
                          <div>
                            {appt.status.toLowerCase() !== "completed" && appt.status.toLowerCase() !== "cancelled" && (
                              <Button variant="outline" size="sm" className="text-xs">Replanifier</Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
