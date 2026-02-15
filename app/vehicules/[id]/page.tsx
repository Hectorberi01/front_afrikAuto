"use client"

import { useState, useEffect, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft, Heart, Share2, Fuel, Gauge, Calendar,
  ShoppingCart, Key, CalendarDays, Activity,
} from "lucide-react"
import { getVehicleById } from "@/lib/api"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function VehicleDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [vehicle, setVehicle] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorited, setIsFavorited] = useState(false)

  const [rentalStart, setRentalStart] = useState("")
  const [rentalEnd, setRentalEnd] = useState("")

  const rentalDays = useMemo(() => {
    if (!rentalStart || !rentalEnd) return 0
    const start = new Date(rentalStart)
    const end = new Date(rentalEnd)
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }, [rentalStart, rentalEnd])

  const rentalTotal = useMemo(() => {
    const rate = Number(String(vehicle?.dailyRate || "0").replace(/[^0-9.]/g, "")) || 0
    return rentalDays * rate
  }, [rentalDays, vehicle?.dailyRate])

  useEffect(() => {
    loadVehicle()
  }, [params.id])

  const loadVehicle = async () => {
    try {
      setIsLoading(true)
      const data = await getVehicleById(params.id as string)
      setVehicle(data)
    } catch (error) {
      console.error("Error loading vehicle:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-muted/50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-[#1e3a5f] border-t-transparent mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">Chargement des details du vehicule...</p>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  if (!vehicle) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-muted/50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Vehicule introuvable</h1>
            <Button onClick={() => router.push("/catalogue")} className="bg-[#1e3a5f] text-white">
              Retour au catalogue
            </Button>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const images =
    vehicle.images && vehicle.images.length > 0
      ? vehicle.images
      : vehicle.primaryImage
        ? [{ url: vehicle.primaryImage }]
        : []

  const featuresList =
    typeof vehicle.features === "string"
      ? vehicle.features.split(",").map((f: string) => f.trim()).filter(Boolean)
      : Array.isArray(vehicle.features)
        ? vehicle.features
        : []

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-[#22c55e] text-white border-0">Disponible</Badge>
      case "rented":
        return <Badge className="bg-[#3b82f6] text-white border-0">En location</Badge>
      case "sold":
        return <Badge className="bg-[#dc2626] text-white border-0">Vendu</Badge>
      default:
        return <Badge className="bg-[#22c55e] text-white border-0">Disponible</Badge>
    }
  }

  const priceNum = Number(String(vehicle.price || "0").replace(/[^0-9.]/g, "")) || 0
  const dailyRateNum = Number(String(vehicle.dailyRate || "0").replace(/[^0-9.]/g, "")) || 0
  const mileageStr = vehicle.mileage ? String(vehicle.mileage).replace(/[^0-9.,]/g, "") : "N/A"

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted/50">
        <div className="container mx-auto px-4 py-8">
          {/* Back + Breadcrumb */}
          <div className="mb-6 flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Button>
            <div className="flex items-center gap-2 text-sm text-muted-foreground/60">
              <Link href="/" className="hover:text-foreground/80">Accueil</Link>
              <span>/</span>
              <Link href="/catalogue" className="hover:text-foreground/80">Vehicules</Link>
              <span>/</span>
              <span className="text-foreground/80">{vehicle.brand} {vehicle.model}</span>
            </div>
          </div>

          {/* Top Section: Gallery + Sidebar */}
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left Column - Gallery + Title (3 cols) */}
            <div className="lg:col-span-3 space-y-6">
              {/* Image Gallery */}
              <div className="relative">
                <div className="rounded-xl overflow-hidden bg-card shadow-sm">
                  <div className="relative">
                    <img
                      src={images[selectedImage]?.url || "/placeholder.svg?height=450&width=800&query=luxury+car"}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-[420px] object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      {getStatusBadge(vehicle.status)}
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                      <button
                        onClick={() => setIsFavorited(!isFavorited)}
                        className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                          isFavorited ? "bg-[#dc2626] text-white" : "bg-card/80 text-foreground/80 hover:bg-card"
                        }`}
                      >
                        <Heart className={`h-5 w-5 ${isFavorited ? "fill-current" : ""}`} />
                      </button>
                      <button className="p-2 rounded-full bg-card/80 text-foreground/80 hover:bg-card backdrop-blur-sm">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-2 mt-3">
                    {images.map((image: any, index: number) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImage === index
                            ? "border-[#1e3a5f] shadow-md"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={image.url || "/placeholder.svg?height=60&width=80&query=car+thumbnail"}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-16 h-16 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Vehicle Title */}
              <h1 className="text-2xl font-bold text-foreground">
                {vehicle.brand} {vehicle.model} {vehicle.year}
              </h1>

              {/* Description Card */}
              <Card className="bg-card shadow-sm border-border/50">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-foreground mb-2">Description</h2>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {vehicle.description ||
                      `Ce magnifique ${vehicle.year} ${vehicle.brand} ${vehicle.model} represente le melange parfait de luxe, de performance et de polyvalence. Avec son moteur turbo puissant, son systeme de transmission sophistique et ses equipements interieurs premium, ce vehicule offre une experience de conduite exceptionnelle. Il est equipe de la derniere technologie ${vehicle.brand}, de sieges en cuir premium et de fonctionnalites de securite avancees pour un confort optimal.`}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Pricing + Actions (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Pricing Card */}
              <Card className="bg-card shadow-sm border-border/50">
                <CardContent className="p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-3">Tarification</h3>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Prix de vente</span>
                      <span className="text-2xl font-bold text-foreground">
                        {priceNum.toLocaleString()} FCFA
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Location par jour</span>
                      <span className="text-lg font-bold text-[#3b82f6]">
                        {dailyRateNum.toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>

                  <Separator />

                  {/* Key Specifications */}
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">Caracteristiques</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: Activity, label: "Kilometrage", value: mileageStr + (mileageStr !== "N/A" ? " km" : "") },
                        { icon: Fuel, label: "Carburant", value: vehicle.fuel || "N/A" },
                        { icon: Gauge, label: "Transmission", value: vehicle.transmission || "N/A" },
                        { icon: Calendar, label: "Annee", value: vehicle.year?.toString() || "N/A" },
                      ].map((spec, i) => (
                        <div key={i} className="flex flex-col items-center p-3 rounded-lg bg-muted/50 text-center">
                          <spec.icon className="h-5 w-5 text-[#3b82f6] mb-1" />
                          <span className="text-xs text-muted-foreground">{spec.label}</span>
                          <span className="text-xs font-semibold text-foreground">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Link href={`/rendez-vous?vehicleId=${params.id}`} className="block">
                      <Button className="w-full bg-[#1e3a5f] hover:bg-[#1e40af] text-white h-11">
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Acheter ce vehicule
                      </Button>
                    </Link>
                    <Link href={`/reservation?vehicleId=${params.id}`} className="block">
                      <Button className="w-full bg-[#dc2626] hover:bg-[#dc2626]/90 text-white h-11">
                        <Key className="mr-2 h-4 w-4" />
                        Louer ce vehicule
                      </Button>
                    </Link>
                    <Link href={`/rendez-vous?vehicleId=${params.id}`} className="block">
                      <Button variant="outline" className="w-full h-11 border-border text-foreground/80">
                        <CalendarDays className="mr-2 h-4 w-4" />
                        Prendre rendez-vous
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Rental Calculator */}
              <Card className="bg-card shadow-sm border-border/50">
                <CardContent className="p-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Calculateur de location</h4>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">Date de debut</Label>
                      <Input
                        type="date"
                        value={rentalStart}
                        onChange={(e) => setRentalStart(e.target.value)}
                        className="bg-muted/50 border-border"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Date de fin</Label>
                      <Input
                        type="date"
                        value={rentalEnd}
                        onChange={(e) => setRentalEnd(e.target.value)}
                        className="bg-muted/50 border-border"
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duree :</span>
                      <span className="font-semibold text-foreground">{rentalDays} jours</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Cout total :</span>
                      <span className="font-bold text-[#3b82f6]">{rentalTotal.toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>


        </div>
      </div>
      <Footer />
    </>
  )
}
