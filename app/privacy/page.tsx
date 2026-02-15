import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                Politique de Confidentialite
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
                <h2 className="mb-4 text-2xl font-bold text-foreground">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Afrikauto s'engage a proteger la vie privee de ses utilisateurs. Cette politique de confidentialite decrit comment nous collectons, utilisons, stockons et protegeons vos informations personnelles lorsque vous utilisez notre plateforme et nos services. En utilisant notre site, vous acceptez les pratiques decrites dans cette politique.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">2. Donnees Collectees</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Nous collectons les categories de donnees suivantes :
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Donnees d'identification</strong> : nom, prenom, adresse email, numero de telephone, adresse postale.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Donnees de connexion</strong> : adresse IP, type de navigateur, systeme d'exploitation, pages visitees, date et heure de connexion.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Donnees transactionnelles</strong> : historique d'achats, de locations, preferences vehicules, demandes de rendez-vous.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Donnees de communication</strong> : messages envoyes via le formulaire de contact, inscriptions a la newsletter.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">3. Utilisation des Donnees</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Vos donnees personnelles sont utilisees pour :
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Gerer votre compte et vos transactions (achats, locations, rendez-vous).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Vous fournir un service client personnalise et repondre a vos demandes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Ameliorer nos services et l'experience utilisateur de notre plateforme.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Vous envoyer des communications commerciales si vous avez donne votre consentement.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Respecter nos obligations legales et reglementaires.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">4. Protection des Donnees</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Nous mettons en oeuvre des mesures de securite techniques et organisationnelles appropriees pour proteger vos donnees contre tout acces non autorise, toute modification, divulgation ou destruction. Ces mesures comprennent le chiffrement des donnees sensibles, l'acces restreint aux informations personnelles et la surveillance reguliere de nos systemes.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">5. Partage des Donnees</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Afrikauto ne vend pas vos donnees personnelles a des tiers. Nous pouvons partager vos informations uniquement dans les cas suivants :
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Avec nos prestataires de services (hebergement, paiement, livraison) dans le cadre strict de l'execution de nos services.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>En reponse a une obligation legale ou une demande des autorites competentes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Pour proteger les droits, la propriete ou la securite d'Afrikauto et de ses utilisateurs.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">6. Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Notre site utilise des cookies pour ameliorer votre experience de navigation. Les cookies sont de petits fichiers texte stockes sur votre appareil qui nous permettent de memoriser vos preferences et d'analyser l'utilisation du site. Vous pouvez gerer vos preferences de cookies via les parametres de votre navigateur.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">7. Vos Droits</h2>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Conformement a la reglementation applicable, vous disposez des droits suivants :
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Droit d'acces</strong> : obtenir une copie de vos donnees personnelles.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Droit de rectification</strong> : corriger des donnees inexactes ou incompletes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Droit de suppression</strong> : demander l'effacement de vos donnees.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Droit d'opposition</strong> : vous opposer au traitement de vos donnees a des fins de marketing.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Droit a la portabilite</strong> : recevoir vos donnees dans un format structure et courant.</span>
                  </li>
                </ul>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Pour exercer ces droits, contactez-nous a l'adresse : <a href="mailto:privacy@afrikauto.com" className="font-medium text-primary hover:underline">privacy@afrikauto.com</a>
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">8. Conservation des Donnees</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Nous conservons vos donnees personnelles uniquement pendant la duree necessaire aux finalites pour lesquelles elles ont ete collectees, ou pour satisfaire aux exigences legales et reglementaires. Les donnees de compte sont conservees pendant toute la duree de votre inscription et pendant une periode de 3 ans apres la cloture de votre compte.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">9. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Pour toute question relative a cette politique de confidentialite ou pour exercer vos droits, vous pouvez nous contacter :
                </p>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  <p>Email : <a href="mailto:privacy@afrikauto.com" className="font-medium text-primary hover:underline">privacy@afrikauto.com</a></p>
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
