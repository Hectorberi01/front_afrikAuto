import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Key, Shield, Headphones } from "lucide-react"

const services = [
  {
    icon: ShoppingCart,
    title: "Achat Facile",
    description: "Parcourez notre large selection de vehicules et achetez en toute confiance avec notre garantie qualite.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Key,
    title: "Location Flexible",
    description: "Louez une voiture pour une journee, une semaine ou un mois. Reservation simple et rapide.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Shield,
    title: "Garantie Totale",
    description: "Tous nos vehicules sont inspectes et certifies. Garantie complete sur chaque transaction.",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Notre equipe est disponible a tout moment pour repondre a vos questions et vous assister.",
    color: "bg-red-500/10 text-red-600",
  },
]

export function Services() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">Nos Services</h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-pretty">
            Decouvrez comment Afrikauto facilite l'achat et la location de vehicules
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${service.color}`}>
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-card-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
