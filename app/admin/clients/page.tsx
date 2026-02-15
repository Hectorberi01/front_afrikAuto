"use client"

import type React from "react"
import { useState, useEffect } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Mail, Phone, Plus, MoreHorizontal, Trash2, Edit, UserCheck, Star, UserPlus, Eye, Filter, ChevronLeft, ChevronRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getClients, createClient, updateClient, deleteClient, getDashboardClients, type DashboardClients } from "@/lib/api"

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [newsletterFilter, setNewsletterFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const clientsPerPage = 5
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [clients, setClients] = useState<any[]>([])
  const [clientStats, setClientStats] = useState<DashboardClients | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const [selectedClient, setSelectedClient] = useState<any>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "Côte d'Ivoire",
    status: "new",
  })

  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    status: "",
    totalReservations: 0,
    totalSpent: "",
  })

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      setIsLoading(true)
      const [clientsData, statsData] = await Promise.all([
        getClients(),
        getDashboardClients()
      ])
      setClients(clientsData)
      setClientStats(statsData)
    } catch (error) {
      console.error("Erreur lors du chargement des clients:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value })
  }

  const openEditDialog = (client: any) => {
    setSelectedClient(client)
    // Extraire le montant numérique du totalSpent (ex: "2,450 €" -> "2450")
    const spentValue = client.totalSpent ? client.totalSpent.replace(/[^\d]/g, '') : "0"
    setEditFormData({
      name: client.name || "",
      email: client.email || "",
      phone: client.phone || "",
      address: client.address || "",
      city: client.city || "",
      country: client.country || "Côte d'Ivoire",
      status: client.status || "new",
      totalReservations: client.totalReservations || 0,
      totalSpent: spentValue,
    })
    setIsEditDialogOpen(true)
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedClient) return

    try {
      setIsUpdating(true)
      // Envoyer totalSpent comme nombre décimal (format attendu par l'API: "0.00")
      const totalSpentValue = Number(editFormData.totalSpent || 0).toFixed(2)
      // Envoyer tous les champs requis par l'API (id, joinDate, lastActivity inclus)
      const dataToSend = {
        id: selectedClient.id,
        name: editFormData.name,
        email: editFormData.email,
        phone: editFormData.phone,
        totalReservations: Number(editFormData.totalReservations),
        totalSpent: totalSpentValue,
        status: editFormData.status,
        joinDate: selectedClient.joinDate,
        lastActivity: selectedClient.lastActivity || new Date().toISOString().split('T')[0],
      }
      await updateClient(selectedClient.id.toString(), dataToSend)
      setClients(prev =>
        prev.map(c => c.id === selectedClient.id ? { ...c, ...dataToSend } : c)
      )
      setIsEditDialogOpen(false)
      setSelectedClient(null)
    } catch (error) {
      console.error("Erreur lors de la modification du client:", error)
      alert("Erreur lors de la modification du client")
    } finally {
      setIsUpdating(false)
    }
  }

  const handleUpdateStatus = async (client: any, newStatus: string) => {
    try {
      setIsUpdating(true)
      // Extraire la valeur numérique de totalSpent si c'est un string formaté
      const totalSpentValue = typeof client.totalSpent === 'string' 
        ? client.totalSpent.replace(/[^\d.]/g, '') || "0.00"
        : String(client.totalSpent || 0)
      // Envoyer tous les champs requis par l'API avec le nouveau statut
      const dataToSend = {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        totalReservations: client.totalReservations || 0,
        totalSpent: totalSpentValue,
        status: newStatus,
        joinDate: client.joinDate,
        lastActivity: client.lastActivity || new Date().toISOString().split('T')[0],
      }
      await updateClient(client.id.toString(), dataToSend)
      setClients(prev =>
        prev.map(c => c.id === client.id ? { ...c, status: newStatus } : c)
      )
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error)
      alert("Erreur lors de la mise à jour du statut")
    } finally {
      setIsUpdating(false)
    }
  }

  const openDeleteDialog = (client: any) => {
    setSelectedClient(client)
    setIsDeleteDialogOpen(true)
  }

  const handleDeleteClient = async () => {
    if (!selectedClient) return

    try {
      setIsUpdating(true)
      await deleteClient(selectedClient.id.toString())
      setClients(prev => prev.filter(c => c.id !== selectedClient.id))
      setIsDeleteDialogOpen(false)
      setSelectedClient(null)
    } catch (error) {
      console.error("Erreur lors de la suppression:", error)
      alert("Erreur lors de la suppression du client")
    } finally {
      setIsUpdating(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createClient(formData)
      await loadClients()
      setIsDialogOpen(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        country: "Côte d'Ivoire",
        status: "new",
      })
    } catch (error) {
      console.error("Erreur lors de la création du client:", error)
      alert("Erreur lors de la création du client")
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "vip":
        return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">VIP</Badge>
      case "active":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Actif</Badge>
      case "new":
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Nouveau</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getClientTypeBadge = (status: string) => {
    switch (status) {
      case "vip":
        return <span className="text-xs text-purple-400">VIP Client</span>
      case "active":
        return <span className="text-xs text-muted-foreground">Regular Client</span>
      case "new":
        return <span className="text-xs text-blue-400">New Client</span>
      default:
        return <span className="text-xs text-muted-foreground">Client</span>
    }
  }

  const getNewsletterBadge = (subscribed: boolean) => {
    if (subscribed) {
      return <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/20 border-0">Subscribed</Badge>
    }
    return <Badge className="bg-red-500/20 text-red-400 hover:bg-red-500/20 border-0">Not Subscribed</Badge>
  }

  const filteredClients = clients.filter((client) => {
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch =
      (client.name || "").toLowerCase().includes(searchLower) ||
      (client.email || "").toLowerCase().includes(searchLower) ||
      (client.phone || "").toLowerCase().includes(searchLower) ||
      String(client.id).toLowerCase().includes(searchLower)
    const matchesNewsletter = newsletterFilter === "all" ||
      (newsletterFilter === "subscribed" && client.newsletterSubscribed) ||
      (newsletterFilter === "unsubscribed" && !client.newsletterSubscribed)
    return matchesSearch && matchesNewsletter
  })

  const totalPages = Math.ceil(filteredClients.length / clientsPerPage)
  const paginatedClients = filteredClients.slice(
    (currentPage - 1) * clientsPerPage,
    currentPage * clientsPerPage
  )
  const subscribedCount = clients.filter(c => c.newsletterSubscribed).length

  if (isLoading) {
    return (
      <AdminLayout title="Gestion des Clients">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des clients...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      title="Clients"
      actions={
        <Button className="gap-2" onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Client
        </Button>
      }
    >
      <div className="space-y-4">
        <p className="text-muted-foreground">Manage and view all registered clients</p>

        {/* Filter Bar */}
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 space-y-1">
                <Label className="text-sm text-muted-foreground">Search Clients</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1) }}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-sm text-muted-foreground">Newsletter Status</Label>
                <Select value={newsletterFilter} onValueChange={(v) => { setNewsletterFilter(v); setCurrentPage(1) }}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All Clients" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Clients</SelectItem>
                    <SelectItem value="subscribed">Subscribed</SelectItem>
                    <SelectItem value="unsubscribed">Not Subscribed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {(searchTerm || newsletterFilter !== "all") && (
                <Button variant="outline" className="gap-2" onClick={() => { setSearchTerm(""); setNewsletterFilter("all"); setCurrentPage(1) }}>
                  <Filter className="h-4 w-4" />
                  Clear
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Client Directory */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Client Directory</CardTitle>
              <p className="text-sm text-muted-foreground">
                Total: {filteredClients.length} clients &bull; Newsletter: {subscribedCount} subscribed
              </p>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Full Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Registered Date</TableHead>
                  <TableHead>Newsletter</TableHead>
                  <TableHead>Purchases</TableHead>
                  <TableHead>Rentals</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedClients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                      No clients found.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="pl-6">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-sm font-semibold shrink-0">
                            {(client.name || "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold">{client.name}</p>
                            {getClientTypeBadge(client.status)}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{client.email}</TableCell>
                      <TableCell className="text-muted-foreground">{client.phone}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {client.joinDate ? new Date(client.joinDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "-"}
                      </TableCell>
                      <TableCell>{getNewsletterBadge(client.newsletterSubscribed)}</TableCell>
                      <TableCell>
                        <div>
                          <span className="font-semibold">{client.totalReservations || 0}</span>
                          <span className="text-muted-foreground text-xs ml-1">({Number(client.totalSpent || 0).toLocaleString()} €)</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <span className="font-semibold">{client.totalRentals || 0}</span>
                          <span className="text-muted-foreground text-xs ml-1">({Number(client.rentalSpent || 0).toLocaleString()} €)</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-500/10" onClick={() => openEditDialog(client)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-500/10" onClick={() => openEditDialog(client)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Showing {(currentPage - 1) * clientsPerPage + 1} to {Math.min(currentPage * clientsPerPage, filteredClients.length)} of {filteredClients.length} clients
                </p>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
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
                        variant={currentPage === page ? "default" : "ghost"}
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    )
                  })}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Ajouter un Nouveau Client</DialogTitle>
            <DialogDescription>Remplissez les informations du client pour créer un nouveau profil.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Nom Complet *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jean.dupont@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+225 07 12 34 56 78"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="123 Rue de la République"
                  value={formData.address}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="city">Ville</Label>
                  <Input
                    id="city"
                    name="city"
                    placeholder="Abidjan"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="country">Pays</Label>
                  <Select
                    value={formData.country}
                    onValueChange={(value) => setFormData({ ...formData, country: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Côte d'Ivoire">Côte d'Ivoire</SelectItem>
                      <SelectItem value="Sénégal">Sénégal</SelectItem>
                      <SelectItem value="Mali">Mali</SelectItem>
                      <SelectItem value="Burkina Faso">Burkina Faso</SelectItem>
                      <SelectItem value="Bénin">Bénin</SelectItem>
                      <SelectItem value="Togo">Togo</SelectItem>
                      <SelectItem value="Ghana">Ghana</SelectItem>
                      <SelectItem value="Nigeria">Nigeria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Statut Initial</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Nouveau</SelectItem>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">Créer le Client</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog de modification */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier le Client</DialogTitle>
            <DialogDescription>Modifiez les informations du client.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Nom Complet *</Label>
                <Input
                  id="edit-name"
                  name="name"
                  value={editFormData.name}
                  onChange={handleEditInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-email">Email *</Label>
                <Input
                  id="edit-email"
                  name="email"
                  type="email"
                  value={editFormData.email}
                  onChange={handleEditInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-phone">Téléphone *</Label>
                <Input
                  id="edit-phone"
                  name="phone"
                  type="tel"
                  value={editFormData.phone}
                  onChange={handleEditInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-address">Adresse</Label>
                <Input
                  id="edit-address"
                  name="address"
                  value={editFormData.address}
                  onChange={handleEditInputChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-city">Ville</Label>
                  <Input
                    id="edit-city"
                    name="city"
                    value={editFormData.city}
                    onChange={handleEditInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-country">Pays</Label>
                  <Select
                    value={editFormData.country}
                    onValueChange={(value) => setEditFormData({ ...editFormData, country: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Côte d'Ivoire">{"Côte d'Ivoire"}</SelectItem>
                      <SelectItem value="Sénégal">Sénégal</SelectItem>
                      <SelectItem value="Mali">Mali</SelectItem>
                      <SelectItem value="Burkina Faso">Burkina Faso</SelectItem>
                      <SelectItem value="Bénin">Bénin</SelectItem>
                      <SelectItem value="Togo">Togo</SelectItem>
                      <SelectItem value="Ghana">Ghana</SelectItem>
                      <SelectItem value="Nigeria">Nigeria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-totalReservations">Nombre de Réservations</Label>
                  <Input
                    id="edit-totalReservations"
                    name="totalReservations"
                    type="number"
                    min="0"
                    value={editFormData.totalReservations}
                    onChange={handleEditInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-totalSpent">Total Dépensé (€)</Label>
                  <Input
                    id="edit-totalSpent"
                    name="totalSpent"
                    type="number"
                    min="0"
                    value={editFormData.totalSpent}
                    onChange={handleEditInputChange}
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-status">Statut</Label>
                <Select value={editFormData.status} onValueChange={(value) => setEditFormData({ ...editFormData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Nouveau</SelectItem>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)} disabled={isUpdating}>
                Annuler
              </Button>
              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? "Enregistrement..." : "Enregistrer"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog de confirmation de suppression */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer ce client ?</AlertDialogTitle>
            <AlertDialogDescription>
              Vous êtes sur le point de supprimer le client{" "}
              <strong>{selectedClient?.name}</strong>.
              Cette action est irréversible et supprimera toutes les données associées.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteClient}
              disabled={isUpdating}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isUpdating ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  )
}
