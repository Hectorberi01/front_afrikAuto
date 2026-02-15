import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedCars } from "@/components/featured-cars"
import { WhyChooseUs } from "@/components/why-choose-us"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedCars />
      <WhyChooseUs />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
