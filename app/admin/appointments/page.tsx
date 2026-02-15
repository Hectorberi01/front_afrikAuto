"use client"

import { useState, useEffect, useMemo } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Search,
  Filter,
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
  List,
} from "lucide-react"
import { getAppointments, patchAppointment, deleteAppointment } from "@/lib/api"

const DAY_NAMES = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"]

function getMonday(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function formatDateRange(monday: Date): string {
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const monthNames = [
    "Janvier", "Fevrier", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Aout", "Septembre", "Octobre", "Novembre", "Decembre",
  ]
  const startMonth = monthNames[monday.getMonth()]
  const endMonth = monthNames[sunday.getMonth()]
  const year = monday.getFullYear()

  if (startMonth === endMonth) {
    return `${startMonth} ${monday.getDate()}-${sunday.getDate()}, ${year}`
  }
  return `${startMonth} ${monday.getDate()} - ${endMonth} ${sunday.getDate()}, ${year}`
}

function getStatusColor(status: string) {
  switch (status) {
    case "confirmed":
      return { bg: "bg-emerald-500/20", border: "border-emerald-500", text: "text-emerald-400", dot: "bg-emerald-500" }
    case "pending":
      return { bg: "bg-amber-500/20", border: "border-amber-500", text: "text-amber-400", dot: "bg-amber-500" }
    case "completed":
      return { bg: "bg-blue-500/20", border: "border-blue-500", text: "text-blue-400", dot: "bg-blue-500" }
    case "cancelled":
      return { bg: "bg-red-500/20", border: "border-red-500", text: "text-red-400", dot: "bg-red-500" }
    default:
      return { bg: "bg-muted", border: "border-muted-foreground", text: "text-muted-foreground", dot: "bg-muted-foreground" }
  }
}

type ApiAppointment = {
  id: number
  client?: any
  clientId?: number
  vehicle?: any
  vehicleId?: number
  type?: string
  date?: string
  time?: string
  status?: string
  phone?: string
  email?: string
}

type AppointmentRow = {
  id: number
  clientName: string
  phone: string
  vehicleLabel: string
  type: string
  date: string
  time: string
  status: string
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

function mapAppointments(data: ApiAppointment[]): AppointmentRow[] {
  return data.map((apt) => ({
    id: apt.id,
    clientName: toClientName(apt.client),
    phone: toText(apt.phone || apt.client?.phone),
    vehicleLabel: toVehicleLabel(apt.vehicle, apt.vehicleId),
    type: apt.type || "Consultation",
    date: apt.date || "",
    time: apt.time || "09:00",
    status: apt.status || "pending",
  }))
}

export default function AppointmentsPage() {
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar")
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [appointments, setAppointments] = useState<AppointmentRow[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentRow | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [currentWeekStart, setCurrentWeekStart] = useState(() => getMonday(new Date()))

  useEffect(() => {
    loadAppointments()
  }, [])

  const loadAppointments = async () => {
    try {
      setIsLoading(true)
      const data = await getAppointments()
      setAppointments(mapAppointments(data as ApiAppointment[]))
    } catch (error) {
      console.error("Erreur lors du chargement des rendez-vous:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateStatus = async (appointment: AppointmentRow, newStatus: string) => {
    try {
      setIsUpdating(true)
      await patchAppointment(appointment.id.toString(), { status: newStatus })
      setAppointments((prev) =>
        prev.map((apt) => (apt.id === appointment.id ? { ...apt, status: newStatus } : apt)),
      )
    } catch (error) {
      console.error("Erreur lors de la mise a jour du statut:", error)
      alert("Erreur lors de la mise a jour du statut")
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDeleteAppointment = async () => {
    if (!selectedAppointment) return
    try {
      setIsUpdating(true)
      await deleteAppointment(selectedAppointment.id.toString())
      setAppointments((prev) => prev.filter((apt) => apt.id !== selectedAppointment.id))
      setIsDeleteDialogOpen(false)
      setSelectedAppointment(null)
    } catch (error) {
      console.error("Erreur lors de la suppression:", error)
      alert("Erreur lors de la suppression du rendez-vous")
    } finally {
      setIsUpdating(false)
    }
  }

  const openDeleteDialog = (appointment: AppointmentRow) => {
    setSelectedAppointment(appointment)
    setIsDeleteDialogOpen(true)
  }

  const goToPrevWeek = () => {
    setCurrentWeekStart((prev) => {
      const d = new Date(prev)
      d.setDate(d.getDate() - 7)
      return d
    })
  }

  const goToNextWeek = () => {
    setCurrentWeekStart((prev) => {
      const d = new Date(prev)
      d.setDate(d.getDate() + 7)
      return d
    })
  }

  const goToToday = () => {
    setCurrentWeekStart(getMonday(new Date()))
  }

  // Build week days array
  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(currentWeekStart)
      d.setDate(currentWeekStart.getDate() + i)
      return d
    })
  }, [currentWeekStart])

  // Map appointments to calendar slots
  const calendarAppointments = useMemo(() => {
    const map: Record<string, any[]> = {}
    for (const apt of appointments) {
      if (apt.status === "cancelled") continue
      if (!apt.date) continue
      const aptDate = new Date(apt.date)
      if (Number.isNaN(aptDate.getTime())) continue
      const dateKey = aptDate.toISOString().split("T")[0]
      // Extract hour from time string (e.g., "09:00", "10:30")
      const timeStr = apt.time || "09:00"
      const hour = parseInt(timeStr.split(":")[0], 10)
      // Snap to nearest hour slot
      const slotKey = `${dateKey}-${String(hour).padStart(2, "0")}:00`
      if (!map[slotKey]) map[slotKey] = []
      map[slotKey].push(apt)
    }
    return map
  }, [appointments])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20">
            Confirme
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 hover:bg-amber-500/20">
            En attente
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/20">
            Termine
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/20">
            Annule
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Essai routier":
        return <Badge variant="outline">Essai routier</Badge>
      case "Consultation":
        return <Badge variant="outline">Consultation</Badge>
      case "Visite showroom":
        return <Badge variant="outline">Visite showroom</Badge>
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      (appointment.clientName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(appointment.id).toLowerCase().includes(searchTerm.toLowerCase()) ||
      (appointment.vehicleLabel || "").toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || appointment.type === typeFilter
    return matchesSearch && matchesType
  })

  if (isLoading) {
    return (
      <AdminLayout title="Rendez-vous">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Chargement des rendez-vous...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Rendez-vous">
      <div className="space-y-6">
        {/* Header with view toggle */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Rendez-vous</h2>
            <p className="text-muted-foreground">Gerez les rendez-vous essai et planifications</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-lg border bg-card overflow-hidden">
              <Button
                variant={viewMode === "calendar" ? "default" : "ghost"}
                size="sm"
                className="rounded-none gap-2"
                onClick={() => setViewMode("calendar")}
              >
                <CalendarIcon className="h-4 w-4" />
                Calendrier
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                className="rounded-none gap-2"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
                Liste
              </Button>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nouveau Rendez-vous
            </Button>
          </div>
        </div>

        {/* Calendar View */}
        {viewMode === "calendar" && (
          <Card>
            <CardContent className="p-6">
              {/* Week Navigation */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="icon" onClick={goToPrevWeek}>
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <h3 className="text-lg font-semibold min-w-[280px] text-center">
                    {formatDateRange(currentWeekStart)}
                  </h3>
                  <Button variant="ghost" size="icon" onClick={goToNextWeek}>
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={goToToday} className="ml-2 bg-transparent">
                    {"Aujourd'hui"}
                  </Button>
                </div>
                {/* Legend */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="text-muted-foreground">Confirme</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span className="text-muted-foreground">En attente</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    <span className="text-muted-foreground">Termine</span>
                  </div>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="border rounded-lg overflow-hidden">
                {/* Header Row */}
                <div className="grid grid-cols-[80px_repeat(7,1fr)] border-b bg-muted/30">
                  <div className="p-3 text-sm font-medium text-muted-foreground border-r">Heure</div>
                  {weekDays.map((day, i) => {
                    const isToday = day.toDateString() === new Date().toDateString()
                    return (
                      <div
                        key={i}
                        className={`p-3 text-center border-r last:border-r-0 ${isToday ? "bg-primary/10" : ""}`}
                      >
                        <p className="text-sm font-semibold">{DAY_NAMES[i]}</p>
                        <p className={`text-xs ${isToday ? "text-primary font-bold" : "text-muted-foreground"}`}>
                          {day.getDate()}
                        </p>
                      </div>
                    )
                  })}
                </div>

                {/* Time Slots */}
                {TIME_SLOTS.map((time) => (
                  <div key={time} className="grid grid-cols-[80px_repeat(7,1fr)] border-b last:border-b-0">
                    <div className="p-3 text-sm text-muted-foreground border-r flex items-start justify-center font-medium">
                      {time}
                    </div>
                    {weekDays.map((day, dayIndex) => {
                      const dateKey = day.toISOString().split("T")[0]
                      const slotKey = `${dateKey}-${time}`
                      const slotAppointments = calendarAppointments[slotKey] || []
                      const isToday = day.toDateString() === new Date().toDateString()

                      return (
                        <div
                          key={dayIndex}
                          className={`p-1.5 border-r last:border-r-0 min-h-[72px] ${isToday ? "bg-primary/5" : ""}`}
                        >
                          {slotAppointments.map((apt) => {
                            const colors = getStatusColor(apt.status)
                            return (
                              <div
                                key={apt.id}
                                className={`${colors.bg} border ${colors.border} rounded-md p-2 cursor-pointer hover:opacity-80 transition-opacity`}
                                title={`${apt.clientName} - ${apt.vehicleLabel} (${apt.status})`}
                              >
                                <p className={`text-xs font-semibold ${colors.text} leading-tight`}>
                                  {apt.clientName}
                                </p>
                                <p className={`text-xs ${colors.text} opacity-75 leading-tight mt-0.5`}>
                                  {apt.vehicleLabel}
                                </p>
                              </div>
                            )
                          })}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par client, ID ou vehicule..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filtrer par type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les types</SelectItem>
                  <SelectItem value="Essai routier">Essai routier</SelectItem>
                  <SelectItem value="Consultation">Consultation</SelectItem>
                  <SelectItem value="Visite showroom">Visite showroom</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Vehicule</TableHead>
                      <TableHead>{"Date & Heure"}</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAppointments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                          Aucun rendez-vous trouve.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAppointments.map((appointment) => (
                        <TableRow key={appointment.id}>
                          <TableCell className="pl-6 font-medium">{appointment.id}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{appointment.clientName}</p>
                              <p className="text-sm text-muted-foreground">{appointment.phone}</p>
                            </div>
                          </TableCell>
                          <TableCell>{getTypeBadge(appointment.type)}</TableCell>
                          <TableCell>{appointment.vehicleLabel}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <p className="font-medium">{appointment.date}</p>
                              <p className="text-muted-foreground">{appointment.time}</p>
                            </div>
                          </TableCell>
                          <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                          <TableCell className="text-right pr-6">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0" disabled={isUpdating}>
                                  <span className="sr-only">Ouvrir le menu</span>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => handleUpdateStatus(appointment, "confirmed")}
                                  disabled={appointment.status === "confirmed"}
                                >
                                  <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                  Confirmer
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleUpdateStatus(appointment, "pending")}
                                  disabled={appointment.status === "pending"}
                                >
                                  <Clock className="mr-2 h-4 w-4 text-orange-600" />
                                  En attente
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleUpdateStatus(appointment, "cancelled")}
                                  disabled={appointment.status === "cancelled"}
                                >
                                  <XCircle className="mr-2 h-4 w-4 text-red-600" />
                                  Annuler
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => openDeleteDialog(appointment)}
                                  className="text-red-600 focus:text-red-600"
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Supprimer
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer ce rendez-vous ?</AlertDialogTitle>
            <AlertDialogDescription>
              {"Vous etes sur le point de supprimer le rendez-vous de "}
              <strong>{selectedAppointment?.clientName}</strong>
              {" prevu le "}
              <strong>{selectedAppointment?.date}</strong>
              {" a "}
              <strong>{selectedAppointment?.time}</strong>
              {". Cette action est irreversible."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAppointment}
              disabled={isUpdating}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isUpdating ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  )
}
