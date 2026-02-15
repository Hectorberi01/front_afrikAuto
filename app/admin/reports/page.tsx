"use client"

import { useState, useEffect } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, TrendingUp, TrendingDown, DollarSign, Calendar, Car, Users, Loader2 } from "lucide-react"
import { getDashboardReports, type DashboardReports } from "@/lib/api"

export default function ReportsPage() {
  const [reports, setReports] = useState<DashboardReports | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await getDashboardReports()
        setReports(data)
      } catch (error) {
        console.error("Erreur chargement rapports:", error)
      } finally {
        setLoading(false)
      }
    }
    loadReports()
  }, [])

  return (
    <AdminLayout title="Rapports et Statistiques">
      <div className="space-y-6">
        {/* Period Selector */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle>Période d'Analyse</CardTitle>
                <CardDescription>Sélectionnez la période pour générer les rapports</CardDescription>
              </div>
              <div className="flex gap-2">
                <Select defaultValue="month">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sélectionner période" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">Cette semaine</SelectItem>
                    <SelectItem value="month">Ce mois</SelectItem>
                    <SelectItem value="quarter">Ce trimestre</SelectItem>
                    <SelectItem value="year">Cette année</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Exporter PDF
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Revenue Stats */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Revenus Totaux
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reports?.totalRevenue?.value?.toLocaleString() || 0} €</div>
              <div className={`flex items-center gap-1 text-xs mt-1 ${(reports?.totalRevenue?.trendPercent || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {(reports?.totalRevenue?.trendPercent || 0) >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{reports?.totalRevenue?.trendPercent || 0}% vs mois dernier</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Réservations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reports?.reservationsCount?.value || 0}</div>
              <div className={`flex items-center gap-1 text-xs mt-1 ${(reports?.reservationsCount?.trendPercent || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {(reports?.reservationsCount?.trendPercent || 0) >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{reports?.reservationsCount?.trendPercent || 0}% vs mois dernier</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Car className="h-4 w-4" />
                {"Taux d'Utilisation"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reports?.utilizationRate?.value || 0}%</div>
              <div className={`flex items-center gap-1 text-xs mt-1 ${(reports?.utilizationRate?.trendPercent || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {(reports?.utilizationRate?.trendPercent || 0) >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{reports?.utilizationRate?.trendPercent || 0}% vs mois dernier</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Nouveaux Clients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reports?.newClients?.value || 0}</div>
              <div className={`flex items-center gap-1 text-xs mt-1 ${(reports?.newClients?.trendPercent || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {(reports?.newClients?.trendPercent || 0) >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{reports?.newClients?.trendPercent || 0}% vs mois dernier</span>
              </div>
            </CardContent>
          </Card>
        </div>
        )}

        {/* Detailed Reports */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenus par Catégorie</CardTitle>
              <CardDescription>Répartition des revenus par type de véhicule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">SUV</span>
                    <span className="font-medium">45,200 € (36%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "36%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Berline</span>
                    <span className="font-medium">38,900 € (31%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "31%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Luxe</span>
                    <span className="font-medium">28,400 € (23%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "23%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Économique</span>
                    <span className="font-medium">13,180 € (10%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "10%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Véhicules les Plus Loués</CardTitle>
              <CardDescription>Top 5 des véhicules par nombre de réservations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Toyota Camry 2023", count: 24, revenue: "18,000 €" },
                  { name: "BMW X5 2024", count: 18, revenue: "27,000 €" },
                  { name: "Mercedes-Benz C-Class", count: 16, revenue: "19,200 €" },
                  { name: "Audi A4 2023", count: 14, revenue: "13,300 €" },
                  { name: "Range Rover Sport", count: 12, revenue: "24,000 €" },
                ].map((vehicle, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <p className="font-medium">{vehicle.name}</p>
                      <p className="text-sm text-muted-foreground">{vehicle.count} réservations</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{vehicle.revenue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Indicateurs de Performance</CardTitle>
            <CardDescription>Métriques clés de l'activité</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Durée Moyenne de Location</p>
                <p className="text-2xl font-bold">5.2 jours</p>
                <p className="text-xs text-green-600">+0.8 jours vs mois dernier</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Revenu Moyen par Réservation</p>
                <p className="text-2xl font-bold">806 €</p>
                <p className="text-xs text-green-600">+5% vs mois dernier</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Taux de Satisfaction Client</p>
                <p className="text-2xl font-bold">4.8/5</p>
                <p className="text-xs text-green-600">+0.2 vs mois dernier</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
