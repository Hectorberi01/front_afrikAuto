"use client"

import { useState, useEffect, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Search, LayoutGrid, List, ChevronLeft, ChevronRight, Fuel, Users, Gauge, Car } from "lucide-react"
import { getVehicles, parsePrice, getVehicleImage } from "@/lib/api"
import Link from "next/link"

const ITEMS_PER_PAGE = 6

export default function CataloguePage() {
  const [vehicles, setVehicles] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState("price-asc")
  const [listingType, setListingType] = useState<"sale" | "rent">("sale")

  // Filter states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([10000, 100000])
  const [yearRange, setYearRange] = useState<[number, number]>([2015, 2024])
  const [selectedFuels, setSelectedFuels] = useState<string[]>([])
  const [selectedTransmission, setSelectedTransmission] = useState<string>("")

  useEffect(() => {
    loadVehicles()
  }, [])

  const loadVehicles = async () => {
    try {
      setIsLoading(true)
      const data = await getVehicles()
      setVehicles(data)
    } catch (error) {
      console.error("Error loading vehicles:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Extract unique values
  const brands = useMemo(() => [...new Set(vehicles.map((v) => v.brand).filter(Boolean))], [vehicles])
  const fuels = useMemo(() => [...new Set(vehicles.map((v) => v.fuel).filter(Boolean))], [vehicles])

  // Filter and sort
  const filteredVehicles = useMemo(() => {
    let filtered = [...vehicles]

    if (searchTerm) {
      filtered = filtered.filter(
        (v) =>
          v.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          v.model?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((v) => selectedBrands.includes(v.brand))
    }
    if (selectedFuels.length > 0) {
      filtered = filtered.filter((v) => selectedFuels.includes(v.fuel))
    }
    if (selectedTransmission) {
      filtered = filtered.filter((v) => v.transmission?.toLowerCase() === selectedTransmission.toLowerCase())
    }

    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price))
        break
      case "price-desc":
        filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price))
        break
      case "year-desc":
        filtered.sort((a, b) => (b.year || 0) - (a.year || 0))
        break
    }

    return filtered
  }, [vehicles, searchTerm, selectedBrands, selectedFuels, selectedTransmission, sortBy])

  const totalPages = Math.ceil(filteredVehicles.length / ITEMS_PER_PAGE)
  const paginatedVehicles = filteredVehicles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    )
    setCurrentPage(1)
  }

  const toggleFuel = (fuel: string) => {
    setSelectedFuels((prev) =>
      prev.includes(fuel) ? prev.filter((f) => f !== fuel) : [...prev, fuel]
    )
    setCurrentPage(1)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-[#22c55e] text-white border-0 text-xs">Disponible</Badge>
      case "rented":
        return <Badge className="bg-[#3b82f6] text-white border-0 text-xs">En location</Badge>
      case "sold":
        return <Badge className="bg-[#dc2626] text-white border-0 text-xs">Vendu</Badge>
      default:
        return <Badge className="bg-[#22c55e] text-white border-0 text-xs">Disponible</Badge>
    }
  }

  const resetFilters = () => {
    setSelectedBrands([])
    setSelectedFuels([])
    setSelectedTransmission("")
    setSearchTerm("")
    setSortBy("price-asc")
    setCurrentPage(1)
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/50">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-foreground mb-4">Filtres</h2>

                  {/* For Sale / For Rent Toggle */}
                  <div className="flex rounded-lg overflow-hidden border border-border mb-6">
                    <button
                      onClick={() => setListingType("sale")}
                      className={`flex-1 py-2 text-sm font-medium transition-colors ${
                        listingType === "sale"
                          ? "bg-[#1e3a5f] text-white"
                          : "bg-card text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      A vendre
                    </button>
                    <button
                      onClick={() => setListingType("rent")}
                      className={`flex-1 py-2 text-sm font-medium transition-colors ${
                        listingType === "rent"
                          ? "bg-[#1e3a5f] text-white"
                          : "bg-card text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      A louer
                    </button>
                  </div>
                </div>

                {/* Brand Filter */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Marque</h3>
                  <div className="space-y-2">
                    {brands.slice(0, 5).map((brand) => {
                      const count = vehicles.filter((v) => v.brand === brand).length
                      return (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer">
                          <Checkbox
                            checked={selectedBrands.includes(brand)}
                            onCheckedChange={() => toggleBrand(brand)}
                          />
                          <span className="text-sm text-foreground/80">
                            {brand} ({count})
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </div>

                <Separator />

                {/* Price Range */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Fourchette de prix</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{priceRange[0].toLocaleString()} FCFA</span>
                    <div className="flex-1 h-1 bg-border rounded-full" />
                    <span className="text-xs text-muted-foreground">{priceRange[1].toLocaleString()} FCFA</span>
                  </div>
                </div>

                <Separator />

                {/* Year */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Annee</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      value={yearRange[0]}
                      onChange={(e) => setYearRange([parseInt(e.target.value) || 2015, yearRange[1]])}
                      className="text-sm bg-card"
                    />
                    <Input
                      type="number"
                      value={yearRange[1]}
                      onChange={(e) => setYearRange([yearRange[0], parseInt(e.target.value) || 2024])}
                      className="text-sm bg-card"
                    />
                  </div>
                </div>

                <Separator />

                {/* Fuel Type */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Carburant</h3>
                  <div className="space-y-2">
                    {["Essence", "Diesel", "Electrique", "Hybride"].map((fuel) => (
                      <label key={fuel} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={selectedFuels.includes(fuel)}
                          onCheckedChange={() => toggleFuel(fuel)}
                        />
                        <span className="text-sm text-foreground/80">{fuel}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Transmission */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Transmission</h3>
                  <div className="space-y-2">
                    {["Automatique", "Manuelle"].map((trans) => (
                      <label key={trans} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="transmission"
                          checked={selectedTransmission === trans}
                          onChange={() => {
                            setSelectedTransmission(selectedTransmission === trans ? "" : trans)
                            setCurrentPage(1)
                          }}
                          className="text-[#1e3a5f]"
                        />
                        <span className="text-sm text-foreground/80">{trans}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={resetFilters}
                  className="w-full bg-[#1e3a5f] hover:bg-[#1e40af] text-white"
                >
                  Appliquer les filtres
                </Button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Page Header */}
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-foreground">Vehicules disponibles</h1>
                <p className="text-muted-foreground mt-1">Trouvez votre vehicule ideal dans notre large catalogue</p>
              </div>

              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  Affichage de <span className="font-semibold text-foreground">{filteredVehicles.length}</span> resultats
                </p>
                <div className="flex items-center gap-3">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px] bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price-asc">Prix : croissant</SelectItem>
                      <SelectItem value="price-desc">Prix : decroissant</SelectItem>
                      <SelectItem value="year-desc">Plus recents</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex rounded-lg border border-border overflow-hidden">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 ${viewMode === "grid" ? "bg-[#1e3a5f] text-white" : "bg-card text-muted-foreground"}`}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 ${viewMode === "list" ? "bg-[#1e3a5f] text-white" : "bg-card text-muted-foreground"}`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Loading State */}
              {isLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-2 border-[#1e3a5f] border-t-transparent mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">Chargement des vehicules...</p>
                  </div>
                </div>
              ) : paginatedVehicles.length === 0 ? (
                <div className="text-center py-16">
                  <Car className="h-12 w-12 text-[#d1d5db] mx-auto mb-3" />
                  <p className="text-lg text-muted-foreground mb-4">Aucun vehicule ne correspond a vos criteres</p>
                  <Button onClick={resetFilters} variant="outline">Reinitialiser les filtres</Button>
                </div>
              ) : viewMode === "grid" ? (
                /* Grid View */
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {paginatedVehicles.map((car) => (
                    <Card key={car.id} className="overflow-hidden bg-card border-border/50 hover:shadow-lg transition-shadow">
                      <Link href={`/vehicules/${car.id}`}>
                        <div className="relative">
                          <img
                            src={getVehicleImage(car)}
                            alt={`${car.brand} ${car.model}`}
                            className="h-48 w-full object-cover"
                          />
                          <div className="absolute top-3 left-3">
                            {getStatusBadge(car.status)}
                          </div>
                        </div>
                      </Link>
                      <CardContent className="p-5">
                        <Link href={`/vehicules/${car.id}`}>
                          <h3 className="font-bold text-foreground text-lg hover:text-[#1e40af] transition-colors">
                            {car.brand} {car.model}
                          </h3>
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1">
                          {car.year} - {car.mileage?.toLocaleString() || "N/A"} km
                        </p>

                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Prix de vente :</span>
                            <span className="text-lg font-bold text-foreground">
                              {parsePrice(car.price).toLocaleString()} FCFA
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Location/jour :</span>
                            <span className="text-sm font-semibold text-[#3b82f6]">
                              {parsePrice(car.dailyRate).toLocaleString()} FCFA
                            </span>
                          </div>
                        </div>

                        <Link href={`/vehicules/${car.id}`} className="block mt-4">
                          <Button
                            className={`w-full ${
                              car.status === "sold"
                                ? "bg-[#9ca3af] text-white cursor-not-allowed"
                                : "bg-[#1e3a5f] hover:bg-[#1e40af] text-white"
                            }`}
                            disabled={car.status === "sold"}
                          >
                            {car.status === "sold" ? "Vendu" : "Voir les details"}
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                /* Vue Liste */
                <div className="space-y-4">
                  {paginatedVehicles.map((car) => (
                    <Card key={car.id} className="overflow-hidden bg-card border-border/50 hover:shadow-lg transition-shadow">
                      <div className="flex">
                        <Link href={`/vehicules/${car.id}`} className="shrink-0">
                          <div className="relative w-64 h-48">
                            <img
                              src={getVehicleImage(car)}
                              alt={`${car.brand} ${car.model}`}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute top-3 left-3">
                              {getStatusBadge(car.status)}
                            </div>
                          </div>
                        </Link>
                        <CardContent className="flex-1 p-5 flex flex-col justify-between">
                          <div>
                            <Link href={`/vehicules/${car.id}`}>
                              <h3 className="font-bold text-foreground text-lg hover:text-[#1e40af]">
                                {car.brand} {car.model}
                              </h3>
                            </Link>
                            <p className="text-xs text-muted-foreground mt-1">
                              {car.year} - {car.mileage?.toLocaleString() || "N/A"} km
                            </p>
                            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Fuel className="h-3 w-3" /> {car.fuel}</span>
                              <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {car.seats} places</span>
                              <span className="flex items-center gap-1"><Gauge className="h-3 w-3" /> {car.transmission}</span>
                            </div>
                          </div>
                          <div className="flex items-end justify-between mt-4">
                            <div>
                              <p className="text-xs text-muted-foreground">Prix de vente</p>
                              <p className="text-xl font-bold text-foreground">{parsePrice(car.price).toLocaleString()} FCFA</p>
                            </div>
                            <Link href={`/vehicules/${car.id}`}>
                              <Button className="bg-[#1e3a5f] hover:bg-[#1e40af] text-white" disabled={car.status === "sold"}>
                                {car.status === "sold" ? "Vendu" : "Voir les details"}
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="h-9 w-9"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let page: number
                    if (totalPages <= 5) {
                      page = i + 1
                    } else if (currentPage <= 3) {
                      page = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      page = totalPages - 4 + i
                    } else {
                      page = currentPage - 2 + i
                    }
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="icon"
                        onClick={() => setCurrentPage(page)}
                        className={`h-9 w-9 ${currentPage === page ? "bg-[#1e3a5f] text-white" : ""}`}
                      >
                        {page}
                      </Button>
                    )
                  })}
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="text-muted-foreground">...</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setCurrentPage(totalPages)}
                        className="h-9 w-9"
                      >
                        {totalPages}
                      </Button>
                    </>
                  )}
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="h-9 w-9"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
