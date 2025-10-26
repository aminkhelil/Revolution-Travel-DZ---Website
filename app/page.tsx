import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Partner from "@/components/partner"
import UmrahPackages from "@/components/umrah-packages"
import PopularDestinations from "@/components/popular-destinations"
import FlightSearch from "@/components/flight-search"
import AppDownload from "@/components/app-download"
import FAQ from "@/components/faq"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Partner />
      <UmrahPackages />
      <PopularDestinations />
      <FlightSearch />
      <AppDownload />
      <FAQ />
      <Footer />
    </main>
  )
}
