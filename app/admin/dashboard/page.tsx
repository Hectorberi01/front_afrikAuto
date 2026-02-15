"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Car,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Loader2,
  CheckCircle2,
  ArrowUpRight,
  BarChart3,
  UserPlus,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import {
  dashboardAPI,
  getReservations,
  getAppointments,
  type DashboardOverview,
  type DashboardVehicles,
  type DashboardClients,
  type DashboardReports,
} from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

// Revenue chart mock data (API doesn't expose monthly breakdown yet)
const revenueData = [
  { month: "Jan", ventes: 38, locations: 22 },
  { month: "Fev", ventes: 52, locations: 28 },
  { month: "Mar", ventes: 45, locations: 35 },
  { month: "Avr", ventes: 68, locations: 30 },
  { month: "Mai", ventes: 72, locations: 32 },
  { month: "Jun", ventes: 65, locations: 28 },
  { month: "Jul", ventes: 80, locations: 35 },
  { month: "Aou", ventes: 85, locations: 30 },
  { month: "Sep", ventes: 78, locations: 33 },
  { month: "Oct", ventes: 90, locations: 38 },
  { month: "Nov", ventes: 95, locations: 40 },
  { month: "Dec", ventes: 110, locations: 45 },
]

const getClientName = (client: any): string => {
  if (!client) return "Client inconnu"
  if (typeof client === "string") return client
  if (typeof client === "object" && client.name) return client.name
  return "Client inconnu"
}

const getClientInitial = (client: any): string => {
  const name = getClientName(client)
  return name[0]?.toUpperCase() || "?"
}

const getVehicleLabel = (vehicle: any): string => {
  if (!vehicle) return "N/A"
  if (typeof vehicle === "string") return vehicle
  if (typeof vehicle === "object" && vehicle.brand) {
    return `${vehicle.brand} ${vehicle.model || ""} ${vehicle.year ? `(${vehicle.year})` : ""}`.trim()
  }
  return "N/A"
}

export default function AdminDashboard() {
  const [overview, setOverview] = useState<DashboardOverview | null>(null)
  const [vehicleStats, setVehicleStats] = useState<DashboardVehicles | null>(null)
  const [clientStats, setClientStats] = useState<DashboardClients | null>(null)
  const [reports, setReports] = useState<DashboardReports | null>(null)
  const [recentActivity, setRecentActivity] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/admin/login")
      return
    }

    const loadData = async () => {
      try {
        const results = await Promise.allSettled([
          dashboardAPI.getOverview(),
          dashboardAPI.getVehicles(),
          dashboardAPI.getClients(),
          dashboardAPI.getReports(),
          getReservations(),
          getAppointments(),
        ])

        const overviewData = results[0].status === "fulfilled" ? results[0].value : null
        const vehiclesData = results[1].status === "fulfilled" ? results[1].value : null
        const clientsData = results[2].status === "fulfilled" ? results[2].value : null
        const reportsData = results[3].status === "fulfilled" ? results[3].value : null
        const reservations = results[4].status === "fulfilled" ? results[4].value : []
        const appointments = results[5].status === "fulfilled" ? results[5].value : []

        setOverview(overviewData)
        setVehicleStats(vehiclesData)
        setClientStats(clientsData)
        setReports(reportsData)

        // Build recent activity from reservations and appointments
        const activity: any[] = []

        if (Array.isArray(reservations)) {
          reservations.slice(0, 3).forEach((r: any) => {
            activity.push({
              id: r.id,
              client: r.client,
              action: "Reservation",
              vehicle: r.vehicle,
              status: r.status === "confirmed" ? "Confirme" : r.status === "pending" ? "En attente" : r.status,
              statusColor: r.status === "confirmed" ? "green" : r.status === "pending" ? "yellow" : "gray",
              date: r.startDate || r.createdAt || "-",
            })
          })
        }

        if (Array.isArray(appointments)) {
          appointments.slice(0, 3).forEach((a: any) => {
            activity.push({
              id: `apt-${a.id}`,
              client: a.client,
              action: "Rendez-vous",
              vehicle: a.vehicle,
              status: a.status === "confirmed" ? "Confirme" : a.status === "pending" ? "En attente" : a.status,
              statusColor: a.status === "confirmed" ? "green" : a.status === "pending" ? "yellow" : "gray",
              date: a.date || "-",
            })
          })
        }

        setRecentActivity(activity.slice(0, 6))
      } catch (error) {
        console.error("Erreur chargement dashboard:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [router])

  if (loading) {
    return (
      <AdminLayout title="Tableau de bord">
        <div className="flex items-center justify-center py-32">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-muted-foreground">Chargement du tableau de bord...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const stats = [
    {
      title: "Total Vehicules",
      value: vehicleStats?.totalVehicles?.toString() || overview?.availableVehicles?.value?.toString() || "0",
      trend: overview?.availableVehicles?.trendDelta,
      trendLabel: "vs mois dernier",
      icon: Car,
      iconBg: "bg-[#1e40af]",
      iconColor: "text-white",
      trendType: "delta" as const,
    },
    {
      title: "Reservations Actives",
      value: overview?.activeReservations?.value?.toString() || "0",
      trend: overview?.activeReservations?.trendPercent,
      trendLabel: "vs mois dernier",
      icon: CheckCircle2,
      iconBg: "bg-[#22c55e]",
      iconColor: "text-white",
      trendType: "percent" as const,
    },
    {
      title: "Rendez-vous du Jour",
      value: overview?.todayAppointments?.value?.toString() || "0",
      trend: overview?.todayAppointments?.trendDelta,
      trendLabel: "vs semaine derniere",
      icon: Calendar,
      iconBg: "bg-[#dc2626]",
      iconColor: "text-white",
      trendType: "delta" as const,
    },
    {
      title: "Revenus du Mois",
      value: overview?.monthlyRevenue?.value
        ? `${overview.monthlyRevenue.value.toLocaleString("fr-FR")} FCFA`
        : "0 FCFA",
      trend: overview?.monthlyRevenue?.trendPercent,
      trendLabel: "vs mois dernier",
      icon: DollarSign,
      iconBg: "bg-[#eab308]",
      iconColor: "text-white",
      trendType: "percent" as const,
    },
  ]

  const getActionBadge = (action: string) => {
    switch (action) {
      case "Reservation":
        return (
          <Badge className="bg-[#1e40af]/10 text-[#1e40af] border-[#1e40af]/20 hover:bg-[#1e40af]/20">
            Reservation
          </Badge>
        )
      case "Rendez-vous":
        return (
          <Badge className="bg-[#f97316]/10 text-[#f97316] border-[#f97316]/20 hover:bg-[#f97316]/20">
            Rendez-vous
          </Badge>
        )
      default:
        return <Badge variant="outline">{action}</Badge>
    }
  }

  const getStatusBadge = (status: string, color: string) => {
    const colorMap: Record<string, string> = {
      green: "bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20",
      yellow: "bg-[#eab308]/10 text-[#eab308] border-[#eab308]/20",
      red: "bg-[#dc2626]/10 text-[#dc2626] border-[#dc2626]/20",
      gray: "bg-muted text-muted-foreground",
    }
    return <Badge className={colorMap[color] || colorMap.gray}>{status}</Badge>
  }

  return (
    <AdminLayout title="Tableau de bord">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const isPositive = (stat.trend || 0) >= 0
            const trendValue =
              stat.trendType === "percent"
                ? `${isPositive ? "+" : ""}${stat.trend || 0}%`
                : `${isPositive ? "+" : ""}${stat.trend || 0}`

            return (
              <Card key={index} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.iconBg} p-3 rounded-xl`}>
                      <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive
                        ? "bg-[#22c55e]/10 text-[#22c55e]"
                        : "bg-[#dc2626]/10 text-[#dc2626]"
                        }`}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {trendValue}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Secondary Stats: Vehicles + Clients + Reports */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* Vehicle Stats */}
          {vehicleStats && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Car className="h-4 w-4 text-[#1e40af]" />
                  Etat du Parc
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Disponibles</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#22c55e]">{vehicleStats.available.count}</span>
                    <span className="text-xs text-muted-foreground">({vehicleStats.available.percentage}%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">En location</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#3b82f6]">{vehicleStats.rented.count}</span>
                    <span className="text-xs text-muted-foreground">({vehicleStats.rented.percentage}%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Maintenance</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#f59e0b]">{vehicleStats.maintenance.count}</span>
                    <span className="text-xs text-muted-foreground">({vehicleStats.maintenance.percentage}%)</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Total</span>
                    <span className="text-sm font-bold">{vehicleStats.totalVehicles}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Client Stats */}
          {clientStats && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#eab308]" />
                  Clients
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total clients</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{clientStats.totalClients.value}</span>
                    {clientStats.totalClients.trendDelta > 0 && (
                      <Badge className="bg-[#22c55e]/10 text-[#22c55e] border-0 text-xs">
                        +{clientStats.totalClients.trendDelta}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Clients VIP</span>
                  <span className="text-sm font-semibold">{clientStats.vipClients.value}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Nouveaux ce mois</span>
                  <div className="flex items-center gap-1">
                    <UserPlus className="h-3.5 w-3.5 text-[#22c55e]" />
                    <span className="text-sm font-semibold text-[#22c55e]">{clientStats.newClientsThisMonth}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Valeur moyenne</span>
                    <span className="text-sm font-bold">{clientStats.averageClientValue.toLocaleString("fr-FR")} FCFA</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Reports Summary */}
          {reports && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-[#dc2626]" />
                  Rapports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Revenu total</span>
                  <span className="text-sm font-semibold">{reports.totalRevenue.value.toLocaleString("fr-FR")} FCFA</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Reservations</span>
                  <span className="text-sm font-semibold">{reports.reservationsCount.value}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Taux utilisation</span>
                  <span className="text-sm font-semibold">{reports.utilizationRate.value}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Nouveaux clients</span>
                  <span className="text-sm font-semibold">{reports.newClients.value}</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Revenue Chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">{"Apercu des Revenus"}</CardTitle>
            <Badge variant="outline" className="text-xs">
              12 Derniers Mois
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderColor: "hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))",
                    }}
                    labelStyle={{ color: "hsl(var(--card-foreground))" }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="ventes"
                    name="Revenus Ventes"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "#3b82f6" }}
                    activeDot={{ r: 5, fill: "#3b82f6" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="locations"
                    name="Revenus Locations"
                    stroke="#dc2626"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "#dc2626" }}
                    activeDot={{ r: 5, fill: "#dc2626" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">{"Activite Recente"}</CardTitle>
            <Link href="/admin/reservations">
              <Button variant="ghost" size="sm" className="gap-1 text-primary">
                Voir tout
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentActivity.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Vehicule</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentActivity.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
                            {getClientInitial(item.client)}
                          </div>
                          <span className="font-medium">{getClientName(item.client)}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getActionBadge(item.action)}</TableCell>
                      <TableCell className="text-muted-foreground">{getVehicleLabel(item.vehicle)}</TableCell>
                      <TableCell>{getStatusBadge(item.status, item.statusColor)}</TableCell>
                      <TableCell className="text-muted-foreground">{item.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center text-muted-foreground py-8">{"Aucune activite recente"}</p>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/admin/vehicles" className="block">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="bg-[#1e40af] p-3 rounded-xl">
                  <Car className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold group-hover:text-primary transition-colors">Gerer les Vehicules</p>
                  <p className="text-sm text-muted-foreground">Consulter et modifier le parc</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/reservations" className="block">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="bg-[#22c55e] p-3 rounded-xl">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold group-hover:text-primary transition-colors">Reservations</p>
                  <p className="text-sm text-muted-foreground">Voir les reservations recentes</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/clients" className="block">
            <Card className="group hover:border-primary/50 transition-colors cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="bg-[#eab308] p-3 rounded-xl">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold group-hover:text-primary transition-colors">Clients</p>
                  <p className="text-sm text-muted-foreground">Gerer la base clients</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </AdminLayout>
  )
}
