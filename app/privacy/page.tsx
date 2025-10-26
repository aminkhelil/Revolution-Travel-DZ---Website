import Link from "next/link"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"

const privacySections = [
  {
    title: "1. Information We Collect",
    content: [
      "We collect personal details you provide during inquiries or bookings, including names, contact information, travel preferences, and passport data when required by airlines or authorities.",
      "We may also gather usage data from our website to improve user experience and service performance.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "Your data is used to process reservations, issue tickets, secure visas, and communicate essential updates for your trip.",
      "We may send tailored offers or travel alerts, which you can opt out of at any time.",
    ],
  },
  {
    title: "3. Data Sharing",
    content: [
      "We share information only with trusted partners such as airlines, hotels, and visa-processing centers to fulfill your travel arrangements.",
      "Revolution Travel does not sell or lease personal data to third parties.",
    ],
  },
  {
    title: "4. Data Security",
    content: [
      "We implement administrative and technical safeguards to protect your information from unauthorized access.",
      "Access to sensitive data is restricted to trained team members who require it to deliver travel services.",
    ],
  },
  {
    title: "5. Your Rights",
    content: [
      "You may request access, correction, or deletion of your personal data by contacting our support team.",
      "We will respond to privacy inquiries in accordance with Algerian regulations and applicable international standards.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="hero-bg relative py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Privacy Policy
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Protecting your data every step of the journey
          </h1>
          <p className="text-base md:text-lg text-foreground/70">
            Learn how we collect, safeguard, and use your information to deliver trusted travel services for individuals, groups, and Umrah pilgrims.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {privacySections.map((section) => (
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
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Need to update your preferences?</h2>
              <p className="text-foreground/70 text-sm md:text-base max-w-xl">
                Reach out to our privacy team to review your details, adjust communication settings, or request additional protections for your upcoming trips.
              </p>
            </div>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 text-base">
              <Link href="mailto:res@revolutionstraveldz.com">Email the Privacy Team</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
