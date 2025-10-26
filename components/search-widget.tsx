"use client"

import { useState } from "react"
import { ArrowRightLeft } from "lucide-react"

import { FlightsIcon, HotelsIcon, PackagesIcon, UmrahIcon } from "./icons"

type SearchTab = "flights" | "hotels" | "umrah" | "packages"

export default function SearchWidget() {
  const [activeTab, setActiveTab] = useState<SearchTab>("flights")
  const [tripType, setTripType] = useState("round-trip")
  const [baggage, setBaggage] = useState("0")

  const tabs = [
    { id: "flights", label: "Flights", icon: FlightsIcon },
    { id: "hotels", label: "Hotels", icon: HotelsIcon },
    { id: "umrah", label: "Umrah", icon: UmrahIcon },
    { id: "packages", label: "Packages", icon: PackagesIcon },
  ]

  const renderSearchForm = () => {
    switch (activeTab) {
      case "flights":
        return (
          <div className="w-full">
            {/* Trip Type and Baggage Dropdowns */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex-1">
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="round-trip">Round-trip</option>
                  <option value="one-way">One-way</option>
                  <option value="multi-city">Multi-city</option>
                </select>
              </div>
              <div className="flex-1">
                <select
                  value={baggage}
                  onChange={(e) => setBaggage(e.target.value)}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="0">0 bags</option>
                  <option value="1">1 bag</option>
                  <option value="2">2 bags</option>
                  <option value="3">3+ bags</option>
                </select>
              </div>
            </div>

            {/* Search Fields */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="From?"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                <ArrowRightLeft size={20} className="text-muted-foreground" />
              </button>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="To?"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Departure – Return"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="1 adult, Economy"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                style={{ backgroundColor: "var(--orange)" }}
                className="px-6 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </div>
        )

      case "hotels":
        return (
          <div className="w-full">
            {/* Search Fields for Hotels */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter a city, hotel, airport, address or landmark"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Mon 10/27 – Tue 10/28"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="1 room, 2 guests"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                style={{ backgroundColor: "var(--orange)" }}
                className="px-6 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </div>
        )

      case "umrah":
        return (
          <div className="w-full">
            {/* Search Fields for Umrah */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Departure City"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Travel Dates"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Pilgrims"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                style={{ backgroundColor: "var(--orange)" }}
                className="px-6 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </div>
        )

      case "packages":
        return (
          <div className="w-full">
            {/* Search Fields for Packages */}
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Destination"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Travel Dates"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Travelers"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                style={{ backgroundColor: "var(--orange)" }}
                className="px-6 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-3 mb-6 justify-center sm:justify-start">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SearchTab)}
              className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive ? "bg-white shadow-md" : "bg-white/50 hover:bg-white/70"
              }`}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${
                  isActive ? "bg-orange-50" : "bg-gray-100"
                }`}
              >
                <Icon
                  className="h-6 w-6"
                  style={isActive ? { color: "var(--orange)" } : { color: "#6b7280" }}
                />
              </div>
              <span className={`text-sm font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">{renderSearchForm()}</div>
    </div>
  )
}
