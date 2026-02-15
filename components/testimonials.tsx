import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Amadou Diallo",
    location: "Dakar, Senegal",
    rating: 5,
    comment:
      "Service exceptionnel ! J'ai achete ma Toyota Corolla via Afrikauto et tout s'est passe parfaitement. Livraison rapide et voiture en excellent etat.",
    initials: "AD",
  },
  {
    name: "Fatima Mensah",
    location: "Accra, Ghana",
    rating: 5,
    comment:
      "La location de voiture n'a jamais ete aussi simple. Interface intuitive et prix tres competitifs. Je recommande vivement Afrikauto !",
    initials: "FM",
  },
  {
    name: "Jean-Pierre Kouassi",
    location: "Abidjan, Cote d'Ivoire",
    rating: 5,
    comment:
      "Excellent service client et large choix de vehicules. J'ai trouve exactement ce que je cherchais a un prix raisonnable.",
    initials: "JK",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Ce Que Disent Nos Clients
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-pretty">
            Des milliers de clients satisfaits a travers l'Afrique
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mb-6 text-card-foreground leading-relaxed text-pretty">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
