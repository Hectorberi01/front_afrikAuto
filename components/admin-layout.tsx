"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Car, Calendar, Users, Clock, Menu, LogOut, Home, Settings, BarChart3, ShoppingCart, Key, Mail } from "lucide-react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { isAuthenticated, getAuthUser, clearAuthData, getFullName, type User } from "@/lib/auth"

interface AdminLayoutProps {
  children: React.ReactNode
  title: string
  actions?: React.ReactNode
}

export default function AdminLayout({ children, title, actions }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [user, setUser] = useState<User | null>(null)
  const [isChecking, setIsChecking] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Vérifier l'authentification
    if (!isAuthenticated()) {
      router.push("/admin/login")
      return
    }
    
    // Récupérer les infos utilisateur
    const authUser = getAuthUser()
    setUser(authUser)
    setIsChecking(false)
  }, [router])

  const handleLogout = () => {
    clearAuthData()
    router.push("/admin/login")
  }

  // Afficher un loader pendant la vérification
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  const navItems = [
    { href: "/admin/dashboard", icon: Home, label: "Tableau de bord" },
    { href: "/admin/vehicles", icon: Car, label: "Vehicules" },
    { href: "/admin/sales", icon: ShoppingCart, label: "Ventes" },
    { href: "/admin/rentals", icon: Key, label: "Locations" },
    { href: "/admin/reservations", icon: Calendar, label: "Reservations" },
    { href: "/admin/appointments", icon: Clock, label: "Rendez-vous" },
    { href: "/admin/clients", icon: Users, label: "Clients" },
    { href: "/admin/newsletter", icon: Mail, label: "Newsletter" },
    { href: "/admin/settings", icon: Settings, label: "Parametres" },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-screen transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } w-64 bg-background border-r border-border`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2 border-b border-border px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Car className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Afrikauto</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-border p-4">
            <Button variant="outline" className="w-full justify-start gap-3 bg-transparent" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
              Déconnexion
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all ${sidebarOpen ? "ml-64" : "ml-0"}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background px-6">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{title}</h1>
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{getFullName(user)}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium">
              {user?.firstName ? user.firstName.charAt(0).toUpperCase() : "A"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
