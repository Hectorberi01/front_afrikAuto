"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Save, Trash2, Upload, Calendar, DollarSign, Gauge, Fuel, SettingsIcon, ImageIcon } from "lucide-react"
import Link from "next/link"
import { getVehicleById, updateVehicle, deleteVehicle } from "@/lib/api"

export default function VehicleDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const vehicleId = params.id as string

  const [vehicle, setVehicle] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    loadVehicle()
  }, [vehicleId])

  const loadVehicle = async () => {
    try {
      setIsLoading(true)
      const data = await getVehicleById(vehicleId)
      setVehicle(data)
    } catch (error) {
      console.error("Erreur lors du chargement du véhicule:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setIsSaving(true)
      await updateVehicle(vehicleId, {
        brand: vehicle.brand,
        model: vehicle.model,
        year: vehicle.year,
        category: vehicle.category,
        price: vehicle.price,
        dailyRate: vehicle.dailyRate,
        status: vehicle.status,
        mileage: vehicle.mileage,
        fuel: vehicle.fuel,
        transmission: vehicle.transmission,
        color: vehicle.color,
        seats: vehicle.seats,
        description: vehicle.description,
        features: vehicle.features,
      })
      setIsEditing(false)
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error)
      alert("Erreur lors de la sauvegarde du véhicule")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce véhicule ?")) {
      try {
        await deleteVehicle(vehicleId)
        router.push("/admin/vehicles")
      } catch (error) {
        console.error("Erreur lors de la suppression:", error)
        alert("Erreur lors de la suppression du véhicule")
      }
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Disponible</Badge>
      case "rented":
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Loué</Badge>
      case "maintenance":
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">Maintenance</Badge>
      case "sold":
        return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Vendu</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  if (isLoading) {
    return (
      <AdminLayout title="Chargement...">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement du véhicule...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!vehicle) {
    return (
      <AdminLayout title="Véhicule introuvable">
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <p className="text-muted-foreground">Ce véhicule est introuvable.</p>
          <Link href="/admin/vehicles">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour aux véhicules
            </Button>
          </Link>
        </div>
      </AdminLayout>
    )
  }

  const images = vehicle.images || []
  const currentImage = images[selectedImageIndex]?.url || vehicle.primaryImage?.url

  return (
    <AdminLayout title={`${vehicle.brand} ${vehicle.model}`}>
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <Link href="/admin/vehicles">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour aux véhicules
            </Button>
          </Link>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={() => setIsEditing(false)} disabled={isSaving}>
                  Annuler
                </Button>
                <Button onClick={handleSave} className="gap-2" disabled={isSaving}>
                  <Save className="h-4 w-4" />
                  {isSaving ? "Enregistrement..." : "Enregistrer"}
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={handleDelete}
                  className="gap-2 text-red-600 hover:text-red-700 bg-transparent"
                >
                  <Trash2 className="h-4 w-4" />
                  Supprimer
                </Button>
                <Button onClick={() => setIsEditing(true)}>Modifier</Button>
              </>
            )}
          </div>
        </div>

        <Tabs defaultValue="details" className="space-y-6">
          <TabsList>
            <TabsTrigger value="details">Détails</TabsTrigger>
            <TabsTrigger value="pricing">Tarification</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Vehicle Images */}
              <Card>
                <CardHeader>
                  <CardTitle>Photos du Véhicule</CardTitle>
                  <CardDescription>Images et galerie</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
                    {currentImage ? (
                      <img
                        src={currentImage}
                        alt={`${vehicle.brand} ${vehicle.model}`}
                        className="w-full h-full object-cover"
                        crossOrigin="anonymous"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="h-16 w-16 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  {/* Image thumbnails */}
                  {images.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {images.map((img: any, index: number) => (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => setSelectedImageIndex(index)}
                          className={`aspect-video rounded-md overflow-hidden border-2 transition-colors ${
                            selectedImageIndex === index ? "border-primary" : "border-transparent"
                          }`}
                        >
                          <img
                            src={img.url}
                            alt={img.altText || `Image ${index + 1}`}
                            className="w-full h-full object-cover"
                            crossOrigin="anonymous"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                  {images.length <= 1 && (
                    <p className="text-sm text-muted-foreground text-center">
                      {images.length === 0 ? "Aucune image disponible" : "1 image disponible"}
                    </p>
                  )}
                  {isEditing && (
                    <Button variant="outline" className="w-full gap-2 bg-transparent">
                      <Upload className="h-4 w-4" />
                      {"Télécharger des photos"}
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Informations Générales</CardTitle>
                      <CardDescription>Détails du véhicule</CardDescription>
                    </div>
                    {getStatusBadge(vehicle.status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="brand">Marque</Label>
                      <Input
                        id="brand"
                        value={vehicle.brand || ""}
                        onChange={(e) => setVehicle({ ...vehicle, brand: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="model">Modèle</Label>
                      <Input
                        id="model"
                        value={vehicle.model || ""}
                        onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="year">Année</Label>
                        <Input
                          id="year"
                          value={vehicle.year || ""}
                          onChange={(e) => setVehicle({ ...vehicle, year: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="category">Catégorie</Label>
                        <Select
                          value={vehicle.category || ""}
                          onValueChange={(value) => setVehicle({ ...vehicle, category: value })}
                          disabled={!isEditing}
                        >
                          <SelectTrigger id="category">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Berline">Berline</SelectItem>
                            <SelectItem value="SUV">SUV</SelectItem>
                            <SelectItem value="4x4">4x4</SelectItem>
                            <SelectItem value="Citadine">Citadine</SelectItem>
                            <SelectItem value="Sportive">Sportive</SelectItem>
                            <SelectItem value="Utilitaire">Utilitaire</SelectItem>
                            <SelectItem value="Luxe">Luxe</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="color">Couleur</Label>
                      <Input
                        id="color"
                        value={vehicle.color || ""}
                        onChange={(e) => setVehicle({ ...vehicle, color: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="status">Statut</Label>
                      <Select
                        value={vehicle.status || ""}
                        onValueChange={(value) => setVehicle({ ...vehicle, status: value })}
                        disabled={!isEditing}
                      >
                        <SelectTrigger id="status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="available">Disponible</SelectItem>
                          <SelectItem value="rented">Loué</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                          <SelectItem value="sold">Vendu</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Technical Specifications */}
            <Card>
              <CardHeader>
                <CardTitle>Spécifications Techniques</CardTitle>
                <CardDescription>Caractéristiques du véhicule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="grid gap-2">
                    <Label htmlFor="mileage">Kilométrage</Label>
                    <div className="relative">
                      <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="mileage"
                        value={vehicle.mileage || ""}
                        onChange={(e) => setVehicle({ ...vehicle, mileage: e.target.value })}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="fuel">Carburant</Label>
                    <Select
                      value={vehicle.fuel || ""}
                      onValueChange={(value) => setVehicle({ ...vehicle, fuel: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger id="fuel">
                        <Fuel className="h-4 w-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Essence">Essence</SelectItem>
                        <SelectItem value="Diesel">Diesel</SelectItem>
                        <SelectItem value="Hybride">Hybride</SelectItem>
                        <SelectItem value="Électrique">Électrique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="transmission">Transmission</Label>
                    <Select
                      value={vehicle.transmission || ""}
                      onValueChange={(value) => setVehicle({ ...vehicle, transmission: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger id="transmission">
                        <SettingsIcon className="h-4 w-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Manuelle">Manuelle</SelectItem>
                        <SelectItem value="Automatique">Automatique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="seats">Nombre de places</Label>
                    <Input
                      id="seats"
                      value={vehicle.seats || ""}
                      onChange={(e) => setVehicle({ ...vehicle, seats: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description and Features */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                  <CardDescription>Informations détaillées</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={vehicle.description || ""}
                    onChange={(e) => setVehicle({ ...vehicle, description: e.target.value })}
                    disabled={!isEditing}
                    rows={6}
                    placeholder="Description du véhicule..."
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Équipements</CardTitle>
                  <CardDescription>Options et accessoires</CardDescription>
                </CardHeader>
                <CardContent>
                  {isEditing ? (
                    <Textarea
                      value={vehicle.features || ""}
                      onChange={(e) => setVehicle({ ...vehicle, features: e.target.value })}
                      rows={6}
                      placeholder="Liste des équipements séparés par des virgules..."
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {(vehicle.features || "").split(",").filter(Boolean).map((feature: string, index: number) => (
                        <Badge key={index} variant="outline" className="py-1">
                          {feature.trim()}
                        </Badge>
                      ))}
                      {!vehicle.features && <p className="text-sm text-muted-foreground">Aucun équipement renseigné</p>}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Prix de Vente
                  </CardTitle>
                  <CardDescription>Tarification pour la vente</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="price">{"Prix (€)"}</Label>
                    <Input
                      id="price"
                      value={vehicle.price || ""}
                      onChange={(e) => setVehicle({ ...vehicle, price: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Prix affiché</p>
                    <p className="text-2xl font-bold">{vehicle.price} €</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Tarif de Location
                  </CardTitle>
                  <CardDescription>Tarification journalière</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="dailyRate">{"Tarif par jour (€)"}</Label>
                    <Input
                      id="dailyRate"
                      value={vehicle.dailyRate || ""}
                      onChange={(e) => setVehicle({ ...vehicle, dailyRate: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="p-4 bg-muted rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">1 jour</span>
                      <span className="font-medium">{vehicle.dailyRate} €</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">1 semaine</span>
                      <span className="font-medium">{Number(vehicle.dailyRate) * 7} €</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">1 mois</span>
                      <span className="font-medium">{Number(vehicle.dailyRate) * 30} €</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>


        </Tabs>
      </div>
    </AdminLayout>
  )
}
