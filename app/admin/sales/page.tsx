"use client"

import { useState, useEffect } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
  ShoppingCart,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  Plus,
  X,
  Eye,
} from "lucide-react"
import { getSales, parsePrice } from "@/lib/api"

type ApiSale = {
  id: number
  clientId: number
  vehicleId: number
  price: number | string
  status: string
  createdAt: string
  updatedAt: string
  paymentMethod?: string
  client?: any
  vehicle?: any
}

type SaleRow = {
  id: string
  rawId: number
  clientName: string
  clientEmail: string
  clientPhone: string
  clientLocation: string
  vehicle: string
  vehicleVin: string
  vehicleColor: string
  vehicleMileage: string
  vehicleYear: string
  price: number
  tax: number
  registration: number
  status: string
  paymentStatus: string
  paymentMethod: string
  date: string
  timeline: { label: string; date: string; color: string }[]
}

function formatCFA(amount: number) {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}

function formatDate(dateStr: string) {
  if (!dateStr) return "N/A"
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return "N/A"
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })
}

function formatDateTime(dateStr: string) {
  if (!dateStr) return "N/A"
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return "N/A"
  return date.toLocaleString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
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

function mapSales(data: ApiSale[]): SaleRow[] {
  return data.map((sale) => {
    const client = sale.client
    const vehicle = sale.vehicle
    const status = sale.status || "pending"
    const createdAt = sale.createdAt || sale.updatedAt
    const updatedAt = sale.updatedAt || sale.createdAt

    const timeline: { label: string; date: string; color: string }[] = []
    if (createdAt) {
      timeline.push({ label: "Commande creee", date: formatDateTime(createdAt), color: "green" })
    }
    if (updatedAt && updatedAt !== createdAt) {
      timeline.push({
        label: "Derniere mise a jour",
        date: formatDateTime(updatedAt),
        color: status === "completed" ? "green" : status === "cancelled" ? "red" : "yellow",
      })
    }
    if (timeline.length === 0) {
      timeline.push({ label: "Aucune mise a jour", date: "N/A", color: "yellow" })
    }

    const paymentStatus =
      status === "completed" ? "paid" : status === "cancelled" ? "refunded" : "pending"

    return {
      id: `SO-${sale.id}`,
      rawId: sale.id,
      clientName: toClientName(client),
      clientEmail: toText(client?.email),
      clientPhone: toText(client?.phone),
      clientLocation: toText(client?.city || client?.location || client?.address),
      vehicle: toVehicleLabel(vehicle, sale.vehicleId),
      vehicleVin: toText(vehicle?.vin || vehicle?.chassisNumber),
      vehicleColor: toText(vehicle?.color),
      vehicleMileage: toText(vehicle?.mileage || vehicle?.kilometrage || vehicle?.km),
      vehicleYear: toText(vehicle?.year),
      price: parsePrice(sale.price),
      tax: 0,
      registration: 0,
      status,
      paymentStatus,
      paymentMethod: toText(sale?.paymentMethod || client?.paymentMethod, "Non specifie"),
      date: createdAt || updatedAt || "",
      timeline,
    }
  })
}

export default function SalesPage() {
  const [sales, setSales] = useState<SaleRow[]>([])
  const [statusFilter, setStatusFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSale, setSelectedSale] = useState<SaleRow | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isNewSaleOpen, setIsNewSaleOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    loadSales()
  }, [])

  const loadSales = async () => {
    try {
      setIsLoading(true)
      setErrorMessage(null)
      const data = await getSales()
      setSales(mapSales(data as ApiSale[]))
    } catch (error) {
      console.error("Erreur lors du chargement des ventes:", error)
      setErrorMessage("Impossible de charger les ventes.")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredSales = sales.filter((sale) => {
    const matchesSearch =
      sale.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || sale.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalSales = sales.length
  const completedSales = sales.filter((s) => s.status === "completed").length
  const pendingSales = sales.filter((s) => s.status === "pending").length
  const totalRevenue = sales
    .filter((s) => s.status === "completed")
    .reduce((sum, s) => sum + s.price, 0)

  const openDetail = (sale: SaleRow) => {
    setSelectedSale(sale)
    setIsDetailOpen(true)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20">Finalise</Badge>
      case "pending":
        return <Badge className="bg-[#f97316]/10 text-[#f97316] border-[#f97316]/20">En attente</Badge>
      case "cancelled":
        return <Badge className="bg-[#dc2626]/10 text-[#dc2626] border-[#dc2626]/20">Annule</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20">Paye</Badge>
      case "pending":
        return <Badge className="bg-[#f97316]/10 text-[#f97316] border-[#f97316]/20">En attente</Badge>
      case "refunded":
        return <Badge className="bg-[#dc2626]/10 text-[#dc2626] border-[#dc2626]/20">Rembourse</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const stats = [
    {
      title: "Total Ventes",
      value: totalSales.toString(),
      trend: 8,
      icon: ShoppingCart,
      iconBg: "bg-[#1e40af]",
    },
    {
      title: "Ventes Finalisees",
      value: completedSales.toString(),
      trend: 12,
      icon: CheckCircle2,
      iconBg: "bg-[#22c55e]",
    },
    {
      title: "Ventes en Attente",
      value: pendingSales.toString(),
      trend: 3,
      icon: Clock,
      iconBg: "bg-[#dc2626]",
    },
    {
      title: "Revenus des Ventes",
      value: totalRevenue >= 1000000
        ? `${(totalRevenue / 1000000).toFixed(1)}M`
        : formatCFA(totalRevenue),
      trend: 18,
      icon: DollarSign,
      iconBg: "bg-[#eab308]",
    },
  ]

  const timelineColors: Record<string, string> = {
    green: "bg-[#22c55e]",
    yellow: "bg-[#eab308]",
    red: "bg-[#dc2626]",
  }

  if (isLoading) {
    return (
      <AdminLayout title="Ventes">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des ventes...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Ventes">
      <div className="space-y-6">
        <p className="text-muted-foreground -mt-2">
          Gerez et suivez toutes les commandes de vente de vehicules.
        </p>
        {errorMessage && (
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
            {errorMessage}
          </div>
        )}

        {/* Stat Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Card key={i} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.iconBg} p-3 rounded-xl`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-[#22c55e]/10 text-[#22c55e]">
                    <TrendingUp className="h-3 w-3" />
                    +{stat.trend}%
                  </span>
                </div>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sales Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-4">
            <CardTitle className="text-lg font-semibold">Commandes de Vente Recentes</CardTitle>
            <div className="flex items-center gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Tous les statuts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="completed">Finalise</SelectItem>
                  <SelectItem value="pending">En attente</SelectItem>
                  <SelectItem value="cancelled">Annule</SelectItem>
                </SelectContent>
              </Select>
              <Button className="gap-2" onClick={() => setIsNewSaleOpen(true)}>
                <Plus className="h-4 w-4" />
                Nouvelle Vente
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>N Commande</TableHead>
                  <TableHead>Nom du Client</TableHead>
                  <TableHead>Vehicule</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Paiement</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSales.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                      Aucune vente trouvee.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell>
                        <span className="text-primary font-medium text-sm">{sale.id}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary shrink-0">
                            {sale.clientName.charAt(0)}
                          </div>
                          <span className="font-medium">{sale.clientName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{sale.vehicle}</TableCell>
                      <TableCell className="font-semibold">{formatCFA(sale.price)}</TableCell>
                      <TableCell>{getStatusBadge(sale.status)}</TableCell>
                      <TableCell>{getPaymentBadge(sale.paymentStatus)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(sale.date)}</TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary"
                          onClick={() => openDetail(sale)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Sale Detail Side Panel */}
      {isDetailOpen && selectedSale && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsDetailOpen(false)}
            onKeyDown={() => {}}
          />
          <div className="relative w-full max-w-md bg-background border-l border-border shadow-xl overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="sticky top-0 bg-background z-10 flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-bold">Details de la Vente</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDetailOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              {/* Client Info */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Information Client
                </h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {selectedSale.clientName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{selectedSale.clientName}</p>
                    <p className="text-sm text-muted-foreground">{selectedSale.clientEmail}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Telephone</p>
                    <p className="font-medium">{selectedSale.clientPhone}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Localisation</p>
                    <p className="font-medium">{selectedSale.clientLocation}</p>
                  </div>
                </div>
              </div>

              {/* Vehicle Details */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Details du Vehicule
                </h3>
                <Card>
                  <CardContent className="p-4">
                    <p className="font-bold text-base mb-2">{selectedSale.vehicle}</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">VIN</p>
                        <p className="font-medium text-xs break-all">{selectedSale.vehicleVin}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Couleur</p>
                        <p className="font-medium">{selectedSale.vehicleColor}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Kilometrage</p>
                        <p className="font-medium">{selectedSale.vehicleMileage}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Annee</p>
                        <p className="font-medium">{selectedSale.vehicleYear}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Summary */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Resume du Paiement
                </h3>
                <Card>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Prix du Vehicule</span>
                      <span className="font-medium">{formatCFA(selectedSale.price)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Taxes</span>
                      <span className="font-medium">{formatCFA(selectedSale.tax)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Immatriculation</span>
                      <span className="font-medium">{formatCFA(selectedSale.registration)}</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between">
                      <span className="font-bold">Total</span>
                      <span className="font-bold text-primary">
                        {formatCFA(selectedSale.price + selectedSale.tax + selectedSale.registration)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Methode de paiement : <strong className="text-foreground">{selectedSale.paymentMethod}</strong>
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Order Timeline */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Chronologie de la Commande
                </h3>
                <div className="space-y-4">
                  {selectedSale.timeline.map((event, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`h-3 w-3 rounded-full mt-1 ${timelineColors[event.color] || "bg-muted"}`}
                        />
                        {idx < selectedSale.timeline.length - 1 && (
                          <div className="w-px h-8 bg-border mt-1" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{event.label}</p>
                        <p className="text-xs text-muted-foreground">{event.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Sale Dialog */}
      <Dialog open={isNewSaleOpen} onOpenChange={setIsNewSaleOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Nouvelle Vente</DialogTitle>
            <DialogDescription>
              Creer une nouvelle commande de vente de vehicule.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Client</Label>
              <Input placeholder="Nom du client" />
            </div>
            <div className="grid gap-2">
              <Label>Vehicule</Label>
              <Input placeholder="Marque et modele" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Prix (FCFA)</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div className="grid gap-2">
                <Label>Methode de paiement</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Virement Bancaire</SelectItem>
                    <SelectItem value="mobile">Mobile Money</SelectItem>
                    <SelectItem value="cheque">Cheque Certifie</SelectItem>
                    <SelectItem value="cash">Especes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewSaleOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsNewSaleOpen(false)}>
              Creer la Vente
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
