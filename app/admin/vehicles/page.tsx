"use client"

import type React from "react"
import { useState, useEffect } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Plus, Eye, Edit, Trash2, X, Upload, ImageIcon, SquarePen, CloudUpload } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getVehicles, createVehicle, getDashboardVehicles, type DashboardVehicles } from "@/lib/api"

export default function VehiclesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedImages, setSelectedImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [vehicles, setVehicles] = useState<any[]>([])
  const [vehicleStats, setVehicleStats] = useState<DashboardVehicles | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const [isDragging, setIsDragging] = useState(false)
  const [newVehicle, setNewVehicle] = useState({
    brand: "",
    model: "",
    year: "",
    category: "",
    price: "",
    dailyRate: "",
    mileage: "",
    fuel: "",
    transmission: "",
    color: "",
    seats: "",
    status: "",
    description: "",
    features: "",
    availableForSale: false,
    availableForRent: false,
  })

  useEffect(() => {
    loadVehicles()
  }, [])

  const loadVehicles = async () => {
    try {
      setIsLoading(true)
      const [vehiclesData, statsData] = await Promise.all([
        getVehicles(),
        getDashboardVehicles()
      ])
      setVehicles(vehiclesData)
      setVehicleStats(statsData)
    } catch (error) {
      console.error("Erreur lors du chargement des véhicules:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const formData = new FormData()

      Object.entries(newVehicle).forEach(([key, value]) => {
        formData.append(key, value)
      })

      selectedImages.forEach((image) => {
        formData.append("images", image)
      })

      await createVehicle(formData)

      await loadVehicles()

      setIsAddDialogOpen(false)
      setSelectedImages([])
      setImagePreviews([])
      setNewVehicle({
        brand: "",
        model: "",
        year: "",
        category: "",
        price: "",
        dailyRate: "",
        mileage: "",
        fuel: "",
        transmission: "",
        color: "",
        seats: "",
        status: "",
        description: "",
        features: "",
        availableForSale: false,
        availableForRent: false,
      })
    } catch (error) {
      console.error("Erreur lors de l'ajout du véhicule:", error)
      alert("Erreur lors de l'ajout du véhicule")
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const fileArray = Array.from(files)
      setSelectedImages((prev) => [...prev, ...fileArray])

      fileArray.forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          setImagePreviews((prev) => [...prev, reader.result as string])
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleRemoveImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index))
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files) {
      const fileArray = Array.from(files).filter(f => f.type.startsWith("image/"))
      setSelectedImages((prev) => [...prev, ...fileArray])
      fileArray.forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          setImagePreviews((prev) => [...prev, reader.result as string])
        }
        reader.readAsDataURL(file)
      })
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

  const clearFilters = () => {
    setSearchTerm("")
    setStatusFilter("all")
    setCategoryFilter("all")
  }

  const hasActiveFilters = searchTerm !== "" || statusFilter !== "all" || categoryFilter !== "all"

  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch =
      (vehicle.brand || "").toLowerCase().includes(searchLower) ||
      (vehicle.model || "").toLowerCase().includes(searchLower) ||
      String(vehicle.id).toLowerCase().includes(searchLower)
    const matchesStatus = statusFilter === "all" || vehicle.status === statusFilter
    const matchesCategory = categoryFilter === "all" || (vehicle.category || "").toLowerCase() === categoryFilter.toLowerCase()
    return matchesSearch && matchesStatus && matchesCategory
  })

  if (isLoading) {
    return (
      <AdminLayout title="Gestion des Véhicules">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des véhicules...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      title="Gestion des Vehicules"
      actions={
        <Button className="gap-2" onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Ajouter un Vehicule
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher vehicules..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Tous les statuts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="available">Disponible</SelectItem>
              <SelectItem value="rented">Loue</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="sold">Vendu</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Tous les types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="Berline">Berline</SelectItem>
              <SelectItem value="SUV">SUV</SelectItem>
              <SelectItem value="4x4">4x4</SelectItem>
              <SelectItem value="Citadine">Citadine</SelectItem>
              <SelectItem value="Sportive">Sportive</SelectItem>
              <SelectItem value="Utilitaire">Utilitaire</SelectItem>
            </SelectContent>
          </Select>
          {hasActiveFilters && (
            <Button variant="outline" onClick={clearFilters} className="gap-2">
              <Filter className="h-4 w-4" />
              Effacer les filtres
            </Button>
          )}
        </div>

        {/* Vehicles Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Vehicule</TableHead>
                  <TableHead>Marque & Modele</TableHead>
                  <TableHead>Annee</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Location/Jour</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVehicles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      Aucun vehicule trouve.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredVehicles.map((vehicle) => (
                    <TableRow key={vehicle.id} className="group">
                      <TableCell className="pl-6">
                        <div className="h-12 w-20 rounded-lg overflow-hidden bg-muted">
                          {vehicle.primaryImage?.url ? (
                            <img
                              src={vehicle.primaryImage.url}
                              alt={`${vehicle.brand} ${vehicle.model}`}
                              className="h-full w-full object-cover"
                              crossOrigin="anonymous"
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center">
                              <ImageIcon className="h-5 w-5 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-semibold">
                            {vehicle.brand} {vehicle.model}
                          </p>
                          <p className="text-sm text-muted-foreground">{vehicle.category || "Non classifie"}</p>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{vehicle.year}</TableCell>
                      <TableCell className="font-semibold">{Number(vehicle.price || 0).toLocaleString()} €</TableCell>
                      <TableCell className="font-medium">{vehicle.dailyRate} €</TableCell>
                      <TableCell>{getStatusBadge(vehicle.status)}</TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-1">
                          <Link href={`/admin/vehicles/${vehicle.id}`}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-500/10">
                              <SquarePen className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
          <DialogHeader className="px-6 pt-6 pb-0">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-lg">Add New Vehicle</DialogTitle>
                <DialogDescription>Fill in the vehicle details below</DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <form onSubmit={handleAddVehicle}>
            <div className="px-6 py-4 space-y-5">
              {/* Brand & Model */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Brand <span className="text-red-500">*</span></Label>
                  <Input
                    value={newVehicle.brand}
                    onChange={(e) => setNewVehicle({ ...newVehicle, brand: e.target.value })}
                    placeholder="e.g., BMW, Mercedes, Tesla"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Model <span className="text-red-500">*</span></Label>
                  <Input
                    value={newVehicle.model}
                    onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                    placeholder="e.g., X5, C300, Model S"
                    required
                  />
                </div>
              </div>

              {/* Year & Mileage */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Year <span className="text-red-500">*</span></Label>
                  <Input
                    type="number"
                    value={newVehicle.year}
                    onChange={(e) => setNewVehicle({ ...newVehicle, year: e.target.value })}
                    placeholder="2024"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Mileage</Label>
                  <Input
                    value={newVehicle.mileage}
                    onChange={(e) => setNewVehicle({ ...newVehicle, mileage: e.target.value })}
                    placeholder="15000"
                  />
                </div>
              </div>

              {/* Fuel Type & Transmission */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Fuel Type <span className="text-red-500">*</span></Label>
                  <Select
                    value={newVehicle.fuel}
                    onValueChange={(value) => setNewVehicle({ ...newVehicle, fuel: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select fuel type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Essence">Gasoline</SelectItem>
                      <SelectItem value="Diesel">Diesel</SelectItem>
                      <SelectItem value="Hybride">Hybrid</SelectItem>
                      <SelectItem value="Électrique">Electric</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Transmission <span className="text-red-500">*</span></Label>
                  <Select
                    value={newVehicle.transmission}
                    onValueChange={(value) => setNewVehicle({ ...newVehicle, transmission: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select transmission" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Automatique">Automatic</SelectItem>
                      <SelectItem value="Manuelle">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Sale Price & Rental Price */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Sale Price</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input
                      value={newVehicle.price}
                      onChange={(e) => setNewVehicle({ ...newVehicle, price: e.target.value })}
                      placeholder="45000"
                      className="pl-7"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Rental Price Per Day</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                    <Input
                      value={newVehicle.dailyRate}
                      onChange={(e) => setNewVehicle({ ...newVehicle, dailyRate: e.target.value })}
                      placeholder="150"
                      className="pl-7"
                    />
                  </div>
                </div>
              </div>

              {/* Availability Toggles */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="text-sm font-medium">Available for Sale</p>
                    <p className="text-xs text-muted-foreground">Enable sale option</p>
                  </div>
                  <Switch
                    checked={newVehicle.availableForSale}
                    onCheckedChange={(checked) => setNewVehicle({ ...newVehicle, availableForSale: checked })}
                  />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="text-sm font-medium">Available for Rent</p>
                    <p className="text-xs text-muted-foreground">Enable rental option</p>
                  </div>
                  <Switch
                    checked={newVehicle.availableForRent}
                    onCheckedChange={(checked) => setNewVehicle({ ...newVehicle, availableForRent: checked })}
                  />
                </div>
              </div>

              {/* Vehicle Status */}
              <div className="space-y-2">
                <Label>Vehicle Status <span className="text-red-500">*</span></Label>
                <Select
                  value={newVehicle.status}
                  onValueChange={(value) => setNewVehicle({ ...newVehicle, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="rented">Rented</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={newVehicle.description}
                  onChange={(e) => setNewVehicle({ ...newVehicle, description: e.target.value })}
                  placeholder="Enter detailed vehicle description, features, condition, etc."
                  rows={3}
                />
              </div>

              {/* Vehicle Images */}
              <div className="space-y-3">
                <Label>Vehicle Images <span className="text-red-500">*</span></Label>
                <Input
                  id="vehicle-images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-muted-foreground/50"
                  }`}
                  onClick={() => document.getElementById("vehicle-images")?.click()}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                >
                  <CloudUpload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm font-medium">Drag & drop images here</p>
                  <p className="text-xs text-muted-foreground mt-1">or click to browse from your computer</p>
                  <Button type="button" variant="secondary" size="sm" className="mt-3">
                    Browse Files
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">Supported: JPG, PNG, WEBP (Max 5MB each)</p>
                </div>

                {/* Image Preview */}
                {imagePreviews.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm">Image Preview</Label>
                    <div className="flex gap-3 flex-wrap">
                      {imagePreviews.map((preview, index) => (
                        <div key={index} className="relative group">
                          <div className={`h-20 w-28 rounded-lg overflow-hidden border-2 ${index === 0 ? "border-primary" : "border-transparent"}`}>
                            <img
                              src={preview}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 h-5 w-5 p-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleRemoveImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                          {index === 0 && (
                            <Badge className="absolute bottom-1 left-1 text-[10px] px-1.5 py-0 bg-primary">Main</Badge>
                          )}
                        </div>
                      ))}
                      <div
                        className="h-20 w-28 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center cursor-pointer hover:border-muted-foreground/50 transition-colors"
                        onClick={() => document.getElementById("vehicle-images")?.click()}
                      >
                        <Plus className="h-6 w-6 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create Vehicle</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
