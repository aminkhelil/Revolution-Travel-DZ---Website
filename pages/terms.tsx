import Head from "next/head"

import Footer from "@/components/footer"
import Navigation from "@/components/navigation"

const TermsPage = () => {
  return (
    <>
      <Head>
        <title>Terms &amp; Conditions – Revolution Travel</title>
        <meta
          name="description"
          content="Review the terms and conditions for booking flights, Umrah programs, and travel packages with Revolution Travel."
        />
        <link rel="canonical" href="https://revolutiontraveldz.com/terms" />
      </Head>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <header className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold">Terms &amp; Conditions – Revolution Travel</h1>
              <p className="text-foreground/70 text-base md:text-lg">
                These placeholder terms outline how guests engage with Revolution Travel for flights, Umrah journeys, and tailor-made
                travel experiences. The legal team will update this content with final wording.
              </p>
            </header>

            <section className="space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">1. User Agreement &amp; Acceptance of Service</h2>
                <p className="text-foreground/70 leading-relaxed">
                  By browsing or booking through Revolution Travel, customers acknowledge these provisional terms and agree to comply
                  with agency guidelines, payment procedures, and travel regulations established for Algerian and international
                  journeys.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  Users agree that all information provided during enquiries or reservations is accurate and that any use of the
                  website aligns with applicable local and international travel laws.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">2. Booking Terms for Flights, Umrah &amp; Packages</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Flight, hotel, and Umrah package availability is subject to confirmation from our airline, hospitality, and ground
                  partners. Pricing, schedules, and inclusions displayed on the website may change until a booking is confirmed with
                  a deposit or full payment, as indicated by our travel consultants.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  Specific visa, vaccination, and documentation requirements for Umrah or international travel remain the traveller’s
                  responsibility. Revolution Travel provides guidance through our certified advisors to support successful
                  applications.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">3. Cancellations &amp; Refunds Policy (Summary)</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Cancellation requests follow the rules of each airline, hotel, or ground operator. Service fees or supplier
                  penalties may apply, and refunds will be processed in alignment with those partner policies. Additional terms,
                  including deadlines and administrative charges, will be finalized by our legal department.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">4. Agency Liability Disclaimer</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Revolution Travel acts as an intermediary between travellers and third-party providers such as airlines, hotels,
                  transport operators, and visa facilitators. While we carefully vet each partner, our agency is not liable for
                  delays, cancellations, or unforeseen circumstances beyond our control once services have been issued.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  Clients are encouraged to purchase comprehensive travel insurance to cover medical, baggage, and trip interruption
                  events during their journey.
                </p>
              </div>
            </section>

            <section className="border border-border rounded-lg p-6 md:p-8 bg-muted/30 space-y-4">
              <h2 className="text-2xl font-semibold">5. Contact Details</h2>
              <p className="text-foreground/70 leading-relaxed">
                For clarifications about these terms or to request formal documentation, please reach out to our dedicated teams in
                Oran and Algiers. Final legal text will specify full mailing addresses and working hours.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Oran Office</h3>
                  <p className="text-foreground/70">Phone: +213 (0) 41 00 00 00</p>
                  <p className="text-foreground/70">Email: oran@revolutiontraveldz.com</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Algiers Office</h3>
                  <p className="text-foreground/70">Phone: +213 (0) 21 00 00 00</p>
                  <p className="text-foreground/70">Email: algiers@revolutiontraveldz.com</p>
                </div>
              </div>
            </section>

            <p className="text-xs text-foreground/50 text-center">
              This document contains placeholder legal language pending review by Revolution Travel’s legal counsel.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default TermsPage
