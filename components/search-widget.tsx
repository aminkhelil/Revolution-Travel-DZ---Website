"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowRightLeft, ChevronDown, Minus, Plus, X } from "lucide-react"

import { FlightsIcon, HotelsIcon, PackagesIcon, UmrahIcon } from "./icons"

type SearchTab = "flights" | "hotels" | "umrah" | "packages"

type TripType = "one-way" | "round-trip" | "multi-city"

type AirportOption = {
  city: string
  country: string
  name: string
  code: string
}

type FlightLeg = {
  id: string
  from: AirportOption | null
  to: AirportOption | null
  departureDate: string
}

const PINNED_AIRPORTS: AirportOption[] = [
  {
    city: "Oran",
    country: "Algeria",
    name: "Oran Es Senia Airport",
    code: "ORN",
  },
  {
    city: "Algiers",
    country: "Algeria",
    name: "Houari Boumediene Airport",
    code: "ALG",
  },
]

const PINNED_CODES = new Set(PINNED_AIRPORTS.map((airport) => airport.code))

function formatAirportDisplay(airport: AirportOption | null) {
  if (!airport) return ""
  return `${airport.city}, ${airport.country} – ${airport.code}`
}

function generateLegId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2, 10)
}

function createEmptyLeg(): FlightLeg {
  return {
    id: generateLegId(),
    from: null,
    to: null,
    departureDate: "",
  }
}

export default function SearchWidget() {
  const [activeTab, setActiveTab] = useState<SearchTab>("flights")
  const [tripType, setTripType] = useState<TripType>("round-trip")
  const [legs, setLegs] = useState<FlightLeg[]>([createEmptyLeg()])
  const [returnDate, setReturnDate] = useState("")
  const [airports, setAirports] = useState<AirportOption[]>([])
  const [passengers, setPassengers] = useState<PassengerCounts>({ adults: 1, children: 0, infants: 0 })
  const [cabinClass, setCabinClass] = useState<"economy" | "business" | "first">("economy")

  useEffect(() => {
    let isMounted = true

    fetch("/airports.json")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Unable to load airports"))))
      .then((data: Array<{ city: string; country: string; name: string; iata: string }>) => {
        if (!isMounted) return
        const mapped = data
          .filter((airport) => airport.iata)
          .map((airport) => ({
            city: airport.city,
            country: airport.country,
            name: airport.name,
            code: airport.iata,
          }))
        setAirports(mapped)
      })
      .catch(() => {
        // Silently ignore failures for now – pinned airports will remain available.
      })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    setLegs((previous) => {
      if (tripType === "multi-city") {
        if (previous.length >= 2) {
          return previous
        }
        const base = previous[0] ?? createEmptyLeg()
        return [base, createEmptyLeg()]
      }

      return [previous[0] ?? createEmptyLeg()]
    })

    if (tripType !== "round-trip") {
      setReturnDate("")
    }
  }, [tripType])

  const mergedAirports = useMemo(() => {
    const map: Map<string, AirportOption> = new Map()
    const combined = [...airports, ...PINNED_AIRPORTS]

    combined.forEach((airport) => {
      if (!map.has(airport.code)) {
        map.set(airport.code, airport)
      }
    })

    return Array.from(map.values())
  }, [airports])

  const mergedAirportMap = useMemo(() => {
    const map: Map<string, AirportOption> = new Map()
    mergedAirports.forEach((airport) => {
      map.set(airport.code, airport)
    })
    return map
  }, [mergedAirports])

  const getAirportSuggestions = useCallback(
    (query: string) => {
      const normalizedQuery = query.trim().toLowerCase()
      const tokens = normalizedQuery ? normalizedQuery.split(/[\s,\/\-–]+/).filter(Boolean) : []

      const pinned = PINNED_AIRPORTS.map((airport) => mergedAirportMap.get(airport.code) ?? airport)

      const matches = mergedAirports.filter((airport) => {
        if (tokens.length === 0) {
          return true
        }
        const haystack = `${airport.city} ${airport.country} ${airport.name} ${airport.code}`.toLowerCase()
        return tokens.every((token) => haystack.includes(token))
      })

      const sortedMatches = matches.sort((a, b) => a.city.localeCompare(b.city))
      const filteredMatches = sortedMatches.filter((airport) => !PINNED_CODES.has(airport.code))

      const pinnedMatches = tokens.length
        ? pinned.filter((airport) => {
            const haystack = `${airport.city} ${airport.country} ${airport.name} ${airport.code}`.toLowerCase()
            return tokens.every((token) => haystack.includes(token))
          })
        : pinned

      return [...pinnedMatches, ...filteredMatches].slice(0, 8)
    },
    [mergedAirportMap, mergedAirports]
  )

  const passengerSummary = useMemo(() => {
    const parts: string[] = []

    if (passengers.adults > 0) {
      parts.push(`${passengers.adults} adult${passengers.adults > 1 ? "s" : ""}`)
    }
    if (passengers.children > 0) {
      parts.push(`${passengers.children} child${passengers.children > 1 ? "ren" : ""}`)
    }
    if (passengers.infants > 0) {
      parts.push(`${passengers.infants} infant${passengers.infants > 1 ? "s" : ""}`)
    }

    const passengerLabel = parts.length > 0 ? parts.join(", ") : "Add passengers"

    const cabinLabel =
      cabinClass === "economy"
        ? "Economy"
        : cabinClass === "business"
        ? "Business"
        : "First"

    return `${passengerLabel}, ${cabinLabel}`
  }, [passengers, cabinClass])

  const tripTypeOptions: Array<{ value: TripType; label: string }> = [
    { value: "one-way", label: "One-way" },
    { value: "round-trip", label: "Round-trip" },
    { value: "multi-city", label: "Multi-city" },
  ]

  const tabs = [
    { id: "flights", label: "Flights", icon: FlightsIcon },
    { id: "hotels", label: "Hotels", icon: HotelsIcon },
    { id: "umrah", label: "Umrah", icon: UmrahIcon },
    { id: "packages", label: "Packages", icon: PackagesIcon },
  ]

  const addLeg = () => {
    setLegs((previous) => [...previous, createEmptyLeg()])
  }

  const removeLeg = (index: number) => {
    setLegs((previous) => {
      if (previous.length <= 2) {
        return previous
      }
      return previous.filter((_, legIndex) => legIndex !== index)
    })
  }

  const updateLeg = (index: number, payload: Partial<Omit<FlightLeg, "id">>) => {
    setLegs((previous) =>
      previous.map((leg, legIndex) => (legIndex === index ? { ...leg, ...payload } : leg))
    )
  }

  const swapPrimaryLegAirports = () => {
    setLegs((previous) => {
      if (previous.length === 0) {
        return previous
      }
      const [first, ...rest] = previous
      return [{ ...first, from: first.to, to: first.from }, ...rest]
    })
  }

  const renderSearchForm = () => {
    switch (activeTab) {
      case "flights":
        return (
          <div className="w-full space-y-4">
            <div className="flex flex-wrap gap-2">
              {tripTypeOptions.map((option) => {
                const isActive = tripType === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTripType(option.value)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? "border-orange-500 bg-orange-50 text-orange-600 shadow-sm"
                        : "border-gray-200 bg-white text-foreground hover:border-orange-300"
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>

            {tripType === "multi-city" ? (
              <div className="space-y-3">
                {legs.map((leg, index) => (
                  <div key={leg.id} className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 shadow-sm lg:flex-row">
                    <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                      <CityAutocompleteInput
                        value={leg.from}
                        onSelect={(airport) => updateLeg(index, { from: airport })}
                        placeholder="From"
                        getSuggestions={getAirportSuggestions}
                      />
                      <CityAutocompleteInput
                        value={leg.to}
                        onSelect={(airport) => updateLeg(index, { to: airport })}
                        placeholder="To"
                        getSuggestions={getAirportSuggestions}
                      />
                    </div>
                    <div className="flex items-stretch gap-3">
                      <div className="flex-1">
                        <label className="sr-only" htmlFor={`leg-${leg.id}-date`}>
                          Departure date
                        </label>
                        <input
                          id={`leg-${leg.id}-date`}
                          type="date"
                          value={leg.departureDate}
                          onChange={(event) => updateLeg(index, { departureDate: event.target.value })}
                          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                      {legs.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeLeg(index)}
                          className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 text-muted-foreground transition-colors hover:border-red-200 hover:text-red-500"
                          aria-label="Remove flight"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addLeg}
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-gray-300 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-orange-400 hover:text-orange-600"
                >
                  + Add flight
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative flex flex-col gap-3 sm:flex-row">
                  <CityAutocompleteInput
                    value={legs[0]?.from ?? null}
                    onSelect={(airport) => updateLeg(0, { from: airport })}
                    placeholder="From"
                    getSuggestions={getAirportSuggestions}
                  />
                  <button
                    type="button"
                    onClick={swapPrimaryLegAirports}
                    className="order-3 inline-flex items-center justify-center rounded-full border border-gray-200 bg-white p-2 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600 sm:absolute sm:left-1/2 sm:top-1/2 sm:z-10 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:transform sm:bg-white"
                    aria-label="Swap origin and destination"
                  >
                    <ArrowRightLeft className="h-4 w-4" />
                  </button>
                  <CityAutocompleteInput
                    value={legs[0]?.to ?? null}
                    onSelect={(airport) => updateLeg(0, { to: airport })}
                    placeholder="To"
                    getSuggestions={getAirportSuggestions}
                  />
                </div>
                <div className={`grid gap-3 ${tripType === "round-trip" ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                  <input
                    type="date"
                    value={legs[0]?.departureDate ?? ""}
                    onChange={(event) => updateLeg(0, { departureDate: event.target.value })}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  {tripType === "round-trip" && (
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(event) => setReturnDate(event.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  )}
                  <PassengerSelector
                    className="w-full"
                    counts={passengers}
                    onChange={setPassengers}
                    cabinClass={cabinClass}
                    onCabinClassChange={setCabinClass}
                    summary={passengerSummary}
                  />
                </div>
              </div>
            )}

            {tripType === "multi-city" && (
              <PassengerSelector
                className="w-full"
                counts={passengers}
                onChange={setPassengers}
                cabinClass={cabinClass}
                onCabinClassChange={setCabinClass}
                summary={passengerSummary}
              />
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                style={{ backgroundColor: "var(--orange)" }}
                className="w-full rounded-lg px-6 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:w-auto"
              >
                Search flights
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

type PassengerCounts = {
  adults: number
  children: number
  infants: number
}

type PassengerSelectorProps = {
  className?: string
  counts: PassengerCounts
  onChange: (counts: PassengerCounts) => void
  cabinClass: "economy" | "business" | "first"
  onCabinClassChange: (value: "economy" | "business" | "first") => void
  summary: string
}

function PassengerSelector({
  className,
  counts,
  onChange,
  cabinClass,
  onCabinClassChange,
  summary,
}: PassengerSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const adjustCount = (key: keyof PassengerCounts, delta: number, min: number) => {
    const currentValue = counts[key]
    const nextValue = Math.max(min, currentValue + delta)

    if (nextValue === currentValue) {
      return
    }

    if (key === "infants" && nextValue > counts.adults) {
      return
    }

    let updated: PassengerCounts = { ...counts, [key]: nextValue }

    if (key === "adults" && updated.infants > nextValue) {
      updated = { ...updated, infants: nextValue }
    }

    onChange(updated)
  }

  const categories: Array<{
    key: keyof PassengerCounts
    label: string
    description: string
    min: number
  }> = [
    { key: "adults", label: "Adults", description: "Age 18+", min: 1 },
    { key: "children", label: "Children", description: "Ages 2–11", min: 0 },
    { key: "infants", label: "Infants", description: "Under 2", min: 0 },
  ]

  const cabinOptions: Array<{ value: "economy" | "business" | "first"; label: string }> = [
    { value: "economy", label: "Economy" },
    { value: "business", label: "Business" },
    { value: "first", label: "First" },
  ]

  const displaySummary = summary || "Add passengers, Economy"

  return (
    <div ref={containerRef} className={className ? `relative ${className}` : "relative"}>
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${
          isOpen ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-200 bg-white text-foreground hover:border-orange-300"
        }`}
      >
        <span className="truncate">{displaySummary}</span>
        <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 z-30 mt-2 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
          <div className="space-y-4">
            {categories.map((category) => {
              const value = counts[category.key]
              return (
                <div key={category.key} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{category.label}</p>
                    <p className="text-xs text-muted-foreground">{category.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => adjustCount(category.key, -1, category.min)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-muted-foreground"
                      disabled={value <= category.min}
                      aria-label={`Decrease ${category.label.toLowerCase()}`}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-foreground">{value}</span>
                    <button
                      type="button"
                      onClick={() => adjustCount(category.key, 1, category.min)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600"
                      aria-label={`Increase ${category.label.toLowerCase()}`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}

            <div className="border-t border-gray-100 pt-4">
              <p className="text-sm font-semibold text-foreground">Cabin class</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {cabinOptions.map((option) => {
                  const isSelected = option.value === cabinClass
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onCabinClassChange(option.value)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                        isSelected
                          ? "border-orange-500 bg-orange-50 text-orange-600"
                          : "border-gray-200 bg-white text-foreground hover:border-orange-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

type CityAutocompleteInputProps = {
  value: AirportOption | null
  onSelect: (airport: AirportOption | null) => void
  placeholder: string
  getSuggestions: (query: string) => AirportOption[]
}

function CityAutocompleteInput({ value, onSelect, placeholder, getSuggestions }: CityAutocompleteInputProps) {
  const [inputValue, setInputValue] = useState(() => formatAirportDisplay(value))
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setInputValue(formatAirportDisplay(value))
  }, [value])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const suggestions = useMemo(() => getSuggestions(inputValue), [getSuggestions, inputValue])

  const handleSelect = (airport: AirportOption) => {
    onSelect(airport)
    setInputValue(formatAirportDisplay(airport))
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <input
        type="text"
        value={inputValue}
        onFocus={() => setIsOpen(true)}
        onChange={(event) => {
          const nextValue = event.target.value
          setInputValue(nextValue)
          setIsOpen(true)
          if (nextValue.trim() === "") {
            onSelect(null)
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsOpen(false)
            ;(event.target as HTMLInputElement).blur()
          }
        }}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
      {isOpen && (
        <div className="absolute left-0 right-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl">
          {suggestions.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {suggestions.map((airport) => (
                <li key={`${airport.code}-${airport.name}`}>
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleSelect(airport)}
                    className="flex w-full flex-col items-start gap-1 px-4 py-3 text-left hover:bg-orange-50"
                  >
                    <span className="text-sm font-semibold text-foreground">
                      {airport.city}, {airport.country} – {airport.code}
                    </span>
                    <span className="text-xs text-muted-foreground">{airport.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-muted-foreground">No matches found</div>
          )}
        </div>
      )}
    </div>
  )
}
