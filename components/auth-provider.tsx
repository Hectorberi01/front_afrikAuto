"use client"

import React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { isAuthenticated, getAuthUser, clearAuthData, type User } from "@/lib/auth"

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    // Ne pas vérifier l'authentification sur la page de login
    if (pathname === "/admin/login" || pathname === "/login") {
      setIsChecking(false)
      return
    }

    // Vérifier si l'utilisateur est authentifié
    if (!isAuthenticated()) {
      router.push("/login")
    } else {
      setIsChecking(false)
    }
  }, [pathname, router])

  // Afficher un loader pendant la vérification
  if (isChecking && pathname !== "/admin/login" && pathname !== "/login") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-muted-foreground">Vérification de l'authentification...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Hook personnalisé pour accéder aux données utilisateur
export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    const authUser = getAuthUser()
    setUser(authUser)
  }, [])

  const logout = () => {
    clearAuthData()
    router.push("/login")
  }

  return {
    user,
    isAuthenticated: isAuthenticated(),
    logout,
  }
}
