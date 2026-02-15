"use client"

import { useState, useEffect } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Download, CheckCircle, XCircle, Clock } from "lucide-react"
import { getReservations } from "@/lib/api"

export default function ReservationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [reservations, setReservations] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadReservations()
  }, [])

  const loadReservations = async () => {
    try {
      setIsLoading(true)
      const data = await getReservations()
      setReservations(data)
    } catch (error) {
      console.error("Erreur lors du chargement des réservations:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const calculateStats = () => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear

    // Filter reservations for current month
    const currentMonthReservations = reservations.filter((r) => {
      const date = new Date(r.startDate || r.createdAt)
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    })

    // Filter reservations for last month
    const lastMonthReservations = reservations.filter((r) => {
      const date = new Date(r.startDate || r.createdAt)
      return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear
    })

    // Count by status
    const confirmed = currentMonthReservations.filter((r) => r.status === "confirmed").length
    const pending = currentMonthReservations.filter((r) => r.status === "pending").length

    // Calculate revenues
    const currentRevenue = currentMonthReservations
      .filter((r) => r.status === "confirmed")
      .reduce((sum, r) => sum + (Number.parseFloat(r.amount) || 0), 0)

    const lastRevenue = lastMonthReservations
      .filter((r) => r.status === "confirmed")
      .reduce((sum, r) => sum + (Number.parseFloat(r.amount) || 0), 0)

    const revenueChange = lastRevenue > 0 ? ((currentRevenue - lastRevenue) / lastRevenue) * 100 : 0

    return {
      total: currentMonthReservations.length,
      confirmed,
      confirmedPercentage:
        currentMonthReservations.length > 0 ? (confirmed / currentMonthReservations.length) * 100 : 0,
      pending,
      revenue: currentRevenue,
      revenueChange: Number(revenueChange.toFixed(0)),
    }
  }

  const stats = calculateStats()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            <CheckCircle className="h-3 w-3 mr-1" />
            Confirmé
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
            <Clock className="h-3 w-3 mr-1" />
            En attente
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
            <XCircle className="h-3 w-3 mr-1" />
            Annulé
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  const filteredReservations = reservations.filter((reservation) => {
  const search = searchTerm.toLowerCase();

  const clientName = reservation.client?.name ?? "";
  const reservationId = reservation.id?.toString() ?? "";
  const vehicleLabel = reservation.vehicle
    ? `${reservation.vehicle.brand} ${reservation.vehicle.model}`
    : "";

  const matchesSearch =
    clientName.toLowerCase().includes(search) ||
    reservationId.includes(search) ||
    vehicleLabel.toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "all" || reservation.status === statusFilter;

  return matchesSearch && matchesStatus;
});


  if (isLoading) {
    return (
      <AdminLayout title="Gestion des Réservations">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des réservations...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Gestion des Réservations">
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Réservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">Ce mois-ci</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Confirmées</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
              <p className="text-xs text-muted-foreground mt-1">{stats.confirmedPercentage.toFixed(0)}% du total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">En attente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
              <p className="text-xs text-muted-foreground mt-1">Nécessitent action</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Revenus</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.revenue.toLocaleString("fr-FR")} €</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.revenueChange > 0 ? "+" : ""}
                {stats.revenueChange}% vs mois dernier
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Actions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle>Liste des Réservations</CardTitle>
                <CardDescription>Gérez toutes les réservations de véhicules</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Exporter
                </Button>
                <Button className="gap-2">Nouvelle Réservation</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par client, ID ou véhicule..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="confirmed">Confirmé</SelectItem>
                  <SelectItem value="pending">En attente</SelectItem>
                  <SelectItem value="cancelled">Annulé</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Véhicule</TableHead>
                    <TableHead>Période</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                      <TableCell className="font-medium">{reservation.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {typeof reservation.client === "object" ? reservation.client?.name : reservation.client}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {reservation.email || (typeof reservation.client === "object" ? reservation.client?.email : "")}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {typeof reservation.vehicle === "object"
                          ? `${reservation.vehicle?.brand || ""} ${reservation.vehicle?.model || ""}`.trim()
                          : reservation.vehicle}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p>{reservation.startDate}</p>
                          <p className="text-muted-foreground">→ {reservation.endDate}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{reservation.amount}</p>
                          <p className="text-xs text-muted-foreground">Acompte: {reservation.deposit}</p>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
