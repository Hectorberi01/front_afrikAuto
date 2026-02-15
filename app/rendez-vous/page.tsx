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
import { Calendar, Clock, User, Mail, Phone, Car, CheckCircle2, Fuel, Gauge, Loader2 } from "lucide-react"
import { appointmentsAPI, getVehicleById, getVehicleImage, parsePrice, clientAccountAPI } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Image from "next/image"

export default function RendezVousPage() {
  const searchParams = useSearchParams()
  const vehicleId = searchParams.get("vehicleId")

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [vehicle, setVehicle] = useState<any>(null)
  const [loadingVehicle, setLoadingVehicle] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    date: "",
    time: "",
    message: "",
  })

  useEffect(() => {
    if (vehicleId) {
      loadVehicle(vehicleId)
    }
    if (isAuthenticated()) {
      prefillFromProfile()
    }
  }, [vehicleId])

  const prefillFromProfile = async () => {
    try {
      const profile = await clientAccountAPI.getProfile()
      setFormData((prev) => ({
        ...prev,
        name: profile.name || prev.name,
        email: profile.email || prev.email,
        phone: profile.phone || prev.phone,
      }))
    } catch (err) {
      console.error("Erreur chargement profil:", err)
    }
  }

  const loadVehicle = async (id: string) => {
    setLoadingVehicle(true)
    try {
      const data = await getVehicleById(id)
      setVehicle(data)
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
      await appointmentsAPI.create({
        date: formData.date,
        time: formData.time,
        client: formData.name,
        email: formData.email,
        phone: formData.phone,
        type: formData.type,
        vehicle: vehicle ? `${vehicle.brand} ${vehicle.model} ${vehicle.year || ""}`.trim() : "",
        vehicleId: vehicle?.id || null,
        status: "confirmed",
        notes: formData.message,
      })

      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          type: "",
          date: "",
          time: "",
          message: "",
        })
      }, 5000)
    } catch (err) {
      setError("Une erreur s'est produite. Veuillez réessayer.")
      console.error("Error creating appointment:", err)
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
        <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Prenez Rendez-vous
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Planifiez une visite, un essai routier ou une consultation avec nos experts automobiles
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
              {/* Left Column - Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-4 text-3xl font-bold text-foreground">Pourquoi prendre rendez-vous ?</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Chez Afrikauto, nous valorisons votre temps. Prenez rendez-vous pour bénéficier d'un service
                    personnalisé et éviter l'attente.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Car className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold text-foreground">Essai routier</h3>
                      <p className="text-sm text-muted-foreground">
                        Testez le véhicule de votre choix dans des conditions réelles
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <User className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold text-foreground">Consultation personnalisée</h3>
                      <p className="text-sm text-muted-foreground">
                        Discutez avec nos experts pour trouver le véhicule idéal
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                      <Calendar className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold text-foreground">Visite du showroom</h3>
                      <p className="text-sm text-muted-foreground">Découvrez notre collection complète de véhicules</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-6">
                  <h3 className="mb-4 font-semibold text-card-foreground">Horaires d'ouverture</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Lundi - Vendredi</span>
                      <span className="font-medium text-foreground">8h00 - 18h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Samedi</span>
                      <span className="font-medium text-foreground">9h00 - 17h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dimanche</span>
                      <span className="font-medium text-foreground">10h00 - 15h00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Form */}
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
                        <p className="text-xs font-medium text-primary mb-3 uppercase tracking-wider">Vehicule concerne</p>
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
                            <p className="mt-2 text-sm font-bold text-primary">
                              {parsePrice(vehicle.price).toLocaleString("fr-FR")} FCFA
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}

                {isSubmitted ? (
                  <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle2 className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="mb-3 text-2xl font-bold text-card-foreground">Rendez-vous confirmé !</h3>
                    <p className="text-muted-foreground">
                      Nous avons bien reçu votre demande. Un membre de notre équipe vous contactera sous peu pour
                      confirmer les détails.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h3 className="mb-6 text-2xl font-bold text-card-foreground">Formulaire de rendez-vous</h3>
                    </div>

                    {error && <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">{error}</div>}

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="nom">Nom complet *</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="nom"
                            placeholder="Votre nom"
                            className="pl-10"
                            required
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="votre@email.com"
                            className="pl-10"
                            required
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telephone">Téléphone *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="telephone"
                          type="tel"
                          placeholder="+225 XX XX XX XX XX"
                          className="pl-10"
                          required
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="type">Type de rendez-vous *</Label>
                      <Select
                        required
                        value={formData.type}
                        onValueChange={(value) => handleInputChange("type", value)}
                      >
                        <SelectTrigger id="type">
                          <SelectValue placeholder="Sélectionnez un type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="essai">Essai routier</SelectItem>
                          <SelectItem value="consultation">Consultation</SelectItem>
                          <SelectItem value="visite">Visite du showroom</SelectItem>
                          <SelectItem value="service">Service après-vente</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="date">Date souhaitée *</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="date"
                            type="date"
                            className="pl-10"
                            required
                            value={formData.date}
                            onChange={(e) => handleInputChange("date", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="heure">Heure souhaitée *</Label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="heure"
                            type="time"
                            className="pl-10"
                            required
                            value={formData.time}
                            onChange={(e) => handleInputChange("time", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message (optionnel)</Label>
                      <Textarea
                        id="message"
                        placeholder="Précisez le modèle qui vous intéresse ou toute autre information..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Envoi en cours..." : "Confirmer le rendez-vous"}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
