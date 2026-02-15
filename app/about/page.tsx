import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, Users, Award, Target, Car, Handshake } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-muted/50 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                A Propos d'Afrikauto
              </h1>
              <p className="text-lg text-muted-foreground text-balance">
                Votre partenaire de confiance pour l'achat et la location de vehicules de qualite en Afrique depuis 2009.
              </p>
            </div>
          </div>
        </section>

        {/* Notre Histoire */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
              <div>
                <h2 className="mb-4 text-3xl font-bold text-foreground">Notre Histoire</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Fondee en 2009, Afrikauto est nee de la volonte de transformer le marche automobile en Afrique. Face a un secteur souvent opaque et complexe, nous avons decide de creer une plateforme transparente, fiable et accessible a tous.
                  </p>
                  <p>
                    Au fil des annees, nous avons bati une reputation d'excellence en proposant des vehicules de qualite, soigneusement selectionnes et inspectes par nos experts. Notre engagement envers la satisfaction client nous a permis de devenir l'une des references du marche automobile africain.
                  </p>
                  <p>
                    Aujourd'hui, Afrikauto accompagne des milliers de clients dans leurs projets automobiles, qu'il s'agisse d'un achat, d'une location ou d'un financement adapte a leurs besoins.
                  </p>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/design-mode/f358085b-da85-4456-a253-72d112508211.JPG.jpeg"
                  alt="Afrikauto showroom"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Nos Valeurs */}
        <section className="border-y border-border bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-5xl">
              <h2 className="mb-10 text-center text-3xl font-bold text-foreground">Nos Valeurs</h2>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    icon: Shield,
                    title: "Transparence",
                    description: "Chaque vehicule est accompagne d'un historique complet et d'un rapport d'inspection detaille. Aucune surprise.",
                  },
                  {
                    icon: Award,
                    title: "Qualite",
                    description: "Nous selectionnons rigoureusement chaque vehicule pour garantir un niveau de qualite optimal a nos clients.",
                  },
                  {
                    icon: Handshake,
                    title: "Confiance",
                    description: "Des milliers de clients nous font confiance. Notre reputation se construit sur chaque transaction reussie.",
                  },
                  {
                    icon: Users,
                    title: "Service Client",
                    description: "Notre equipe est disponible pour vous accompagner a chaque etape de votre projet automobile.",
                  },
                  {
                    icon: Target,
                    title: "Innovation",
                    description: "Nous investissons constamment dans la technologie pour vous offrir une experience d'achat moderne et simple.",
                  },
                  {
                    icon: Car,
                    title: "Diversite",
                    description: "Un large catalogue de vehicules pour repondre a tous les besoins et tous les budgets.",
                  },
                ].map((value) => (
                  <div key={value.title} className="rounded-xl border border-border bg-card p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chiffres Cles */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-10 text-center text-3xl font-bold text-foreground">Afrikauto en Chiffres</h2>
              <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                {[
                  { number: "15+", label: "Annees d'experience" },
                  { number: "5 000+", label: "Vehicules vendus" },
                  { number: "10 000+", label: "Clients satisfaits" },
                  { number: "200+", label: "Vehicules en stock" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-bold text-primary md:text-4xl">{stat.number}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Equipe */}
        <section className="border-t border-border bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground">Notre Engagement</h2>
              <p className="text-muted-foreground leading-relaxed">
                Chez Afrikauto, nous croyons que l'achat d'un vehicule doit etre une experience agreable et sans stress. C'est pourquoi nous mettons tout en oeuvre pour vous offrir un service personnalise, des conseils experts et un accompagnement complet, de la recherche du vehicule ideal jusqu'a la remise des cles.
              </p>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  Contactez-nous
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
