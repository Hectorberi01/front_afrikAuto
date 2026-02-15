import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                {"Conditions d'Utilisation"}
              </h1>
              <p className="text-lg text-muted-foreground">
                Derniere mise a jour : 14 fevrier 2026
              </p>
            </div>
          </div>
        </section>

        {/* Contenu */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl space-y-10">

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">1. Objet</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {"Les presentes conditions generales d'utilisation (ci-apres \"CGU\") ont pour objet de definir les modalites et conditions d'utilisation de la plateforme Afrikauto, ainsi que les droits et obligations des utilisateurs. L'acces et l'utilisation de la plateforme impliquent l'acceptation sans reserve des presentes CGU."}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">2. Definitions</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Plateforme</strong> : designe le site web Afrikauto et l'ensemble de ses services en ligne.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Utilisateur</strong> : toute personne accedant a la plateforme, qu'elle soit inscrite ou non.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Compte</strong> : espace personnel cree par un utilisateur inscrit lui permettant d'acceder aux services de la plateforme.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Services</strong> : l'ensemble des fonctionnalites proposees par la plateforme, incluant la consultation, l'achat, la location de vehicules et la prise de rendez-vous.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">{"3. Inscription et Compte Utilisateur"}</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  {"L'acces a certains services necessite la creation d'un compte utilisateur. L'utilisateur s'engage a :"}
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Fournir des informations exactes, completes et a jour lors de son inscription.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Maintenir la confidentialite de ses identifiants de connexion.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Informer immediatement Afrikauto en cas d'utilisation non autorisee de son compte."}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Ne pas creer plusieurs comptes pour la meme personne physique ou morale."}</span>
                  </li>
                </ul>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {"Afrikauto se reserve le droit de suspendre ou supprimer tout compte en cas de non-respect des presentes CGU."}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">{"4. Services Proposes"}</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  La plateforme Afrikauto propose les services suivants :
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Catalogue de vehicules</strong> : consultation des vehicules disponibles a la vente et a la location.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Achat de vehicules</strong> : possibilite d'acheter des vehicules en ligne ou en concession.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Location de vehicules</strong> : reservation et location de vehicules pour une duree determinee.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Prise de rendez-vous</strong> : planification de visites et d'essais de vehicules.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">5. Tarifs et Paiements</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Les prix des vehicules et services sont affiches en Francs CFA (FCFA) et incluent toutes les taxes applicables, sauf mention contraire. Afrikauto se reserve le droit de modifier ses tarifs a tout moment.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Les paiements peuvent etre effectues par virement bancaire, mobile money ou en especes en concession.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Toute transaction est definitive une fois le paiement confirme, sauf dans les cas prevus par la loi."}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Un acompte peut etre demande pour confirmer une reservation de location ou un achat."}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">6. Obligations de l'Utilisateur</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  {"L'utilisateur s'engage a :"}
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Utiliser la plateforme de maniere conforme aux lois en vigueur et aux presentes CGU.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Ne pas utiliser la plateforme a des fins frauduleuses ou illicites.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Ne pas perturber le fonctionnement normal de la plateforme."}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Respecter les droits de propriete intellectuelle d'Afrikauto et des tiers."}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">7. Responsabilite</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  {"Afrikauto s'efforce de fournir des informations exactes et a jour sur sa plateforme. Toutefois :"}
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Afrikauto ne garantit pas la disponibilite permanente de la plateforme et peut effectuer des maintenances a tout moment.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Les photos et descriptions des vehicules sont fournies a titre indicatif et peuvent differer legerement de la realite."}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{"Afrikauto ne saurait etre tenu responsable des dommages indirects resultant de l'utilisation de la plateforme."}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">{"8. Propriete Intellectuelle"}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {"L'ensemble du contenu de la plateforme Afrikauto (textes, images, logos, marques, logiciels, base de donnees) est protege par les lois relatives a la propriete intellectuelle. Toute reproduction, representation, modification ou exploitation, totale ou partielle, de ce contenu, sans l'autorisation prealable et ecrite d'Afrikauto, est strictement interdite."}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">9. Modification des CGU</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {"Afrikauto se reserve le droit de modifier les presentes CGU a tout moment. Les modifications entrent en vigueur des leur publication sur la plateforme. L'utilisateur est invite a consulter regulierement les CGU. La poursuite de l'utilisation de la plateforme apres modification vaut acceptation des nouvelles conditions."}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">10. Droit Applicable et Litiges</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {"Les presentes CGU sont regies par le droit en vigueur au Cameroun. En cas de litige, les parties s'engagent a rechercher une solution amiable avant toute action judiciaire. A defaut d'accord amiable, les tribunaux competents de Douala seront seuls competents pour connaitre du litige."}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">11. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Pour toute question relative aux presentes conditions d'utilisation, vous pouvez nous contacter :
                </p>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  <p>Email : <a href="mailto:contact@afrikauto.com" className="font-medium text-primary hover:underline">contact@afrikauto.com</a></p>
                  <p>Telephone : +237 6XX XXX XXX</p>
                  <p>Adresse : Douala, Cameroun</p>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
