import { Shield, Award, Clock } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Vendeur de Confiance",
    description:
      "Plus de 15 ans d'excellence dans la vente automobile. Notre reputation parle d'elle-meme avec des milliers de clients satisfaits.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Award,
    title: "Vehicules Certifies",
    description:
      "Chaque vehicule passe une inspection rigoureuse et une certification. Historique complet et garantie incluse.",
    color: "bg-red-500/10 text-red-600",
  },
  {
    icon: Clock,
    title: "Location Flexible",
    description:
      "Options de location journaliere, hebdomadaire ou mensuelle. Processus simple, tarifs competitifs et satisfaction garantie.",
    color: "bg-green-500/10 text-green-600",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Pourquoi Nous Choisir
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-pretty">
            Decouvrez la difference avec notre service premium
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color}`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
