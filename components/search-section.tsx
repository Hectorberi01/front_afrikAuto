"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, SlidersHorizontal } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function SearchSection() {
  const [showAdvanced, setShowAdvanced] = useState(false)

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold mb-2">Trouvez Votre Véhicule Idéal</h2>
            <p className="text-muted-foreground">
              Recherchez parmi notre large sélection de véhicules disponibles à l'achat ou à la location
            </p>
          </div>

          <Card>
            <CardContent className="p-6">
              {/* Recherche de base */}
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="search-type">Type de transaction</Label>
                  <Select defaultValue="all">
                    <SelectTrigger id="search-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="sale">Achat</SelectItem>
                      <SelectItem value="rent">Location</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="search-brand">Marque</Label>
                  <Select>
                    <SelectTrigger id="search-brand">
                      <SelectValue placeholder="Toutes les marques" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toyota">Toyota</SelectItem>
                      <SelectItem value="honda">Honda</SelectItem>
                      <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                      <SelectItem value="bmw">BMW</SelectItem>
                      <SelectItem value="audi">Audi</SelectItem>
                      <SelectItem value="nissan">Nissan</SelectItem>
                      <SelectItem value="ford">Ford</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="search-category">Catégorie</Label>
                  <Select>
                    <SelectTrigger id="search-category">
                      <SelectValue placeholder="Toutes catégories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedan">Berline</SelectItem>
                      <SelectItem value="suv">SUV</SelectItem>
                      <SelectItem value="pickup">Pick-up</SelectItem>
                      <SelectItem value="coupe">Coupé</SelectItem>
                      <SelectItem value="van">Minibus</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="search-location">Localisation</Label>
                  <Select>
                    <SelectTrigger id="search-location">
                      <SelectValue placeholder="Toutes les villes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kinshasa">Kinshasa</SelectItem>
                      <SelectItem value="lubumbashi">Lubumbashi</SelectItem>
                      <SelectItem value="goma">Goma</SelectItem>
                      <SelectItem value="bukavu">Bukavu</SelectItem>
                      <SelectItem value="kisangani">Kisangani</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Bouton pour afficher les filtres avancés */}
              <div className="mt-4 flex items-center justify-between">
                <Button variant="ghost" size="sm" onClick={() => setShowAdvanced(!showAdvanced)} className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  {showAdvanced ? "Masquer" : "Afficher"} les filtres avancés
                </Button>
              </div>

              {/* Filtres avancés */}
              {showAdvanced && (
                <div className="mt-6 grid gap-4 md:grid-cols-3 border-t pt-6">
                  <div className="space-y-2">
                    <Label htmlFor="search-year-min">Année minimum</Label>
                    <Input id="search-year-min" type="number" placeholder="2015" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="search-year-max">Année maximum</Label>
                    <Input id="search-year-max" type="number" placeholder="2024" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="search-transmission">Transmission</Label>
                    <Select>
                      <SelectTrigger id="search-transmission">
                        <SelectValue placeholder="Toutes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="automatic">Automatique</SelectItem>
                        <SelectItem value="manual">Manuelle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="search-fuel">Carburant</Label>
                    <Select>
                      <SelectTrigger id="search-fuel">
                        <SelectValue placeholder="Tous" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="essence">Essence</SelectItem>
                        <SelectItem value="diesel">Diesel</SelectItem>
                        <SelectItem value="hybrid">Hybride</SelectItem>
                        <SelectItem value="electric">Électrique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="search-price-min">Prix minimum (USD)</Label>
                    <Input id="search-price-min" type="number" placeholder="5000" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="search-price-max">Prix maximum (USD)</Label>
                    <Input id="search-price-max" type="number" placeholder="50000" />
                  </div>
                </div>
              )}

              {/* Bouton de recherche */}
              <div className="mt-6">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                  <Search className="mr-2 h-5 w-5" />
                  Rechercher des Véhicules
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
