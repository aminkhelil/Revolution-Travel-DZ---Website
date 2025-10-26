import type { Metadata } from "next"

import Footer from "@/components/footer"
import Navigation from "@/components/navigation"

type Section = {
  title: string
  paragraphs: string[]
}


const privacySections: Section[] = [
  {
    title: "1. Information We Collect",
    paragraphs: [
      "We collect personal information such as your name, contact details, passport data, and travel preferences when you request quotes or confirm bookings with Revolution Travel.",
      "We may also collect payment details and identification documents required by airlines, hotels, and authorities to secure your reservations.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    paragraphs: [
      "Information is used to process bookings, issue tickets, arrange Umrah services, and communicate updates about your travel itinerary.",
      "We may share necessary details with trusted partners such as airlines, hotels, consulates, and insurance providers solely for the purpose of fulfilling your travel arrangements.",
    ],
  },
  {
    title: "3. Data Storage & Security",
    paragraphs: [
      "All personal data is stored securely with restricted access. We implement administrative, technical, and physical safeguards to protect against unauthorized access or disclosure.",
      "Although we strive to protect your information, transmissions over the internet can never be guaranteed as fully secure. Submit sensitive data to us only through trusted channels.",
    ],
  },
  {
    title: "4. Your Rights",
    paragraphs: [
      "You may request access, correction, or deletion of your personal data by contacting our customer support team. We will respond in accordance with applicable Algerian data protection regulations.",
      "You can opt out of marketing communications at any time by following the unsubscribe link in our emails or by contacting us directly.",
    ],
  },
  {
    title: "5. Cookies & Analytics",
    paragraphs: [
      "Our website may use cookies and analytics tools to improve user experience and understand how visitors engage with our services. You can adjust browser settings to manage cookie preferences.",
    ],
  },
  {
    title: "6. Contact Us",
    paragraphs: [
      "For any privacy-related inquiries, please reach out to res@revolutionstraveldz.com or visit our offices in Oran and Algiers for in-person assistance.",
    ],
  },
]

export const metadata: Metadata = {
  title: "Privacy Policy | Revolution Travel DZ",
  description:
    "Learn how Revolution Travel DZ protects your personal information throughout every step of the booking journey.",
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <section className="hero-bg relative py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-sm md:text-base text-foreground/70 font-medium">Data Protection</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">Privacy Policy</h1>
          <p className="text-base md:text-lg text-foreground/70">
            Understand how Revolution Travel collects, uses, and protects your personal information throughout your journey.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto space-y-10 md:space-y-14">
          {privacySections.map((section) => (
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
            <p className="text-foreground/70">This Privacy Policy was last updated on 10 January 2025.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
