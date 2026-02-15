"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2 } from "lucide-react"
import { newsletterAPI } from "@/lib/api"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await newsletterAPI.subscribe(email)
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="bg-muted py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Restez Informer
          </h2>
          <p className="mb-8 text-muted-foreground text-pretty">
            Inscrivez-vous a notre newsletter pour recevoir les offres exclusives et les nouveautes
          </p>

          {isSubscribed ? (
            <div className="mx-auto flex max-w-md items-center justify-center gap-3 rounded-lg bg-primary/20 p-4 text-primary">
              <CheckCircle2 className="h-5 w-5" />
              <p className="font-medium">Merci pour votre inscription !</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto flex max-w-md gap-3">
              <Input
                type="email"
                placeholder="Votre adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary"
              />
              <Button type="submit" size="lg" disabled={isLoading} className="h-12 px-6 shrink-0">
                {isLoading ? "..." : "S'abonner"}
              </Button>
            </form>
          )}

          <p className="mt-4 text-xs text-muted-foreground/60">
            Nous respectons votre vie privee. Desabonnez-vous a tout moment.
          </p>
        </div>
      </div>
    </section>
  )
}
