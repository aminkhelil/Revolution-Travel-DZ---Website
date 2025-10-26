"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

interface FlightRoute {
  id: number
  from: string
  fromAirport: string
  to: string
  toAirport: string
  category: "oran" | "alger"
}

const flightRoutes: FlightRoute[] = [
  {
    id: 1,
    from: "Oran",
    fromAirport: "Oran Es Senia Airport",
    to: "Istanbul",
    toAirport: "Istanbul Airport",
    category: "oran",
  },
  {
    id: 2,
    from: "Oran",
    fromAirport: "Oran Es Senia Airport",
    to: "Paris",
    toAirport: "Paris Charles de Gaulle",
    category: "oran",
  },
  {
    id: 3,
    from: "Oran",
    fromAirport: "Oran Es Senia Airport",
    to: "Barcelona",
    toAirport: "Barcelona Airport",
    category: "oran",
  },
  {
    id: 4,
    from: "Oran",
    fromAirport: "Oran Es Senia Airport",
    to: "Jeddah",
    toAirport: "King Abdulaziz Airport",
    category: "oran",
  },
  {
    id: 5,
    from: "Oran",
    fromAirport: "Oran Es Senia Airport",
    to: "Alicante",
    toAirport: "Alicante Airport",
    category: "oran",
  },
  {
    id: 6,
    from: "Oran",
    fromAirport: "Oran Es Senia Airport",
    to: "Marseille",
    toAirport: "Marseille Airport",
    category: "oran",
  },
  {
    id: 7,
    from: "Alger",
    fromAirport: "Algiers Houari Boumediene",
    to: "Dubai",
    toAirport: "Dubai International",
    category: "alger",
  },
  {
    id: 8,
    from: "Alger",
    fromAirport: "Algiers Houari Boumediene",
    to: "Doha",
    toAirport: "Hamad International",
    category: "alger",
  },
  {
    id: 9,
    from: "Alger",
    fromAirport: "Algiers Houari Boumediene",
    to: "Istanbul",
    toAirport: "Istanbul Airport",
    category: "alger",
  },
  {
    id: 10,
    from: "Alger",
    fromAirport: "Algiers Houari Boumediene",
    to: "Beijing",
    toAirport: "Beijing Capital International",
    category: "alger",
  },
  {
    id: 11,
    from: "Alger",
    fromAirport: "Algiers Houari Boumediene",
    to: "Guangzhou",
    toAirport: "Guangzhou Baiyun",
    category: "alger",
  },
  {
    id: 12,
    from: "Alger",
    fromAirport: "Algiers Houari Boumediene",
    to: "Jeddah",
    toAirport: "King Abdulaziz Airport",
    category: "alger",
  },
]

export default function FlightSearch() {
  const [activeTab, setActiveTab] = useState<"oran" | "alger">("oran")

  const filteredRoutes = flightRoutes.filter((r) => r.category === activeTab)

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Search Cheapest Flight By Destinations
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
            Looking for great fares from Oran or Algiers?
Compare, save, and book the best deals with our IATA-certified team and exclusive access to Turkish Airlines strategic rates.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 mb-12 md:mb-16">
          <button
            onClick={() => setActiveTab("oran")}
            className={`tab-button ${activeTab === "oran" ? "active" : "inactive"}`}
          >
            Oran
          </button>
          <button
            onClick={() => setActiveTab("alger")}
            className={`tab-button ${activeTab === "alger" ? "active" : "inactive"}`}
          >
            Alger
          </button>
        </div>

        {/* Flight Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {filteredRoutes.map((route) => (
            <div key={route.id} className="flight-route-card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{route.from}</p>
                  <p className="text-sm text-muted-foreground">{route.fromAirport}</p>
                </div>
                <ArrowRight className="text-muted-foreground mx-4 flex-shrink-0" size={20} />
                <div className="flex-1 text-right">
                  <p className="font-semibold text-foreground">{route.to}</p>
                  <p className="text-sm text-muted-foreground">{route.toAirport}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
