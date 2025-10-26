import type { Metadata } from "next"

import Footer from "@/components/footer"
import Navigation from "@/components/navigation"

type Section = {
  title: string
  paragraphs: string[]
}


const termsSections: Section[] = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      [
        "By booking travel services with Revolution Travel, you acknowledge that you have read, understood, and agree to be bound",
        "by these Terms & Conditions as well as any specific conditions communicated during the booking process.",
      ].join(" "),
    ],
  },
  {
    title: "2. Services Provided",
    paragraphs: [
      "We arrange flights, hotels, Umrah packages, and additional travel solutions through vetted partners. All services are subject to availability at the time of confirmation.",
      "Certain products may be delivered by third-party suppliers whose own terms will apply in addition to this policy. We will communicate those details before finalizing your booking.",
    ],
  },
  {
    title: "3. Bookings & Payments",
    paragraphs: [
      "A booking is confirmed only after full or partial payment is received by the stated deadline. Failure to meet payment schedules may result in cancellation or fare adjustments imposed by airlines or service providers.",
      "Prices are quoted in the currency specified on your invoice and may change due to tax variations, fuel surcharges, or exchange-rate fluctuations before payment is completed.",
    ],
  },
  {
    title: "4. Cancellations & Changes",
    paragraphs: [
      "Cancellation and modification policies depend on the fare rules or supplier terms associated with your booking. Airline tickets often carry penalties or may be non-refundable.",
      "Requests for changes must be submitted in writing to our support team. We will advise you of applicable fees and additional costs prior to processing the change.",
    ],
  },
  {
    title: "5. Travel Documents & Responsibilities",
    paragraphs: [
      "You are responsible for ensuring that passports, visas, health certificates, and any other required documents are valid for your travel. Revolution Travel cannot be held liable for denied boarding resulting from incomplete documentation.",
      "We recommend purchasing travel insurance to cover unexpected events such as medical emergencies, trip cancellations, or lost baggage.",
    ],
  },
  {
    title: "6. Liability",
    paragraphs: [
      "While we make every effort to work with reputable partners, Revolution Travel is not liable for acts, errors, or omissions of third-party suppliers, nor for injuries, damages, or losses that arise from circumstances beyond our control.",
      "Our liability is limited to the amount paid to us for the specific service that gave rise to a claim, except where otherwise mandated by applicable law.",
    ],
  },
  {
    title: "7. Contact Information",
    paragraphs: [
      "For assistance with these terms or to request changes to your booking, please contact our team at res@revolutionstraveldz.com or visit our offices in Oran and Algiers.",
    ],
  },
]

export const metadata: Metadata = {
  title: "Terms & Conditions | Revolution Travel DZ",
  description:
    "Review the booking policies, cancellation rules, and customer responsibilities that guide every Revolution Travel DZ experience.",
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <section className="hero-bg relative py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-sm md:text-base text-foreground/70 font-medium">Legal Information</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">Terms &amp; Conditions</h1>
          <p className="text-base md:text-lg text-foreground/70">
            Learn how we manage bookings, cancellations, and responsibilities to deliver a secure travel experience across Algeria and beyond.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto space-y-10 md:space-y-14">
          {termsSections.map((section) => (
            <article key={section.title} className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">{section.title}</h2>
              <div className="space-y-3 text-base md:text-lg leading-relaxed text-foreground/80">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}

          <div className="rounded-lg border border-border bg-card/50 p-6 md:p-8 space-y-3">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">Last Updated</h2>
            <p className="text-foreground/70">These Terms &amp; Conditions were last updated on 10 January 2025.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
