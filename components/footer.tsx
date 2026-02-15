import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/share/16XoVJvuFb/", label: "Facebook" },
  { icon: Twitter, href: "https://x.com", label: "Twitter" },
  { icon: Instagram, href: "https://www.instagram.com/afrik_voiture", label: "Instagram" },
  { icon: TikTokIcon, href: "https://www.tiktok.com/@afrikauto01", label: "TikTok" },
  { icon: Linkedin, href: "https://www.linkedin.com", label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <Image
                src="/images/design-mode/f358085b-da85-4456-a253-72d112508211.JPG.jpeg"
                alt="Afrikauto Logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg"
              />
              <span className="text-xl font-bold text-card-foreground">Afrikauto</span>
            </Link>
            <p className="mb-6 text-sm text-muted-foreground leading-relaxed text-pretty">
              La plateforme de reference pour l'achat et la location de vehicules premium en Afrique depuis 2009.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-card-foreground">Liens Rapides</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                { label: "Accueil", href: "/" },
                { label: "Catalogue", href: "/catalogue" },
                { label: "A Propos", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-card-foreground">Services</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                { label: "Acheter un vehicule", href: "/catalogue" },
                { label: "Louer un vehicule", href: "/reservation" },
                { label: "Financement", href: "#" },
                { label: "Connexion", href: "/admin/login" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-card-foreground">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+229 01 96 40 61 71</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>afrikvoiture@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>Ab-Calavi, Bénin</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p className="text-sm text-muted-foreground">&copy; 2026 Afrikauto. Tous droits reserves.</p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Politique de confidentialite</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">{"Conditions d'utilisation"}</Link>
            </div>
          </div>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors md:hidden"
              >
                <social.icon className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
