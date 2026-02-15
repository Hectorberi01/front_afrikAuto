"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, User, Mail, Phone, CreditCard, CheckCircle2, Shield, Clock, Fuel, Gauge, Loader2 } from "lucide-react"
import { reservationsAPI, clientAccountAPI, getVehicleById, getVehicleImage, parsePrice } from "@/lib/api"
import Image from "next/image"

export default function ReservationPage() {
  const searchParams = useSearchParams()
  const vehicleId = searchParams.get("vehicleId")

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [vehicle, setVehicle] = useState<any>(null)
  const [loadingVehicle, setLoadingVehicle] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    category: "",
    model: "",
    startDate: "",
    endDate: "",
    location: "",
    options: "",
  })

  useEffect(() => {
    if (vehicleId) {
      loadVehicle(vehicleId)
    }

    const token = localStorage.getItem("afrikauto_auth_token")
    if (!token) return

    clientAccountAPI.getProfile().then((profile) => {
      const fullName = profile.name || ""
      const parts = fullName.trim().split(/\s+/)
      const firstName = parts[0] || ""
      const lastName = parts.slice(1).join(" ") || ""

      setFormData((prev) => ({
        ...prev,
        firstName: prev.firstName || firstName,
        lastName: prev.lastName || lastName,
        email: prev.email || profile.email || "",
        phone: prev.phone || profile.phone || "",
      }))
    }).catch(() => {
      // Not authenticated or error fetching profile
    })
  }, [vehicleId])

  const loadVehicle = async (id: string) => {
    setLoadingVehicle(true)
    try {
      const data = await getVehicleById(id)
      setVehicle(data)
      setFormData((prev) => ({
        ...prev,
        model: prev.model || `${data.brand} ${data.model}`,
      }))
    } catch (err) {
      console.error("Erreur chargement vehicule:", err)
    } finally {
      setLoadingVehicle(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const reservationData = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        vehicle: formData.model || formData.category,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: "confirmed",
        amount: "0",
        deposit: "0",
      }

      console.log("[v0] Sending reservation data:", reservationData)

      const result = await reservationsAPI.create(reservationData)

      console.log("[v0] Reservation created successfully:", result)

      setIsSubmitted(true)
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          category: "",
          model: "",
          startDate: "",
          endDate: "",
          location: "",
          options: "",
        })
      }, 5000)
    } catch (err) {
      console.error("[v0] Error creating reservation:", err)
      setError("Une erreur s'est produite. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-accent/10 via-primary/5 to-background py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Réservez Votre Véhicule
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Location simple et rapide. Choisissez votre véhicule et partez à l'aventure
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
              {/* Left Column - Form */}
              <div className="rounded-xl border border-border bg-card p-8 shadow-lg">
                {/* Vehicle Card */}
                {vehicleId && (
                  <div className="mb-6">
                    {loadingVehicle ? (
                      <div className="flex items-center justify-center gap-3 rounded-lg border border-border bg-muted/30 p-6">
                        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Chargement du vehicule...</span>
                      </div>
                    ) : vehicle ? (
                      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                        <p className="text-xs font-medium text-primary mb-3 uppercase tracking-wider">Vehicule a louer</p>
                        <div className="flex gap-4">
                          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
                            <Image
                              src={getVehicleImage(vehicle)}
                              alt={`${vehicle.brand} ${vehicle.model}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-foreground truncate">
                              {vehicle.brand} {vehicle.model}
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-muted-foreground">
                              {vehicle.year && <span>{vehicle.year}</span>}
                              {vehicle.fuel && (
                                <span className="flex items-center gap-1">
                                  <Fuel className="h-3 w-3" />
                                  {vehicle.fuel}
                                </span>
                              )}
                              {vehicle.transmission && (
                                <span className="flex items-center gap-1">
                                  <Gauge className="h-3 w-3" />
                                  {vehicle.transmission}
                                </span>
                              )}
                            </div>
                            {vehicle.dailyRate && (
                              <p className="mt-2 text-sm font-bold text-primary">
                                {parsePrice(vehicle.dailyRate).toLocaleString("fr-FR")} FCFA/jour
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}

                {isSubmitted ? (
                  <div className="flex min-h-[600px] flex-col items-center justify-center text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
                      <CheckCircle2 className="h-10 w-10 text-accent" />
                    </div>
                    <h3 className="mb-3 text-2xl font-bold text-card-foreground">Réservation confirmée !</h3>
                    <p className="mb-6 text-muted-foreground">
                      Votre réservation a été enregistrée avec succès. Vous recevrez un email de confirmation avec tous
                      les détails.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>Nouvelle réservation</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h3 className="mb-2 text-2xl font-bold text-card-foreground">Détails de la réservation</h3>
                      <p className="text-sm text-muted-foreground">
                        Remplissez le formulaire pour réserver votre véhicule
                      </p>
                    </div>

                    {error && <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">{error}</div>}

                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-card-foreground">Informations personnelles</h4>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="prenom">Prénom *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="prenom"
                              placeholder="Prénom"
                              className="pl-10"
                              required
                              value={formData.firstName}
                              onChange={(e) => handleInputChange("firstName", e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="nom">Nom *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="nom"
                              placeholder="Nom"
                              className="pl-10"
                              required
                              value={formData.lastName}
                              onChange={(e) => handleInputChange("lastName", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email-res">Email *</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="email-res"
                              type="email"
                              placeholder="votre@email.com"
                              className="pl-10"
                              required
                              value={formData.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="telephone-res">Téléphone *</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="telephone-res"
                              type="tel"
                              placeholder="+225 XX XX XX XX XX"
                              className="pl-10"
                              required
                              value={formData.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Vehicle Selection */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-card-foreground">Choix du véhicule</h4>

                      <div className="space-y-2">
                        <Label htmlFor="categorie">Catégorie de véhicule *</Label>
                        <Select
                          required
                          value={formData.category}
                          onValueChange={(value) => handleInputChange("category", value)}
                        >
                          <SelectTrigger id="categorie">
                            <SelectValue placeholder="Sélectionnez une catégorie" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="economique">Économique</SelectItem>
                            <SelectItem value="berline">Berline</SelectItem>
                            <SelectItem value="suv">SUV</SelectItem>
                            <SelectItem value="luxe">Luxe</SelectItem>
                            <SelectItem value="utilitaire">Utilitaire</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="modele">Modèle préféré (optionnel)</Label>
                        <Input
                          id="modele"
                          placeholder="Ex: Toyota Corolla, Range Rover..."
                          value={formData.model}
                          onChange={(e) => handleInputChange("model", e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Rental Period */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-card-foreground">Période de location</h4>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="date-debut">Date de début *</Label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="date-debut"
                              type="date"
                              className="pl-10"
                              required
                              value={formData.startDate}
                              onChange={(e) => handleInputChange("startDate", e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="date-fin">Date de fin *</Label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="date-fin"
                              type="date"
                              className="pl-10"
                              required
                              value={formData.endDate}
                              onChange={(e) => handleInputChange("endDate", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="lieu">Lieu de prise en charge *</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Select
                            required
                            value={formData.location}
                            onValueChange={(value) => handleInputChange("location", value)}
                          >
                            <SelectTrigger id="lieu" className="pl-10">
                              <SelectValue placeholder="Sélectionnez un lieu" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="abidjan-plateau">Cotonou</SelectItem>
                              <SelectItem value="abidjan-cocody">Ab-Calavi</SelectItem>
                              <SelectItem value="abidjan-marcory">Ouidah</SelectItem>
                              <SelectItem value="aeroport">Parakou</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Options */}
                    <div className="space-y-2">
                      <Label htmlFor="options">Options supplémentaires</Label>
                      <Textarea
                        id="options"
                        placeholder="GPS, siège bébé, chauffeur, assurance tous risques..."
                        rows={3}
                        value={formData.options}
                        onChange={(e) => handleInputChange("options", e.target.value)}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      <CreditCard className="mr-2 h-5 w-5" />
                      {isLoading ? "Envoi en cours..." : "Confirmer la réservation"}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      Le paiement sera effectué lors de la prise en charge du véhicule
                    </p>
                  </form>
                )}
              </div>

              {/* Right Column - Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-4 text-3xl font-bold text-foreground">Location simple et sécurisée</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Profitez d'une expérience de location sans tracas avec Afrikauto. Des véhicules bien entretenus et
                    un service client exceptionnel.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <Shield className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold text-foreground">Assurance incluse</h3>
                      <p className="text-sm text-muted-foreground">
                        Tous nos véhicules sont assurés pour votre tranquillité d'esprit
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold text-foreground">Disponibilité 24/7</h3>
                      <p className="text-sm text-muted-foreground">
                        Service client disponible à tout moment pour vous assister
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                      <MapPin className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold text-foreground">Plusieurs points de retrait</h3>
                      <p className="text-sm text-muted-foreground">
                        Récupérez votre véhicule à l'endroit qui vous convient le mieux
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-6">
                  <h3 className="mb-4 font-semibold text-card-foreground">Tarifs de location</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div>
                        <p className="font-medium text-card-foreground">Économique</p>
                        <p className="text-sm text-muted-foreground">À partir de</p>
                      </div>
                      <p className="text-xl font-bold text-primary">25 000 FCFA/jour</p>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div>
                        <p className="font-medium text-card-foreground">Berline</p>
                        <p className="text-sm text-muted-foreground">À partir de</p>
                      </div>
                      <p className="text-xl font-bold text-primary">40 000 FCFA/jour</p>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div>
                        <p className="font-medium text-card-foreground">SUV</p>
                        <p className="text-sm text-muted-foreground">À partir de</p>
                      </div>
                      <p className="text-xl font-bold text-primary">60 000 FCFA/jour</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-card-foreground">Luxe</p>
                        <p className="text-sm text-muted-foreground">À partir de</p>
                      </div>
                      <p className="text-xl font-bold text-primary">100 000 FCFA/jour</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    * Tarifs dégressifs pour les locations longue durée
                  </p>
                </div>

                <div className="rounded-lg bg-accent/10 p-6">
                  <h3 className="mb-3 font-semibold text-foreground">Documents requis</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>Permis de conduire valide (minimum 2 ans)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>Pièce d'identité ou passeport</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>Justificatif de domicile récent</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>Caution (carte bancaire ou espèces)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
