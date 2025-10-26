import Link from "next/link"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By booking or requesting services with Revolution Travel, you agree to comply with these Terms & Conditions.",
      "All travelers are responsible for reviewing updates communicated through our official channels.",
    ],
  },
  {
    title: "2. Booking & Confirmation",
    content: [
      "Reservations are confirmed once payment is received and a confirmation notice is issued by our agency.",
      "Certain fares and Umrah packages may require additional documentation or deposits depending on airline and supplier policies.",
    ],
  },
  {
    title: "3. Changes & Cancellations",
    content: [
      "Modification or cancellation requests must be submitted in writing to our support team.",
      "Fees from airlines, hotels, or ground operators may apply. Revolution Travel is not responsible for penalties charged by third parties.",
    ],
  },
  {
    title: "4. Traveler Responsibilities",
    content: [
      "Travelers must ensure passports, visas, vaccinations, and travel insurance meet the requirements of their destination.",
      "Any inaccuracies in traveler information provided to us may result in denied boarding or additional fees.",
    ],
  },
  {
    title: "5. Liability",
    content: [
      "Revolution Travel acts as an agent for airlines, hotels, and other service providers. Their terms and liability policies apply in addition to ours.",
      "We are not liable for delays, cancellations, or force majeure events beyond our control, but we will support you with alternative arrangements where possible.",
    ],
  },
]

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="hero-bg relative py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Terms & Conditions
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Clear guidelines for seamless travel planning
          </h1>
          <p className="text-base md:text-lg text-foreground/70">
            Review our terms to understand how we protect your journey, manage reservations, and deliver certified travel services across Algeria and beyond.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {termsSections.map((section) => (
              <article
                key={section.title}
                className="rounded-xl border border-border bg-card/50 p-6 md:p-8 space-y-4 shadow-sm"
              >
                <h2 className="text-2xl font-semibold text-foreground">{section.title}</h2>
                <div className="space-y-3 text-sm md:text-base text-foreground/70 leading-relaxed">
                  {section.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-blue-100 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="space-y-3 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Need clarity on a clause?</h2>
              <p className="text-foreground/70 text-sm md:text-base max-w-xl">
                Our certified travel consultants in Oran and Algiers are ready to walk you through the finer details, ensuring your booking is protected from start to finish.
              </p>
            </div>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 text-base">
              <Link href="mailto:res@revolutionstraveldz.com">Contact Support</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
