import Head from "next/head"

import Footer from "@/components/footer"
import Navigation from "@/components/navigation"

const PrivacyPage = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy – Revolution Travel</title>
        <meta
          name="description"
          content="Understand how Revolution Travel collects, uses, and protects personal data for bookings, enquiries, and digital experiences."
        />
        <link rel="canonical" href="https://revolutiontraveldz.com/privacy" />
      </Head>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <header className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy – Revolution Travel</h1>
              <p className="text-foreground/70 text-base md:text-lg">
                This placeholder privacy statement explains how Revolution Travel handles personal data across booking forms,
                consultations, and marketing channels. Our compliance specialists will finalize the legal copy.
              </p>
            </header>

            <section className="space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
                <p className="text-foreground/70 leading-relaxed">
                  We gather contact details, passport information, and travel preferences provided in enquiry forms, booking
                  requests, or customer support interactions. Analytics tools also capture device data to help us improve
                  performance and user experience.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  When customers chat via WhatsApp or engage through Engycs CRM, relevant conversation logs are stored securely to
                  maintain service quality.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">2. How We Use Personal Data</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Data enables our consultants to propose tailored itineraries, secure Amadeus reservations, and deliver timely
                  travel alerts. Marketing communications are sent only with consent and always include opt-out instructions.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  Aggregated analytics insights guide website enhancements and new offers designed for Umrah pilgrims, corporate
                  travellers, and leisure guests.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">3. Data Protection &amp; GDPR Compliance</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Revolution Travel follows GDPR-aligned practices, including lawful processing, purpose limitation, and secure
                  retention of records. Placeholder policies outline how we authenticate staff access, encrypt sensitive
                  documents, and audit our systems on a scheduled basis.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  Customers may request access, updates, or deletion of personal data at any time by contacting our dedicated
                  privacy team.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">4. Retention &amp; Cookies</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Reservation records are retained only as long as needed to provide services, meet regulatory requirements, and
                  manage post-travel support. Website cookies store session preferences and analytics insights; future policy
                  updates will list cookie categories and controls.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">5. Third-Party Integrations</h2>
                <p className="text-foreground/70 leading-relaxed">
                  We securely connect with platforms such as Amadeus, Engycs CRM, and WhatsApp Business to manage itineraries,
                  client communications, and ticket issuance. Each vendor maintains its own privacy standards and contractual
                  safeguards with Revolution Travel.
                </p>
              </div>
            </section>

            <section className="border border-border rounded-lg p-6 md:p-8 bg-muted/30 space-y-4">
              <h2 className="text-2xl font-semibold">6. Contact for Privacy Concerns</h2>
              <p className="text-foreground/70 leading-relaxed">
                To exercise privacy rights or request additional details, please reach out to our data protection contacts in Oran
                and Algiers. Official legal counsel will revise this text with finalized process descriptions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Oran Privacy Desk</h3>
                  <p className="text-foreground/70">Phone: +213 (0) 41 00 00 00</p>
                  <p className="text-foreground/70">Email: privacy.oran@revolutiontraveldz.com</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Algiers Privacy Desk</h3>
                  <p className="text-foreground/70">Phone: +213 (0) 21 00 00 00</p>
                  <p className="text-foreground/70">Email: privacy.algiers@revolutiontraveldz.com</p>
                </div>
              </div>
            </section>

            <p className="text-xs text-foreground/50 text-center">
              This page contains temporary privacy guidelines pending full legal approval.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default PrivacyPage
