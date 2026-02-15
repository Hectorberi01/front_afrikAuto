"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Car, User, Phone, Mail, Shield, CheckCircle, Star } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authAPI } from "@/lib/api"
import { setAuthData } from "@/lib/auth"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    newsletter: false,
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await authAPI.register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      })

      setAuthData({
        token: response.token,
        user: response.user,
      })

      router.push("/client/dashboard")
    } catch (err: any) {
      setError(err.message || "Inscription echouee. Veuillez reessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-muted/50 flex flex-col">
      {/* Header Branding */}
      <div className="pt-10 pb-6 text-center">
        <Link href="/" className="inline-flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1e3a5f] shadow-lg">
            <Car className="h-8 w-8 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-foreground">Afrikauto</span>
            <p className="text-xs text-muted-foreground">Marketplace Automobile Premium</p>
          </div>
        </Link>
      </div>

      {/* Register Card */}
      <div className="flex-1 flex items-start justify-center px-4 pb-10">
        <div className="w-full max-w-md">
          <div className="rounded-2xl bg-card shadow-xl p-8">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-foreground">Creez votre compte</h1>
              <p className="text-sm text-muted-foreground mt-1">Rejoignez des milliers de passionnes d'automobile</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-foreground/80">Prenom</Label>
                  <div className="relative">
                    <Input
                      placeholder="Jean"
                      value={formData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      className="pr-9 bg-muted/50 border-border text-foreground"
                      required
                    />
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/80">Nom</Label>
                  <div className="relative">
                    <Input
                      placeholder="Dupont"
                      value={formData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      className="pr-9 bg-muted/50 border-border text-foreground"
                      required
                    />
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label className="text-foreground/80">Numero de telephone</Label>
                <div className="relative">
                  <Input
                    type="tel"
                    placeholder="+237 6XX XXX XXX"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="pr-9 bg-muted/50 border-border text-foreground"
                    required
                  />
                  <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label className="text-foreground/80">Adresse email</Label>
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="john.smith@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="pr-9 bg-muted/50 border-border text-foreground"
                    required
                  />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label className="text-foreground/80">Mot de passe</Label>
                <div className="relative">
                  <Input
                    type="password"
                    placeholder="Minimum 6 caracteres"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    className="bg-muted/50 border-border text-foreground"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {/* Newsletter */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.newsletter}
                  onChange={(e) => handleChange("newsletter", e.target.checked)}
                  className="rounded border-border mt-0.5"
                />
                <span className="text-xs text-muted-foreground">
                  Inscrivez-vous a notre newsletter pour les dernieres offres et nouveautes.
                </span>
              </label>

              <Button
                type="submit"
                className="w-full bg-[#1e3a5f] hover:bg-[#1e40af] text-white h-11"
                disabled={isLoading}
              >
                {isLoading ? "Creation en cours..." : "Creer un compte"}
              </Button>

              <p className="text-center text-xs text-muted-foreground/60">
                En creant un compte, vous acceptez nos{" "}
                <Link href="/terms" className="text-[#1e40af] hover:underline">Conditions d'utilisation</Link>
                {" "}et notre{" "}
                <Link href="/privacy" className="text-[#1e40af] hover:underline">Politique de confidentialite</Link>.
              </p>
            </form>
          </div>

          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Vous avez deja un compte ?{" "}
            <Link href="/login" className="font-semibold text-[#1e40af] hover:text-[#3b82f6]">
              Connexion
            </Link>
          </p>

          {/* Trust Badges */}
          <div className="mt-6 flex items-center justify-center gap-8">
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1e40af]/10">
                <Shield className="h-4 w-4 text-[#1e40af]" />
              </div>
              <span className="text-xs text-muted-foreground">Securise</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22c55e]/10">
                <CheckCircle className="h-4 w-4 text-[#22c55e]" />
              </div>
              <span className="text-xs text-muted-foreground">Verifie</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eab308]/10">
                <Star className="h-4 w-4 text-[#eab308]" />
              </div>
              <span className="text-xs text-muted-foreground">Premium</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
