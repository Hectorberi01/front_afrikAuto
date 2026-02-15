"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getVehicles, parsePrice, getVehicleImage } from "@/lib/api"
import Link from "next/link"

export function FeaturedCars() {
  const [cars, setCars] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadCars()
  }, [])

  const loadCars = async () => {
    try {
      setIsLoading(true)
      const data = await getVehicles({ limit: 6, available: true })
      setCars(data)
    } catch (error) {
      console.error("Erreur lors du chargement des vehicules:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-500 text-white"
      case "rented": return "bg-blue-500 text-white"
      case "reserved": return "bg-amber-500 text-white"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "available": return "Disponible"
      case "rented": return "En location"
      case "reserved": return "Reserve"
      default: return status
    }
  }

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Vehicules en Vedette
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-pretty">
            Decouvrez notre selection de vehicules premium disponibles a l'achat et a la location
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">Chargement...</p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cars.map((car) => (
                <Card key={car.id} className="group overflow-hidden border-border hover:shadow-lg transition-shadow duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={getVehicleImage(car)}
                      alt={`${car.brand} ${car.model}`}
                      className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge className={`absolute right-3 top-3 ${getStatusColor(car.status)} border-0 text-xs font-medium`}>
                      {getStatusLabel(car.status)}
                    </Badge>
                  </div>
                  <CardContent className="p-5">
                    <Link href={`/vehicules/${car.id}`} className="hover:text-primary transition-colors">
                      <h3 className="text-lg font-bold text-card-foreground">
                        {car.brand} {car.model}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {car.year} {car.category}
                    </p>

                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Prix de vente</p>
                        <p className="text-xl font-bold text-foreground">
                          {parsePrice(car.price).toLocaleString()} <span className="text-sm font-normal text-muted-foreground">FCFA</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Location/jour</p>
                        <p className="text-lg font-bold text-primary">
                          {parsePrice(car.dailyRate).toLocaleString()} <span className="text-xs font-normal">FCFA</span>
                        </p>
                      </div>
                    </div>

                    <Link href={`/vehicules/${car.id}`} className="block mt-4">
                      <Button className="w-full">
                        Voir les Details
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link href="/catalogue">
                <Button size="lg" variant="outline" className="px-8">
                  Voir Tout le Catalogue
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
