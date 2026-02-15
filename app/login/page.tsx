"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Car, Mail, Lock, Eye, EyeOff, ArrowRight, Shield, Clock, CheckCircle, User, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authAPI } from "@/lib/api"
import { setAuthData } from "@/lib/auth"

type LoginMode = "client" | "admin"

export default function LoginPage() {
  const [mode, setMode] = useState<LoginMode>("client")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleModeSwitch = (newMode: LoginMode) => {
    setMode(newMode)
    setError("")
    setPassword("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!email) {
      setError("Veuillez entrer votre adresse email")
      setIsLoading(false)
      return
    }

    if (mode === "admin" && !password) {
      setError("Veuillez entrer votre mot de passe")
      setIsLoading(false)
      return
    }

    try {
      let response

      if (mode === "client") {
        response = await authAPI.clientLogin(email)
      } else {
        response = await authAPI.login({ email, password })
      }

      setAuthData({
        token: response.token,
        user: response.user,
      })

      if (response.user.role === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/client/dashboard")
      }
    } catch (err: any) {
      if (mode === "client") {
        setError(err.message || "Aucun compte trouve avec cet email")
      } else {
        setError(err.message || "Email ou mot de passe incorrect")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/login-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
      </div>

      {/* Branding */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 text-center">
        <Link href="/" className="inline-flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1e3a5f] shadow-lg">
            <Car className="h-8 w-8 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-white">Afrikauto</span>
            <p className="text-xs text-white/70">Marketplace Automobile Premium</p>
          </div>
        </Link>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mt-16">
        <div className="rounded-2xl bg-card shadow-2xl p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground">Bon Retour</h1>
            <p className="text-sm text-muted-foreground mt-1">Connectez-vous a votre compte pour continuer</p>
          </div>

          {/* Mode Tabs */}
          <div className="flex rounded-lg bg-muted p-1 mb-6">
            <button
              type="button"
              onClick={() => handleModeSwitch("client")}
              className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-all ${
                mode === "client"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="h-4 w-4" />
              Client
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("admin")}
              className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-all ${
                mode === "admin"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Administrateur
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label className="text-foreground/80">Adresse email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                <Input
                  type="email"
                  placeholder="Entrez votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-muted border-border text-foreground placeholder:text-muted-foreground/60"
                  required
                />
              </div>
            </div>

            {mode === "admin" && (
              <div className="space-y-2">
                <Label className="text-foreground/80">Mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Entrez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 bg-muted border-border text-foreground placeholder:text-muted-foreground/60"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground/80 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Remember Me / Forgot Password - only for admin */}
            {mode === "admin" && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border text-[#1e3a5f]" />
                  <span className="text-sm text-muted-foreground">Se souvenir de moi</span>
                </label>
                <Link href="#" className="text-sm font-medium text-[#1e40af] hover:text-[#3b82f6]">
                  Mot de passe oublie ?
                </Link>
              </div>
            )}

            {mode === "client" && (
              <p className="text-xs text-muted-foreground text-center">
                Entrez l'email utilise lors de votre inscription pour acceder a votre espace client.
              </p>
            )}

            <Button
              type="submit"
              className="w-full bg-[#1e3a5f] hover:bg-[#1e40af] text-white h-12 text-base"
              disabled={isLoading}
            >
              {isLoading ? "Connexion..." : "Se connecter"}
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>

          {/* Register Link - only for clients */}
          {mode === "client" && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {"Vous n'avez pas de compte ? "}
              <Link href="/register" className="font-semibold text-[#1e40af] hover:text-[#3b82f6]">
                Inscrivez-vous ici
              </Link>
            </p>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-6 flex items-center justify-center gap-6">
          <div className="flex items-center gap-1.5">
            <Shield className="h-4 w-4 text-[#4ade80]" />
            <span className="text-xs text-white/80">Connexion securisee</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#4ade80]" />
            <span className="text-xs text-white/80">Support 24/7</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4 text-[#eab308]" />
            <span className="text-xs text-white/80">Plateforme de confiance</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center z-10">
        <p className="text-xs text-white/50">
          &copy; 2026 Afrikauto. Tous droits reserves. |{" "}
          <Link href="/privacy" className="hover:text-white/80">Politique de confidentialite</Link> |{" "}
          <Link href="/terms" className="hover:text-white/80">Conditions d'utilisation</Link>
        </p>
      </div>
    </div>
  )
}
