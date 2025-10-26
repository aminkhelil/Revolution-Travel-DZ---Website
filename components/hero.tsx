"use client"

import SearchWidget from "./search-widget"

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-bg relative min-h-screen md:min-h-[90vh] flex items-center justify-center pt-12 md:pt-0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center justify-center text-center space-y-6 md:space-y-8">
          {/* Tagline */}
          <p className="text-sm md:text-base text-foreground/70 font-medium">
            Your IATA certified Travel Agency in Algeria.
          </p>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground text-balance leading-tight">
            Fly Beyond Limits – Explore the World with Us
          </h1>

          {/* Subheading */}
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl">
            Discover the freedom of seamless travel with a trusted, certified partner.
            Comfort, convenience, and confidence in every journey.
          </p>

          {/* Search Bar */}
          <div className="w-full mt-8 md:mt-12">
            <SearchWidget />
          </div>
        </div>
      </div>
    </section>
  )
}
