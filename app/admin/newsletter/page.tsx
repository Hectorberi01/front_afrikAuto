"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import {
  Users,
  UserPlus,
  UserMinus,
  Search,
  Filter,
  Plus,
  Loader2,
  Trash2,
  Edit,
  ChevronLeft,
  ChevronRight,
  Send,
} from "lucide-react"
import AdminLayout from "@/components/admin-layout"
import { getClients } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function NewsletterPage() {
  const router = useRouter()
  const [subscribers, setSubscribers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [isCampaignDialogOpen, setIsCampaignDialogOpen] = useState(false)
  const itemsPerPage = 6

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/admin/login")
      return
    }
    fetchSubscribers()
  }, [router])

  const fetchSubscribers = async () => {
    try {
      setIsLoading(true)
      const clients = await getClients()
      // Transform clients into subscriber data
      const subs = clients.map((client: any) => ({
        id: client.id,
        email: client.email,
        name: client.name,
        subscriptionDate: client.joinDate || client.createdAt || new Date().toISOString(),
        status: client.newsletterSubscribed !== false ? "active" : "unsubscribed",
      }))
      setSubscribers(subs)
    } catch (error) {
      console.error("Error fetching subscribers:", error)
      // Use mock data as fallback
      setSubscribers([
        { id: 1, email: "sarah.johnson@email.com", name: "Sarah Johnson", subscriptionDate: "2024-12-10", status: "active" },
        { id: 2, email: "mike.davis@email.com", name: "Mike Davis", subscriptionDate: "2024-12-08", status: "active" },
        { id: 3, email: "emma.wilson@email.com", name: "Emma Wilson", subscriptionDate: "2024-12-05", status: "unsubscribed" },
        { id: 4, email: "alex.thompson@email.com", name: "Alex Thompson", subscriptionDate: "2024-12-03", status: "active" },
        { id: 5, email: "lisa.brown@email.com", name: "Lisa Brown", subscriptionDate: "2024-12-01", status: "active" },
        { id: 6, email: "david.clark@email.com", name: "David Clark", subscriptionDate: "2024-11-28", status: "active" },
        { id: 7, email: "sophie.martin@email.com", name: "Sophie Martin", subscriptionDate: "2024-11-25", status: "active" },
        { id: 8, email: "james.lee@email.com", name: "James Lee", subscriptionDate: "2024-11-22", status: "unsubscribed" },
        { id: 9, email: "chloe.dupont@email.com", name: "Chloe Dupont", subscriptionDate: "2024-11-20", status: "active" },
        { id: 10, email: "marc.bene@email.com", name: "Marc Bene", subscriptionDate: "2024-11-18", status: "active" },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const totalSubscribers = subscribers.length
  const activeSubscribers = subscribers.filter(s => s.status === "active").length
  const unsubscribedCount = subscribers.filter(s => s.status === "unsubscribed").length
  // Approximate "new this month" as those subscribed in the last 30 days
  const newThisMonth = subscribers.filter(s => {
    const subDate = new Date(s.subscriptionDate)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    return subDate >= thirtyDaysAgo
  }).length

  const filteredSubscribers = subscribers.filter((sub) => {
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch =
      (sub.email || "").toLowerCase().includes(searchLower) ||
      (sub.name || "").toLowerCase().includes(searchLower)
    const matchesStatus =
      statusFilter === "all" ||
      sub.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredSubscribers.length / itemsPerPage)
  const paginatedSubscribers = filteredSubscribers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleUnsubscribe = (id: number) => {
    setSubscribers(prev =>
      prev.map(s => s.id === id ? { ...s, status: s.status === "active" ? "unsubscribed" : "active" } : s)
    )
  }

  const handleDelete = (id: number) => {
    setSubscribers(prev => prev.filter(s => s.id !== id))
  }

  if (isLoading) {
    return (
      <AdminLayout title="Newsletter">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    )
  }

  const statCards = [
    {
      title: "Total Subscribers",
      value: totalSubscribers.toLocaleString(),
      trend: "+8%",
      icon: Users,
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-400",
      trendColor: "text-green-400",
    },
    {
      title: "New This Month",
      value: newThisMonth.toLocaleString(),
      trend: "+24%",
      icon: UserPlus,
      iconBg: "bg-green-500/20",
      iconColor: "text-green-400",
      trendColor: "text-green-400",
    },
    {
      title: "Unsubscribed",
      value: unsubscribedCount.toString(),
      trend: "+2%",
      icon: UserMinus,
      iconBg: "bg-red-500/20",
      iconColor: "text-red-400",
      trendColor: "text-red-400",
    },
  ]

  return (
    <AdminLayout
      title="Newsletter"
      actions={
        <Button className="gap-2" onClick={() => setIsCampaignDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Create Campaign
        </Button>
      }
    >
      <div className="space-y-6">
        <p className="text-muted-foreground">Manage your newsletter subscribers and campaigns</p>

        {/* Stat Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.iconBg}`}>
                    <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
                  </div>
                  <span className={`text-sm font-medium ${stat.trendColor}`}>{stat.trend}</span>
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Subscribers Table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <CardTitle>Subscribers</CardTitle>
              <div className="flex items-center gap-2">
                <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setCurrentPage(1) }}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="unsubscribed">Unsubscribed</SelectItem>
                  </SelectContent>
                </Select>
                {(searchTerm || statusFilter !== "all") && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => { setSearchTerm(""); setStatusFilter("all"); setCurrentPage(1) }}
                  >
                    <Filter className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Email</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Subscription Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedSubscribers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                      No subscribers found.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedSubscribers.map((sub) => (
                    <TableRow key={sub.id}>
                      <TableCell className="pl-6">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-sm font-semibold shrink-0">
                            {(sub.name || "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                          </div>
                          <span className="font-medium">{sub.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>{sub.name}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(sub.subscriptionDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell>
                        {sub.status === "active" ? (
                          <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/20 border-0">Active</Badge>
                        ) : (
                          <Badge className="bg-red-500/20 text-red-400 hover:bg-red-500/20 border-0">Unsubscribed</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-500/10"
                            onClick={() => handleUnsubscribe(sub.id)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                            onClick={() => handleDelete(sub.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {totalPages > 0 && (
              <div className="flex items-center justify-between px-6 py-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredSubscribers.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, filteredSubscribers.length)} of {filteredSubscribers.length} subscribers
                </p>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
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
                        variant={currentPage === page ? "default" : "ghost"}
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    )
                  })}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Create Campaign Dialog */}
      <Dialog open={isCampaignDialogOpen} onOpenChange={setIsCampaignDialogOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Create Campaign</DialogTitle>
            <DialogDescription>
              Send a newsletter to your subscribers.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="campaign-subject">Subject</Label>
              <Input id="campaign-subject" placeholder="Enter email subject..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="campaign-body">Message</Label>
              <Textarea
                id="campaign-body"
                placeholder="Write your newsletter content..."
                rows={6}
              />
            </div>
            <div className="space-y-2">
              <Label>Recipients</Label>
              <p className="text-sm text-muted-foreground">
                This campaign will be sent to <span className="font-semibold text-foreground">{activeSubscribers}</span> active subscribers.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCampaignDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="gap-2" onClick={() => setIsCampaignDialogOpen(false)}>
              <Send className="h-4 w-4" />
              Send Campaign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
