import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[520px] md:h-[600px]">
        <img
          src="https://imagedelivery.net/kYbEJRSOkMuShaX4E1pMqA/166945fb-5e99-4697-cf04-6eefc10fec00/public"
          alt="Afrikauto - Achat et Vente de Vehicules"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-center">
          <div className="container mx-auto px-4">
            <div className="max-w-xl">
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl text-balance">
                Trouvez Votre Vehicule Ideal
              </h1>
              <p className="mt-4 text-lg text-white/80 md:text-xl text-pretty">
                Achetez ou louez en toute confiance
              </p>
              <Link href="/catalogue">
                <Button className="mt-8 h-12 gap-2 px-8 text-base font-semibold">
                  Parcourir le Catalogue
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
