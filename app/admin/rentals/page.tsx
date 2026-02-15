"use client"

import { useEffect, useState } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Car,
  Clock,
  DollarSign,
  TrendingUp,
  Plus,
  Phone,
  CreditCard,
  CheckCircle2,
} from "lucide-react"
import { getRentals, parsePrice, getVehicleImage, createRental, getVehicles } from "@/lib/api"

function formatCFA(amount: number) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}

function formatDate(dateStr: string) {
  if (!dateStr) return "N/A"
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return "N/A"
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

type ApiRental = {
  id: number
  clientId: number
  vehicleId: number
  startDate: string
  endDate: string
  totalPrice: number | string
  status: string
  createdAt: string
  updatedAt: string
  client?: any
  vehicle?: any
}

type RentalRow = {
  id: string
  rawId: number
  clientName: string
  clientEmail: string
  clientPhone: string
  clientLicense: string
  vehicle: string
  vehicleYear: string
  vehicleLicense: string
  vehicleImage: string
  dailyRate: number
  insurance: number
  startDate: string
  endDate: string
  totalDays: number
  totalAmount: number
  deposit: number
  status: string
  paymentStatus: string
}

function toText(value: any, fallback = "Non renseigne") {
  if (typeof value === "string" && value.trim()) return value
  if (typeof value === "number") return value.toString()
  return fallback
}

function toClientName(client: any) {
  if (!client) return "Client inconnu"
  if (client.name) return client.name
  const first = client.firstName || client.firstname || client.prenom
  const last = client.lastName || client.lastname || client.nom
  const fullName = [first, last].filter(Boolean).join(" ").trim()
  return fullName || client.email || "Client inconnu"
}

function toVehicleLabel(vehicle: any, vehicleId?: number) {
  if (!vehicle) return vehicleId ? `Vehicule #${vehicleId}` : "Vehicule inconnu"
  if (vehicle.name) return vehicle.name
  const brand = vehicle.brand || vehicle.make
  const model = vehicle.model
  const label = [brand, model].filter(Boolean).join(" ").trim()
  return label || (vehicleId ? `Vehicule #${vehicleId}` : "Vehicule inconnu")
}

function diffDays(startDate: string, endDate: string) {
  const start = new Date(startDate)
  const end = new Date(endDate)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / msPerDay))
}

function mapRentals(data: ApiRental[]): RentalRow[] {
  return data.map((rental) => {
    const client = rental.client
    const vehicle = rental.vehicle
    const totalAmount = parsePrice(rental.totalPrice)
    const totalDays = diffDays(rental.startDate, rental.endDate)
    const dailyRate = totalDays > 0 ? Math.round(totalAmount / totalDays) : 0

    const paymentStatus =
      rental.status === "completed" ? "paid" : rental.status === "cancelled" ? "refunded" : "pending"

    return {
      id: `LO-${rental.id}`,
      rawId: rental.id,
      clientName: toClientName(client),
      clientEmail: toText(client?.email),
      clientPhone: toText(client?.phone),
      clientLicense: toText(client?.licenseNumber || client?.driverLicense),
      vehicle: toVehicleLabel(vehicle, rental.vehicleId),
      vehicleYear: toText(vehicle?.year),
      vehicleLicense: toText(vehicle?.licensePlate || vehicle?.plateNumber),
      vehicleImage: getVehicleImage(vehicle),
      dailyRate,
      insurance: 0,
      startDate: rental.startDate,
      endDate: rental.endDate,
      totalDays,
      totalAmount,
      deposit: 0,
      status: rental.status || "pending",
      paymentStatus,
    }
  })
}

// Mini calendar component for the rental period
function RentalCalendar({
  startDate,
  endDate,
}: {
  startDate: string
  endDate: string
}) {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const monthStart = new Date(start.getFullYear(), start.getMonth(), 1)
  const dayOfWeek = monthStart.getDay() === 0 ? 6 : monthStart.getDay() - 1
  const daysInMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()

  const days = []
  for (let i = 0; i < dayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const isInRange = (day: number) => {
    if (!day) return false
    const date = new Date(start.getFullYear(), start.getMonth(), day)
    return date >= start && date <= end
  }

  const isStart = (day: number) => day === start.getDate()
  const isEnd = (day: number) => day === end.getDate()

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-7 gap-1 text-center">
        {["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"].map((d) => (
          <div key={d} className="text-xs text-muted-foreground py-1 font-medium">
            {d}
          </div>
        ))}
        {days.map((day, i) => (
          <div
            key={i}
            className={`text-xs py-1.5 rounded-md font-medium ${
              day === null
                ? ""
                : isInRange(day)
                  ? isStart(day) || isEnd(day)
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/20 text-primary"
                  : "text-muted-foreground"
            }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RentalsPage() {
  const [rentals, setRentals] = useState<RentalRow[]>([])
  const [statusFilter, setStatusFilter] = useState("all")
  const [startDateFilter, setStartDateFilter] = useState("")
  const [endDateFilter, setEndDateFilter] = useState("")
  const [selectedRental, setSelectedRental] = useState<RentalRow | null>(null)
  const [isNewRentalOpen, setIsNewRentalOpen] = useState(false)
  const [isVehiclePickerOpen, setIsVehiclePickerOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isVehiclesLoading, setIsVehiclesLoading] = useState(false)
  const [vehiclesError, setVehiclesError] = useState<string | null>(null)
  const [vehicles, setVehicles] = useState<any[]>([])
  const [vehicleSearch, setVehicleSearch] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleId: "",
    vehicleLabel: "",
    startDate: "",
    endDate: "",
  })

  useEffect(() => {
    loadRentals()
  }, [])

  const loadRentals = async () => {
    try {
      setIsLoading(true)
      setErrorMessage(null)
      const data = await getRentals()
      const mapped = mapRentals(data as ApiRental[])
      setRentals(mapped)
      setSelectedRental(mapped[0] || null)
    } catch (error) {
      console.error("Erreur lors du chargement des locations:", error)
      setErrorMessage("Impossible de charger les locations.")
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      vehicleId: "",
      vehicleLabel: "",
      startDate: "",
      endDate: "",
    })
    setSubmitError(null)
  }

  const loadVehicles = async () => {
    try {
      setIsVehiclesLoading(true)
      setVehiclesError(null)
      const data = await getVehicles({ available: true })
      setVehicles(data || [])
    } catch (error) {
      console.error("Erreur lors du chargement des vehicules:", error)
      setVehiclesError("Impossible de charger les vehicules disponibles.")
    } finally {
      setIsVehiclesLoading(false)
    }
  }

  const openVehiclePicker = async () => {
    setIsVehiclePickerOpen(true)
    if (vehicles.length === 0) {
      await loadVehicles()
    }
  }

  const getVehicleLabel = (vehicle: any) => {
    if (!vehicle) return "Vehicule"
    if (vehicle.name) return vehicle.name
    const brand = vehicle.brand || vehicle.make
    const model = vehicle.model
    const label = [brand, model].filter(Boolean).join(" ").trim()
    return label || `Vehicule #${vehicle.id}`
  }

  const filteredVehicles = vehicles.filter((vehicle) => {
    const label = getVehicleLabel(vehicle).toLowerCase()
    return label.includes(vehicleSearch.toLowerCase())
  })

  const handleCreateRental = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.phone || !formData.vehicleId || !formData.startDate || !formData.endDate) {
      setSubmitError("Veuillez renseigner tous les champs obligatoires.")
      return
    }

    try {
      setIsSubmitting(true)
      setSubmitError(null)
      await createRental({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        vehicleId: Number(formData.vehicleId),
        startDate: formData.startDate,
        endDate: formData.endDate,
      })
      await loadRentals()
      setIsNewRentalOpen(false)
      resetForm()
    } catch (error) {
      console.error("Erreur lors de la creation de la location:", error)
      setSubmitError("Impossible de creer la location. Verifiez les informations saisies.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const filteredRentals = rentals.filter((r) => {
    const matchesStatus =
      statusFilter === "all" || r.status === statusFilter
    let matchesDate = true
    if (startDateFilter) {
      matchesDate = matchesDate && r.startDate >= startDateFilter
    }
    if (endDateFilter) {
      matchesDate = matchesDate && r.endDate <= endDateFilter
    }
    return matchesStatus && matchesDate
  })

  const activeRentals = rentals.filter((r) => r.status === "active").length
  const pendingRentals = rentals.filter((r) => r.status === "pending").length
  const totalRevenue = rentals
    .filter((r) => r.status === "completed")
    .reduce((sum, r) => sum + r.totalAmount, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20">
            Actif
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/20">
            Termine
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-[#f97316]/10 text-[#f97316] border-[#f97316]/20">
            En attente
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-[#dc2626]/10 text-[#dc2626] border-[#dc2626]/20">
            Annule
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const stats = [
    {
      title: "Locations Actives",
      value: activeRentals.toString(),
      trend: 8,
      icon: Car,
      iconBg: "bg-[#3b82f6]",
    },
    {
      title: "Locations en Attente",
      value: pendingRentals.toString(),
      trend: 12,
      icon: Clock,
      iconBg: "bg-[#f97316]",
    },
    {
      title: "Revenus Locations",
      value:
        totalRevenue >= 1000000
          ? `${(totalRevenue / 1000000).toFixed(1)}M FCFA`
          : formatCFA(totalRevenue),
      trend: 15,
      icon: DollarSign,
      iconBg: "bg-[#22c55e]",
    },
  ]

  if (isLoading) {
    return (
      <AdminLayout title="Locations">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des locations...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Locations">
      <div className="space-y-6">
        <p className="text-muted-foreground -mt-2">
          Gerez les locations actives et passees.
        </p>
        {errorMessage && (
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
            {errorMessage}
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              Statut:
            </span>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Tous" />
              </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="active">Actif</SelectItem>
                  <SelectItem value="completed">Termine</SelectItem>
                  <SelectItem value="pending">En attente</SelectItem>
                  <SelectItem value="cancelled">Annule</SelectItem>
                </SelectContent>
              </Select>
            </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              Periode:
            </span>
            <Input
              type="date"
              value={startDateFilter}
              onChange={(e) => setStartDateFilter(e.target.value)}
              className="w-[150px]"
            />
            <span className="text-sm text-muted-foreground">a</span>
            <Input
              type="date"
              value={endDateFilter}
              onChange={(e) => setEndDateFilter(e.target.value)}
              className="w-[150px]"
            />
          </div>
          <div className="ml-auto">
            <Button
              className="gap-2"
              onClick={() => setIsNewRentalOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Nouvelle Location
            </Button>
          </div>
        </div>

        {/* Stat Cards - 3 cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat, i) => (
            <Card key={i} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.iconBg} p-3 rounded-xl`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-[#22c55e]/10 text-[#22c55e]">
                    <TrendingUp className="h-3 w-3" />+{stat.trend}%
                  </span>
                </div>
                <p className="text-3xl font-bold tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.title}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Two-column layout: Table + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Rental Management Table */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-lg">Gestion des Locations</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">N Location</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Vehicule</TableHead>
                    <TableHead>Date Debut</TableHead>
                    <TableHead>Date Fin</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRentals.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="h-32 text-center text-muted-foreground"
                      >
                        Aucune location trouvee.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRentals.map((rental) => (
                      <TableRow
                        key={rental.id}
                        className={`cursor-pointer transition-colors ${selectedRental?.id === rental.id ? "bg-muted/50" : "hover:bg-muted/30"}`}
                        onClick={() => setSelectedRental(rental)}
                      >
                        <TableCell className="pl-6">
                          <span className="text-primary font-medium text-sm">
                            {rental.id}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary shrink-0">
                              {rental.clientName.charAt(0)}
                            </div>
                            <span className="font-medium text-sm">
                              {rental.clientName}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {rental.vehicle}
                        </TableCell>
                        <TableCell className="text-sm">
                          {formatDate(rental.startDate)}
                        </TableCell>
                        <TableCell className="text-sm">
                          {formatDate(rental.endDate)}
                        </TableCell>
                        <TableCell className="font-semibold text-sm">
                          {formatCFA(rental.totalAmount)}
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(rental.status)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Right: Rental Details Panel */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Details de la Location</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedRental ? (
                <>
                  {/* Rental Period Calendar */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3">
                      Periode de Location
                    </h4>
                    <Card>
                      <CardContent className="p-3">
                        <RentalCalendar
                          startDate={selectedRental.startDate}
                          endDate={selectedRental.endDate}
                        />
                      </CardContent>
                    </Card>
                  </div>

                  {/* Client Information */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3">
                      Information Client
                    </h4>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                        {selectedRental.clientName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">
                          {selectedRental.clientName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedRental.clientEmail}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" />
                        <span>{selectedRental.clientPhone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>
                          Permis: {selectedRental.clientLicense}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3">Vehicule</h4>
                    <div className="rounded-xl overflow-hidden bg-muted mb-2">
                      <img
                        src={selectedRental.vehicleImage}
                        alt={selectedRental.vehicle}
                        className="w-full h-28 object-cover"
                        crossOrigin="anonymous"
                      />
                    </div>
                    <p className="font-semibold">
                      {selectedRental.vehicleYear}{" "}
                      {selectedRental.vehicle}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Immatriculation: {selectedRental.vehicleLicense}
                    </p>
                  </div>

                  {/* Payment Summary */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3">
                      Resume du Paiement
                    </h4>
                    <Card>
                      <CardContent className="p-4 space-y-2.5">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Tarif/Jour:
                          </span>
                          <span className="font-medium">
                            {formatCFA(selectedRental.dailyRate)}/j
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Duree:
                          </span>
                          <span className="font-medium">
                            {selectedRental.totalDays} jours
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Assurance:
                          </span>
                          <span className="font-medium">
                            {formatCFA(selectedRental.insurance)}
                          </span>
                        </div>
                        <div className="border-t border-border pt-2.5 flex justify-between">
                          <span className="font-bold">Total:</span>
                          <span className="font-bold">
                            {formatCFA(selectedRental.totalAmount)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 pt-1">
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              selectedRental.paymentStatus === "paid"
                                ? "text-[#22c55e]"
                                : selectedRental.paymentStatus === "refunded"
                                  ? "text-[#dc2626]"
                                  : "text-[#f97316]"
                            }`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              selectedRental.paymentStatus === "paid"
                                ? "text-[#22c55e]"
                                : selectedRental.paymentStatus === "refunded"
                                  ? "text-[#dc2626]"
                                  : "text-[#f97316]"
                            }`}
                          >
                            {selectedRental.paymentStatus === "paid"
                              ? "Paye"
                              : selectedRental.paymentStatus === "refunded"
                                ? "Rembourse"
                                : "En attente"}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground py-12">
                  <Car className="h-10 w-10 mx-auto mb-3 opacity-40" />
                  <p className="text-sm">
                    Selectionnez une location pour voir les details.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* New Rental Dialog */}
      <Dialog
        open={isNewRentalOpen}
        onOpenChange={(open) => {
          setIsNewRentalOpen(open)
          if (!open) resetForm()
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Nouvelle Location</DialogTitle>
            <DialogDescription>
              Renseignez les informations du client et la periode de location.
            </DialogDescription>
          </DialogHeader>
          <form className="grid gap-5 py-2" onSubmit={handleCreateRental}>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <p className="text-sm font-semibold mb-3">Informations client</p>
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <Label>Nom complet</Label>
                  <Input
                    placeholder="Jean Dupont"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="grid gap-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="jean@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Telephone</Label>
                    <Input
                      placeholder="+225 0700000000"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <p className="text-sm font-semibold mb-3">Details de location</p>
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <Label>ID Vehicule</Label>
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Selectionner une voiture"
                      value={formData.vehicleLabel || (formData.vehicleId ? `Vehicule #${formData.vehicleId}` : "")}
                      readOnly
                    />
                    <Button type="button" variant="outline" onClick={openVehiclePicker}>
                      Choisir
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="grid gap-2">
                    <Label>Date de debut</Label>
                    <Input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Date de fin</Label>
                    <Input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            {submitError && (
              <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {submitError}
              </div>
            )}

            <DialogFooter className="pt-1">
              <Button
                variant="outline"
                type="button"
                onClick={() => setIsNewRentalOpen(false)}
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creation..." : "Creer la Location"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Vehicle Picker Dialog */}
      <Dialog open={isVehiclePickerOpen} onOpenChange={setIsVehiclePickerOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Choisir une voiture disponible</DialogTitle>
            <DialogDescription>
              Recherchez une voiture par son nom et selectionnez-la.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3">
            <Input
              placeholder="Rechercher par nom (ex: Toyota Corolla)"
              value={vehicleSearch}
              onChange={(e) => setVehicleSearch(e.target.value)}
            />

            {vehiclesError && (
              <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {vehiclesError}
              </div>
            )}

            <div className="max-h-[360px] overflow-y-auto border rounded-lg">
              {isVehiclesLoading ? (
                <div className="p-6 text-center text-muted-foreground">Chargement des vehicules...</div>
              ) : filteredVehicles.length === 0 ? (
                <div className="p-6 text-center text-muted-foreground">Aucun vehicule disponible.</div>
              ) : (
                <div className="divide-y">
                  {filteredVehicles.map((vehicle) => (
                    <button
                      key={vehicle.id}
                      type="button"
                      className="w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          vehicleId: String(vehicle.id),
                          vehicleLabel: getVehicleLabel(vehicle),
                        }))
                        setIsVehiclePickerOpen(false)
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-16 rounded-md bg-muted overflow-hidden shrink-0">
                          <img
                            src={getVehicleImage(vehicle)}
                            alt={getVehicleLabel(vehicle)}
                            className="h-full w-full object-cover"
                            crossOrigin="anonymous"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{getVehicleLabel(vehicle)}</p>
                          <p className="text-xs text-muted-foreground">
                            ID {vehicle.id}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsVehiclePickerOpen(false)}>
              Fermer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
