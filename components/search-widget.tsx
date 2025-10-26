"use client"

import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react"
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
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

type StaticOption = {
  value: string
  label: string
  description?: string
  keywords: string[]
}

type DateRangeValue = {
  start: string
  end: string
}

type RoomsGuestsCounts = {
  rooms: number
  adults: number
  children: number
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

const UMRAH_DEPARTURE_OPTIONS: StaticOption[] = PINNED_AIRPORTS.map((airport) => ({
  value: airport.code,
  label: `${airport.city}, ${airport.country} – ${airport.code}`,
  description: airport.name,
  keywords: [airport.city.toLowerCase(), airport.code.toLowerCase()],
}))

const TRAVEL_MONTH_OPTIONS: StaticOption[] = [
  { value: "october", label: "October", keywords: ["october", "oct"] },
  { value: "november", label: "November", keywords: ["november", "nov"] },
  { value: "december", label: "December", keywords: ["december", "dec"] },
]

const PACKAGE_DESTINATION_OPTIONS: StaticOption[] = [
  { value: "turkey", label: "Turkey", keywords: ["turkey", "ist", "istanbul"] },
  { value: "saudi-arabia", label: "Saudi Arabia", keywords: ["saudi", "arabia", "ksa", "riyadh"] },
  { value: "egypt", label: "Egypt", keywords: ["egypt", "cairo"] },
  { value: "tunisia", label: "Tunisia", keywords: ["tunisia", "tunis"] },
  { value: "qatar", label: "Qatar", keywords: ["qatar", "doh", "doha"] },
  { value: "uae", label: "United Arab Emirates", keywords: ["uae", "emirates", "dubai", "abu dhabi"] },
]

function formatAirportDisplay(airport: AirportOption | null) {
  if (!airport) return ""
  return `${airport.city}, ${airport.country} – ${airport.code}`
}

function startOfDay(date: Date) {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

function addDays(date: Date, amount: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

function addMonths(date: Date, amount: number) {
  const next = new Date(date)
  next.setMonth(next.getMonth() + amount)
  return next
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function endOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

function formatISODate(date: Date) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, "0")
  const day = `${date.getDate()}`.padStart(2, "0")
  return `${year}-${month}-${day}`
}

function parseISODate(value: string) {
  if (!value) return null
  const [year, month, day] = value.split("-").map((part) => Number.parseInt(part, 10))
  if (!year || !month || !day) return null
  const date = new Date(year, month - 1, day)
  if (Number.isNaN(date.getTime())) {
    return null
  }
  return date
}

function isSameDay(left: Date | null, right: Date | null) {
  if (!left || !right) return false
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  )
}

function isBeforeDay(left: Date, right: Date) {
  return startOfDay(left).getTime() < startOfDay(right).getTime()
}

function isBeforeMonth(left: Date, right: Date) {
  if (left.getFullYear() < right.getFullYear()) return true
  if (left.getFullYear() > right.getFullYear()) return false
  return left.getMonth() < right.getMonth()
}

function differenceInDays(later: Date, earlier: Date) {
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.round((startOfDay(later).getTime() - startOfDay(earlier).getTime()) / msPerDay)
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function formatDateRangeLabel(range: DateRangeValue) {
  const checkInDate = parseISODate(range.start)
  const checkOutDate = parseISODate(range.end)
  if (!checkInDate || !checkOutDate) {
    return ""
  }

  const weekdayFormatter = new Intl.DateTimeFormat(undefined, { weekday: "short" })
  const monthDayFormatter = new Intl.DateTimeFormat(undefined, { month: "2-digit", day: "2-digit" })

  return `${weekdayFormatter.format(checkInDate)} ${monthDayFormatter.format(checkInDate)} – ${weekdayFormatter.format(checkOutDate)} ${monthDayFormatter.format(checkOutDate)}`
}

function renderHighlightedText(text: string, tokens: string[]) {
  if (!tokens.length) {
    return text
  }

  const pattern = tokens.map((token) => escapeRegExp(token)).join("|")
  if (!pattern) {
    return text
  }

  const regex = new RegExp(`(${pattern})`, "gi")

  return text.split(regex).map((segment, index) => {
    if (!segment) {
      return null
    }

    const isMatch = tokens.some((token) => segment.toLowerCase() === token.toLowerCase())

    if (isMatch) {
      return (
        <span key={`${segment}-${index}`} className="font-semibold text-orange-600">
          {segment}
        </span>
      )
    }

    return (
      <span key={`${segment}-${index}`}>{segment}</span>
    )
  })
}

function computeAirportMatchScore(airport: AirportOption, tokens: string[]) {
  if (tokens.length === 0) {
    return 0
  }

  const fields = [airport.city, airport.country, airport.name ?? "", airport.code].map((field) => field.toLowerCase())
  let totalScore = 0

  for (const token of tokens) {
    const lowerToken = token.toLowerCase()
    let bestScore = Number.POSITIVE_INFINITY

    for (const field of fields) {
      if (!field) continue
      const index = field.indexOf(lowerToken)
      if (index === -1) {
        continue
      }

      let score = index
      if (index === 0) {
        score -= 2
      } else {
        const previousChar = field[index - 1]
        if (previousChar === " " || previousChar === "-" || previousChar === "(") {
          score -= 1
        }
      }

      if (field === airport.code.toLowerCase()) {
        score -= 3
      }

      bestScore = Math.min(bestScore, Math.max(score, 0))
    }

    if (!Number.isFinite(bestScore)) {
      return Number.POSITIVE_INFINITY
    }

    totalScore += bestScore
  }

  return totalScore
}

type PopoverPosition = {
  top: number
  left: number
  width: number
}

type PopoverOptions = {
  minWidth?: number
  preferredWidth?: number
}

function usePopoverPosition(isOpen: boolean, triggerRef: RefObject<HTMLElement | null>, options?: PopoverOptions) {
  const [position, setPosition] = useState<PopoverPosition | null>(null)
  const minWidth = options?.minWidth ?? 0
  const preferredWidth = options?.preferredWidth

  useLayoutEffect(() => {
    if (!isOpen || !triggerRef.current) {
      setPosition(null)
      return
    }

    const updatePosition = () => {
      const trigger = triggerRef.current
      if (!trigger) {
        return
      }

      const rect = trigger.getBoundingClientRect()
      const viewportWidth = window.innerWidth
      const horizontalMargin = 16
      const targetWidth = Math.max(
        rect.width,
        minWidth,
        preferredWidth ?? 0
      )
      const width = Math.min(targetWidth, viewportWidth - horizontalMargin * 2)
      const maxLeft = Math.max(horizontalMargin, viewportWidth - width - horizontalMargin)
      const left = Math.min(Math.max(rect.left, horizontalMargin), maxLeft)

      setPosition({
        top: rect.bottom + 8,
        left,
        width,
      })
    }

    updatePosition()

    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)

    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
    }
  }, [isOpen, minWidth, preferredWidth, triggerRef])

  return position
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
  const [flightDateRange, setFlightDateRange] = useState<DateRangeValue>({ start: "", end: "" })
  const [airports, setAirports] = useState<AirportOption[]>([])
  const [passengers, setPassengers] = useState<PassengerCounts>({ adults: 1, children: 0, infants: 0 })
  const [cabinClass, setCabinClass] = useState<"economy" | "business" | "first">("economy")
  const [hotelDestination, setHotelDestination] = useState<AirportOption | null>(null)
  const [hotelDateRange, setHotelDateRange] = useState<DateRangeValue>(() => {
    const today = startOfDay(new Date())
    const tomorrow = addDays(today, 1)
    return { start: formatISODate(today), end: formatISODate(tomorrow) }
  })
  const [roomsGuests, setRoomsGuests] = useState<RoomsGuestsCounts>({ rooms: 1, adults: 2, children: 0 })
  const [umrahDepartureCity, setUmrahDepartureCity] = useState<StaticOption | null>(null)
  const [umrahTravelMonth, setUmrahTravelMonth] = useState<StaticOption | null>(null)
  const [packageDestination, setPackageDestination] = useState<StaticOption | null>(null)
  const [packageTravelMonth, setPackageTravelMonth] = useState<StaticOption | null>(null)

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
      setFlightDateRange((previous) => (previous.end ? { ...previous, end: "" } : previous))
    }
  }, [tripType])

  useEffect(() => {
    if (tripType === "multi-city") {
      return
    }

    const start = legs[0]?.departureDate ?? ""
    setFlightDateRange((previous) => {
      if (previous.start === start) {
        return previous
      }
      return { ...previous, start }
    })
  }, [legs, tripType])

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

        const haystack = `${airport.city} ${airport.country} ${airport.name ?? ""} ${airport.code}`.toLowerCase()
        return tokens.every((token) => haystack.includes(token))
      })

      const scoredMatches = matches.map((airport) => ({
        airport,
        score: computeAirportMatchScore(airport, tokens),
      }))

      const filteredMatches = scoredMatches
        .filter(({ airport }) => !PINNED_CODES.has(airport.code))
        .sort((a, b) => {
          if (a.score === b.score) {
            return a.airport.city.localeCompare(b.airport.city)
          }
          return a.score - b.score
        })
        .map(({ airport }) => airport)

      const pinnedMatches = tokens.length
        ? pinned
            .map((airport) => ({ airport, score: computeAirportMatchScore(airport, tokens) }))
            .filter(({ score }) => Number.isFinite(score))
            .sort((a, b) => {
              if (a.score === b.score) {
                return a.airport.city.localeCompare(b.airport.city)
              }
              return a.score - b.score
            })
            .map(({ airport }) => airport)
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

  const roomsGuestsSummary = useMemo(() => {
    const guestCount = roomsGuests.adults + roomsGuests.children
    const roomLabel = `${roomsGuests.rooms} room${roomsGuests.rooms > 1 ? "s" : ""}`
    const guestLabel = `${guestCount} guest${guestCount !== 1 ? "s" : ""}`
    return `${roomLabel}, ${guestLabel}`
  }, [roomsGuests])

  const isHotelSearchReady = useMemo(() => {
    return Boolean(hotelDestination && hotelDateRange.start && hotelDateRange.end)
  }, [hotelDateRange.end, hotelDateRange.start, hotelDestination])

  const handleHotelSearch = useCallback(() => {
    if (!hotelDestination || !hotelDateRange.start || !hotelDateRange.end) {
      return
    }

    const payload = {
      destination: hotelDestination,
      checkIn: hotelDateRange.start,
      checkOut: hotelDateRange.end,
      rooms: roomsGuests.rooms,
      adults: roomsGuests.adults,
      children: roomsGuests.children,
      totalGuests: roomsGuests.adults + roomsGuests.children,
    }

    console.log("Hotel search", payload)
  }, [hotelDateRange.end, hotelDateRange.start, hotelDestination, roomsGuests])

  const isUmrahSearchReady = useMemo(() => {
    return Boolean(umrahDepartureCity && umrahTravelMonth)
  }, [umrahDepartureCity, umrahTravelMonth])

  const handleUmrahSearch = useCallback(() => {
    if (!umrahDepartureCity || !umrahTravelMonth) {
      return
    }

    const payload = {
      departureCity: umrahDepartureCity.value,
      departureLabel: umrahDepartureCity.label,
      travelMonth: umrahTravelMonth.value,
    }

    console.log("Umrah search", payload)
  }, [umrahDepartureCity, umrahTravelMonth])

  const isPackageSearchReady = useMemo(() => {
    return Boolean(packageDestination && packageTravelMonth)
  }, [packageDestination, packageTravelMonth])

  const handlePackageSearch = useCallback(() => {
    if (!packageDestination || !packageTravelMonth) {
      return
    }

    const payload = {
      destination: packageDestination.value,
      destinationLabel: packageDestination.label,
      travelMonth: packageTravelMonth.value,
    }

    console.log("Package search", payload)
  }, [packageDestination, packageTravelMonth])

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

  const handlePrimaryFlightDatesChange = (range: DateRangeValue) => {
    const normalized = tripType === "round-trip" ? range : { start: range.start, end: "" }
    setFlightDateRange(normalized)
    updateLeg(0, { departureDate: normalized.start })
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
                        <DatePickerInput
                          value={{ start: leg.departureDate, end: "" }}
                          onChange={(next) => updateLeg(index, { departureDate: next.start })}
                          mode="single"
                          placeholder="Departure date"
                          ariaLabel="Departure date"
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
                <div className="grid gap-3 sm:grid-cols-2">
                  <DatePickerInput
                    value={flightDateRange}
                    onChange={handlePrimaryFlightDatesChange}
                    mode={tripType === "round-trip" ? "range" : "single"}
                    placeholder={tripType === "round-trip" ? "Select travel dates" : "Select departure date"}
                    ariaLabel={tripType === "round-trip" ? "Flight travel dates" : "Flight departure date"}
                  />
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
          <div className="w-full space-y-3">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex-1 min-w-0">
                <CityAutocompleteInput
                  value={hotelDestination}
                  onSelect={setHotelDestination}
                  placeholder="Enter a city, hotel, airport, address or landmark"
                  getSuggestions={getAirportSuggestions}
                  ariaLabel="Destination"
                />
              </div>
              <div className="flex-1 min-w-0">
                <DatePickerInput
                  value={hotelDateRange}
                  onChange={setHotelDateRange}
                  mode="range"
                  ariaLabel="Hotel stay dates"
                />
              </div>
              <div className="flex-1 min-w-0">
                <RoomsGuestsSelector
                  value={roomsGuests}
                  onChange={setRoomsGuests}
                  summary={roomsGuestsSummary}
                />
              </div>
              <button
                type="button"
                onClick={handleHotelSearch}
                disabled={!isHotelSearchReady}
                style={{ backgroundColor: "var(--orange)" }}
                className="w-full rounded-lg px-6 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
              >
                Search hotels
              </button>
            </div>
          </div>
        )

      case "umrah":
        return (
          <div className="w-full">
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
              <div className="flex-1">
                <StaticSelectInput
                  value={umrahDepartureCity}
                  onSelect={setUmrahDepartureCity}
                  placeholder="Departure City"
                  options={UMRAH_DEPARTURE_OPTIONS}
                  ariaLabel="Departure city"
                />
              </div>
              <div className="flex-1">
                <StaticSelectInput
                  value={umrahTravelMonth}
                  onSelect={setUmrahTravelMonth}
                  placeholder="Travel Month"
                  options={TRAVEL_MONTH_OPTIONS}
                  ariaLabel="Travel month"
                />
              </div>
              <button
                type="button"
                onClick={handleUmrahSearch}
                disabled={!isUmrahSearchReady}
                style={{ backgroundColor: "var(--orange)" }}
                className="w-full rounded-lg px-6 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
              >
                Search Umrah Packages
              </button>
            </div>
          </div>
        )

      case "packages":
        return (
          <div className="w-full">
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
              <div className="flex-1">
                <StaticSelectInput
                  value={packageDestination}
                  onSelect={setPackageDestination}
                  placeholder="Destination"
                  options={PACKAGE_DESTINATION_OPTIONS}
                  ariaLabel="Package destination"
                />
              </div>
              <div className="flex-1">
                <StaticSelectInput
                  value={packageTravelMonth}
                  onSelect={setPackageTravelMonth}
                  placeholder="Travel Month"
                  options={TRAVEL_MONTH_OPTIONS}
                  ariaLabel="Travel month"
                />
              </div>
              <button
                type="button"
                onClick={handlePackageSearch}
                disabled={!isPackageSearchReady}
                style={{ backgroundColor: "var(--orange)" }}
                className="w-full rounded-lg px-6 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
              >
                Search Packages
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

type RoomsGuestsSelectorProps = {
  value: RoomsGuestsCounts
  onChange: (value: RoomsGuestsCounts) => void
  summary: string
}

type DatePickerInputProps = {
  value: DateRangeValue
  onChange: (value: DateRangeValue) => void
  mode?: "range" | "single"
  placeholder?: string
  doneLabel?: string
  formatDisplayValue?: (value: DateRangeValue) => string
  ariaLabel?: string
}

function RoomsGuestsSelector({ value, onChange, summary }: RoomsGuestsSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const position = usePopoverPosition(isOpen, triggerRef, { minWidth: 280 })

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setIsOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const adjust = (key: keyof RoomsGuestsCounts, delta: number, min: number, max: number) => {
    const currentValue = value[key]
    const nextValue = Math.min(Math.max(currentValue + delta, min), max)
    if (nextValue === currentValue) {
      return
    }

    const updated: RoomsGuestsCounts = { ...value, [key]: nextValue }
    if (key === "adults" && updated.adults < 1) {
      updated.adults = 1
    }
    onChange(updated)
  }

  const rows: Array<{
    key: keyof RoomsGuestsCounts
    label: string
    description: string
    min: number
    max: number
  }> = [
    { key: "rooms", label: "Rooms", description: "", min: 1, max: 9 },
    { key: "adults", label: "Adults", description: "Age 18+", min: 1, max: 9 },
    { key: "children", label: "Children", description: "Age 0–17", min: 0, max: 9 },
  ]

  const displaySummary = summary || "1 room, 2 guests"

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${
          isOpen ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-200 bg-white text-foreground hover:border-orange-300"
        }`}
      >
        <span className="truncate">{displaySummary}</span>
        <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`} />
      </button>

      {isOpen && position &&
        createPortal(
          <>
            <div className="fixed inset-0 z-[9998]" onClick={() => setIsOpen(false)} />
            <div
              className="fixed z-[9999]"
              style={{ top: position.top, left: position.left, width: position.width }}
            >
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xl">
                <div className="space-y-4">
                  {rows.map((row) => {
                    const valueForRow = value[row.key]
                    return (
                      <div key={row.key} className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-foreground">{row.label}</p>
                          {row.description && (
                            <p className="text-xs text-muted-foreground">{row.description}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => adjust(row.key, -1, row.min, row.max)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-muted-foreground"
                            disabled={valueForRow <= row.min}
                            aria-label={`Decrease ${row.label.toLowerCase()}`}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-foreground">{valueForRow}</span>
                          <button
                            type="button"
                            onClick={() => adjust(row.key, 1, row.min, row.max)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600"
                            aria-label={`Increase ${row.label.toLowerCase()}`}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-sm text-muted-foreground">{displaySummary}</span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    style={{ backgroundColor: "var(--orange)" }}
                    className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  )
}

function DatePickerInput({
  value,
  onChange,
  mode = "range",
  placeholder,
  doneLabel = "Done",
  formatDisplayValue,
  ariaLabel,
}: DatePickerInputProps) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const position = usePopoverPosition(
    isOpen,
    triggerRef,
    mode === "range" ? { minWidth: 320, preferredWidth: 560 } : { minWidth: 280, preferredWidth: 320 }
  )
  const dayRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const today = useMemo(() => startOfDay(new Date()), [])
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const start = parseISODate(value.start)
    return startOfMonth(start ?? today)
  })
  const [pendingStart, setPendingStart] = useState<string | null>(null)
  const [hoverDate, setHoverDate] = useState<string | null>(null)
  const [activeDate, setActiveDate] = useState<string>(value.start)

  useEffect(() => {
    const start = parseISODate(value.start)
    if (start) {
      const monthStart = startOfMonth(start)
      setVisibleMonth((current) => {
        const endMonth = addMonths(current, 1)
        if (isBeforeMonth(monthStart, current) || isBeforeMonth(endMonth, monthStart)) {
          return monthStart
        }
        return current
      })
      setActiveDate(value.start)
    }
  }, [value.start])

  useEffect(() => {
    if (!isOpen) {
      setPendingStart(null)
      setHoverDate(null)
      return
    }

    setPendingStart(null)
    setHoverDate(null)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setIsOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const monthFormatter = useMemo(
    () => new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }),
    []
  )
  const weekDayFormatter = useMemo(
    () => new Intl.DateTimeFormat(undefined, { weekday: "short" }),
    []
  )
  const singleDateFormatter = useMemo(
    () => new Intl.DateTimeFormat(undefined, { weekday: "short", month: "2-digit", day: "2-digit" }),
    []
  )
  const weekDayLabels = useMemo(() => {
    const base = new Date(Date.UTC(2023, 0, 1))
    return Array.from({ length: 7 }, (_, index) => weekDayFormatter.format(addDays(base, index)))
  }, [weekDayFormatter])

  const months = useMemo(() => {
    const firstMonth = startOfMonth(visibleMonth)
    const secondMonth = startOfMonth(addMonths(visibleMonth, 1))
    return [firstMonth, secondMonth]
  }, [visibleMonth])

  const calendarMonths = useMemo(() => {
    return months.map((month) => {
      const start = startOfMonth(month)
      const end = endOfMonth(month)
      const startWeekday = start.getDay()
      const days: Array<
        | { type: "placeholder"; key: string }
        | {
            type: "day"
            date: Date
            iso: string
            label: number
            disabled: boolean
            isToday: boolean
          }
      > = []

      for (let index = 0; index < startWeekday; index += 1) {
        days.push({ type: "placeholder", key: `${month.getTime()}-placeholder-${index}` })
      }

      for (let day = 1; day <= end.getDate(); day += 1) {
        const currentDate = new Date(month.getFullYear(), month.getMonth(), day)
        const iso = formatISODate(currentDate)
        const disabled = isBeforeDay(currentDate, today)
        const isToday = isSameDay(currentDate, today)
        days.push({
          type: "day",
          date: currentDate,
          iso,
          label: day,
          disabled,
          isToday,
        })
      }

      return {
        key: `${month.getFullYear()}-${month.getMonth()}`,
        month,
        label: monthFormatter.format(month),
        days,
      }
    })
  }, [monthFormatter, months, today])

  const focusDay = useCallback(
    (iso: string) => {
      const node = dayRefs.current.get(iso)
      if (node) {
        node.focus()
      }
    },
    []
  )

  useEffect(() => {
    if (!isOpen) {
      return
    }
    const initial = pendingStart ?? activeDate ?? value.start
    if (initial) {
      focusDay(initial)
    }
  }, [activeDate, focusDay, isOpen, pendingStart, value.start])

  const registerDayRef = useCallback((iso: string, node: HTMLButtonElement | null) => {
    if (!node) {
      dayRefs.current.delete(iso)
    } else {
      dayRefs.current.set(iso, node)
    }
  }, [])

  const committedStart = parseISODate(value.start)
  const committedEnd = parseISODate(value.end)
  const pendingStartDate = pendingStart ? parseISODate(pendingStart) : null
  const hoverDateObj = hoverDate ? parseISODate(hoverDate) : null

  let highlightStart: Date | null = null
  let highlightEnd: Date | null = null
  let nights = 0

  if (mode === "range") {
    highlightStart = pendingStartDate ?? committedStart
    if (pendingStartDate && hoverDateObj && !isBeforeDay(hoverDateObj, pendingStartDate)) {
      highlightEnd = hoverDateObj
      nights = differenceInDays(hoverDateObj, pendingStartDate)
    } else if (!pendingStartDate && committedStart && committedEnd) {
      highlightEnd = committedEnd
      nights = Math.max(0, differenceInDays(committedEnd, committedStart))
    }
  } else {
    highlightStart = committedStart
  }

  const handleSelectDate = (date: Date) => {
    const iso = formatISODate(date)

    if (mode === "single") {
      onChange({ start: iso, end: "" })
      setPendingStart(null)
      setHoverDate(null)
      setIsOpen(false)
      setActiveDate(iso)
      return
    }

    if (!pendingStart) {
      setPendingStart(iso)
      setActiveDate(iso)
      return
    }

    const startDate = parseISODate(pendingStart)
    if (!startDate) {
      setPendingStart(iso)
      setActiveDate(iso)
      return
    }

    if (!isBeforeDay(startDate, date)) {
      setPendingStart(iso)
      setActiveDate(iso)
      return
    }

    onChange({ start: pendingStart, end: iso })
    setPendingStart(null)
    setHoverDate(null)
    setIsOpen(false)
    setActiveDate(iso)
  }

  const moveFocus = (currentDate: Date, delta: number) => {
    let nextDate = addDays(currentDate, delta)
    const maxIterations = 370
    let iterations = 0

    while (iterations < maxIterations) {
      if (!isBeforeDay(nextDate, today)) {
        const iso = formatISODate(nextDate)
        setVisibleMonth((current) => {
          const candidateStart = startOfMonth(nextDate)
          const endMonth = addMonths(current, 1)
          if (isBeforeMonth(candidateStart, current) || isBeforeMonth(endMonth, candidateStart)) {
            return candidateStart
          }
          return current
        })
        setActiveDate(iso)
        focusDay(iso)
        return
      }
      nextDate = addDays(nextDate, delta > 0 ? 1 : -1)
      iterations += 1
    }
  }

  const handleDayKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    day: { iso: string; date: Date; disabled: boolean }
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      moveFocus(day.date, 1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      moveFocus(day.date, -1)
    } else if (event.key === "ArrowDown") {
      event.preventDefault()
      moveFocus(day.date, 7)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      moveFocus(day.date, -7)
    } else if (event.key === "Enter" || event.key === " " || event.key === "Space") {
      event.preventDefault()
      if (!day.disabled) {
        handleSelectDate(day.date)
      }
    } else if (event.key === "Escape") {
      event.preventDefault()
      setIsOpen(false)
    }
  }

  const prevMonth = addMonths(visibleMonth, -1)
  const earliestMonth = startOfMonth(today)
  const canGoPrev = !isBeforeMonth(prevMonth, earliestMonth)

  const placeholderText = placeholder ?? (mode === "range" ? "Select dates" : "Select date")
  const singleDisplay = useMemo(() => {
    if (mode !== "single") {
      return ""
    }
    const start = parseISODate(value.start)
    return start ? singleDateFormatter.format(start) : ""
  }, [mode, singleDateFormatter, value.start])

  const displayValueRaw = formatDisplayValue
    ? formatDisplayValue(value)
    : mode === "range"
      ? formatDateRangeLabel(value)
      : singleDisplay

  const displayValue = displayValueRaw || placeholderText
  const nightsLabel =
    mode === "range"
      ? nights > 0
        ? `${nights} night${nights > 1 ? "s" : ""}`
        : placeholderText
      : singleDisplay || placeholderText

  const showDoneButton = mode === "range"

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={ariaLabel ?? placeholderText}
        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${
          isOpen ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-200 bg-white text-foreground hover:border-orange-300"
        }`}
      >
        <span className="truncate">{displayValue}</span>
        <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`} />
      </button>

      {isOpen && position &&
        createPortal(
          <>
            <div className="fixed inset-0 z-[9998]" onClick={() => setIsOpen(false)} />
            <div
              className="fixed z-[9999]"
              style={{ top: position.top, left: position.left, width: position.width }}
            >
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xl">
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (canGoPrev) {
                        setVisibleMonth((current) => addMonths(current, -1))
                      }
                    }}
                    disabled={!canGoPrev}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-muted-foreground"
                    aria-label="Previous month"
                  >
                    <ChevronDown className="h-4 w-4 rotate-90" />
                  </button>
                  <p className="flex-1 text-center text-sm font-semibold text-foreground">
                    {monthFormatter.format(months[0])}
                    <span className="hidden sm:inline"> &mdash; {monthFormatter.format(months[1])}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setVisibleMonth((current) => addMonths(current, 1))}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-muted-foreground transition-colors hover:border-orange-300 hover:text-orange-600"
                    aria-label="Next month"
                  >
                    <ChevronDown className="h-4 w-4 -rotate-90" />
                  </button>
                </div>

                <div
                  className="mt-4 grid gap-6 sm:grid-cols-2"
                  onMouseLeave={() => {
                    if (mode === "range") {
                      setHoverDate(null)
                    }
                  }}
                >
                  {calendarMonths.map((monthData, index) => (
                    <div key={monthData.key} className={index === 1 ? "hidden sm:block" : "block"}>
                      <p className="text-sm font-semibold text-foreground sm:hidden">
                        {monthFormatter.format(monthData.month)}
                      </p>
                      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
                        {weekDayLabels.map((label) => (
                          <span key={`${monthData.key}-${label}`}>{label}</span>
                        ))}
                      </div>
                      <div className="mt-2 grid grid-cols-7 gap-1 text-sm">
                        {monthData.days.map((day) => {
                          if (day.type === "placeholder") {
                            return <span key={day.key} className="h-9 w-9" />
                          }

                          const isSelectedStart = highlightStart ? isSameDay(day.date, highlightStart) : false
                          const committedEndDate = pendingStart ? null : committedEnd
                          const selectedEndReference =
                            mode === "range"
                              ? pendingStart
                                ? highlightEnd
                                : committedEndDate
                              : null
                          const isSelectedEnd = selectedEndReference ? isSameDay(day.date, selectedEndReference) : false

                          let isWithinRange = false
                          if (mode === "range" && highlightStart && highlightEnd && !isBeforeDay(highlightEnd, highlightStart)) {
                            const afterStart = !isBeforeDay(day.date, highlightStart)
                            const beforeEnd = !isBeforeDay(highlightEnd, day.date)
                            isWithinRange = afterStart && beforeEnd
                          } else if (
                            mode === "range" &&
                            !pendingStart &&
                            committedStart &&
                            committedEnd
                          ) {
                            const afterStart = !isBeforeDay(day.date, committedStart)
                            const beforeEnd = !isBeforeDay(committedEnd, day.date)
                            isWithinRange = afterStart && beforeEnd
                          }

                          const classes = [
                            "flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors",
                          ]

                          if (day.disabled) {
                            classes.push("cursor-not-allowed text-muted-foreground opacity-40")
                          } else if (isSelectedStart || isSelectedEnd) {
                            classes.push("bg-orange-500 text-white shadow-sm")
                          } else if (isWithinRange) {
                            classes.push("bg-orange-100 text-orange-700")
                          } else if (day.isToday) {
                            classes.push("border border-dashed border-orange-300 text-orange-600")
                          } else {
                            classes.push("text-foreground hover:bg-orange-50")
                          }

                          const iso = day.iso
                          const tabIndex = activeDate === iso ? 0 : -1

                          return (
                            <button
                              key={iso}
                              ref={(node) => registerDayRef(iso, node)}
                              type="button"
                              className={classes.join(" ")}
                              onClick={() => !day.disabled && handleSelectDate(day.date)}
                              onMouseEnter={() => {
                                if (mode === "range" && pendingStart && !day.disabled) {
                                  setHoverDate(iso)
                                }
                              }}
                              onFocus={() => {
                                setActiveDate(iso)
                                if (mode === "range" && pendingStart && !day.disabled) {
                                  setHoverDate(iso)
                                }
                              }}
                              onKeyDown={(event) => handleDayKeyDown(event, { iso, date: day.date, disabled: day.disabled })}
                              disabled={day.disabled}
                              tabIndex={tabIndex}
                              aria-pressed={isSelectedStart || isSelectedEnd}
                            >
                              {day.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-sm text-muted-foreground">{nightsLabel}</span>
                  {showDoneButton && (
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      style={{ backgroundColor: "var(--orange)" }}
                      className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {doneLabel}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  )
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
        <div className="absolute left-0 right-0 z-50 mt-2 rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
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
  ariaLabel?: string
}

type StaticSelectInputProps = {
  value: StaticOption | null
  onSelect: (option: StaticOption | null) => void
  placeholder: string
  options: StaticOption[]
  ariaLabel?: string
  className?: string
}

function StaticSelectInput({
  value,
  onSelect,
  placeholder,
  options,
  ariaLabel,
  className,
}: StaticSelectInputProps) {
  const [displayValue, setDisplayValue] = useState(value?.label ?? "")
  const [filterValue, setFilterValue] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const listboxId = useId()
  const position = usePopoverPosition(isOpen, containerRef, { minWidth: 260 })

  useEffect(() => {
    setDisplayValue(value?.label ?? "")
    if (!isOpen) {
      setFilterValue("")
    }
  }, [isOpen, value])

  useEffect(() => {
    if (!isOpen) {
      setActiveIndex(-1)
      return
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
        inputRef.current?.blur()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen])

  const tokens = useMemo(
    () =>
      filterValue
        .trim()
        .toLowerCase()
        .split(/[\s,\/\-–]+/)
        .filter(Boolean),
    [filterValue]
  )

  const filteredOptions = useMemo(() => {
    if (tokens.length === 0) {
      return options
    }

    return options.filter((option) => {
      const label = option.label.toLowerCase()
      const description = option.description?.toLowerCase() ?? ""
      return tokens.every((token) => {
        if (label.includes(token) || description.includes(token)) {
          return true
        }

        return option.keywords.some((keyword) => keyword.toLowerCase().includes(token))
      })
    })
  }, [options, tokens])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    setActiveIndex((previous) => {
      if (previous >= 0 && previous < filteredOptions.length) {
        return previous
      }
      return filteredOptions.length > 0 ? 0 : -1
    })
  }, [filteredOptions, isOpen])

  const handleSelect = useCallback(
    (option: StaticOption) => {
      setDisplayValue(option.label)
      setFilterValue("")
      onSelect(option)
      setIsOpen(false)
    },
    [onSelect]
  )

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((previous) => {
        const nextIndex = previous + 1
        if (nextIndex >= filteredOptions.length) {
          return filteredOptions.length > 0 ? 0 : -1
        }
        return nextIndex
      })
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((previous) => {
        const nextIndex = previous - 1
        if (nextIndex < 0) {
          return filteredOptions.length > 0 ? filteredOptions.length - 1 : -1
        }
        return nextIndex
      })
    } else if (event.key === "Enter") {
      if (isOpen && activeIndex >= 0 && activeIndex < filteredOptions.length) {
        event.preventDefault()
        handleSelect(filteredOptions[activeIndex])
      }
    }
  }

  return (
    <div ref={containerRef} className={className ?? "w-full"}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-activedescendant={isOpen && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined}
          aria-autocomplete="list"
          aria-label={ariaLabel}
          value={displayValue}
          placeholder={placeholder}
          onFocus={() => {
            setIsOpen(true)
            setFilterValue("")
            setActiveIndex(-1)
          }}
          onClick={() => {
            setIsOpen(true)
          }}
          onChange={(event) => {
            const nextValue = event.target.value
            setDisplayValue(nextValue)
            setFilterValue(nextValue)
            setIsOpen(true)
            setActiveIndex(-1)

            if (nextValue.trim() === "") {
              onSelect(null)
            }
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          className={`w-full rounded-lg border px-4 py-3 pr-10 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 ${
            isOpen ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-200 bg-white text-foreground"
          } placeholder:text-muted-foreground`}
        />
        <ChevronDown className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-transform ${isOpen ? "rotate-180 text-orange-500" : "text-muted-foreground"}`} />
      </div>

      {isOpen && position &&
        createPortal(
          <>
            <div className="fixed inset-0 z-[9998]" onClick={() => setIsOpen(false)} />
            <div className="fixed z-[9999]" style={{ top: position.top, left: position.left, width: position.width }}>
              <div className="max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-2xl">
                {filteredOptions.length > 0 ? (
                  <ul className="divide-y divide-gray-100" role="listbox" id={listboxId}>
                    {filteredOptions.map((option, index) => {
                      const isActive = index === activeIndex
                      return (
                        <li key={option.value}>
                          <button
                            type="button"
                            role="option"
                            id={`${listboxId}-option-${index}`}
                            aria-selected={isActive}
                            onPointerDown={(event) => {
                              event.preventDefault()
                              handleSelect(option)
                            }}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={(event) => {
                              if (event.detail === 0) {
                                handleSelect(option)
                              }
                            }}
                            className={`flex w-full flex-col items-start gap-1 px-4 py-3 text-left transition-colors ${
                              isActive ? "bg-orange-50" : "hover:bg-orange-50"
                            }`}
                          >
                            <span className="text-sm font-semibold text-foreground">
                              {renderHighlightedText(option.label, tokens)}
                            </span>
                            {option.description && (
                              <span className="text-xs text-muted-foreground">
                                {renderHighlightedText(option.description, tokens)}
                              </span>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <div className="px-4 py-3 text-sm text-muted-foreground">No matches found</div>
                )}
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  )
}

function CityAutocompleteInput({ value, onSelect, placeholder, getSuggestions, ariaLabel }: CityAutocompleteInputProps) {
  const [inputValue, setInputValue] = useState(() => formatAirportDisplay(value))
  const [debouncedValue, setDebouncedValue] = useState(() => formatAirportDisplay(value))
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const listboxId = useId()

  useEffect(() => {
    const nextDisplay = formatAirportDisplay(value)
    setInputValue(nextDisplay)
    setDebouncedValue(nextDisplay)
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

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      setDebouncedValue(inputValue)
    }, 250)

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [inputValue])

  const suggestions = useMemo(() => getSuggestions(debouncedValue), [debouncedValue, getSuggestions])

  useEffect(() => {
    if (isOpen && suggestions.length > 0) {
      setActiveIndex((previous) => {
        if (previous >= 0 && previous < suggestions.length) {
          return previous
        }
        return 0
      })
    } else {
      setActiveIndex(-1)
    }
  }, [isOpen, suggestions.length])

  const tokens = useMemo(
    () =>
      debouncedValue
        .trim()
        .toLowerCase()
        .split(/[\s,\/\-–]+/)
        .filter(Boolean),
    [debouncedValue]
  )

  const handleSelect = (airport: AirportOption) => {
    onSelect(airport)
    const display = formatAirportDisplay(airport)
    setInputValue(display)
    setDebouncedValue(display)
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((previous) => {
        const nextIndex = previous + 1
        if (nextIndex >= suggestions.length) {
          return suggestions.length > 0 ? 0 : -1
        }
        return nextIndex
      })
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((previous) => {
        const nextIndex = previous - 1
        if (nextIndex < 0) {
          return suggestions.length > 0 ? suggestions.length - 1 : -1
        }
        return nextIndex
      })
    } else if (event.key === "Enter") {
      if (isOpen && activeIndex >= 0 && activeIndex < suggestions.length) {
        event.preventDefault()
        handleSelect(suggestions[activeIndex])
      }
    } else if (event.key === "Escape") {
      if (isOpen) {
        event.preventDefault()
        setIsOpen(false)
      }
    }
  }

  const primaryLabel = useCallback((airport: AirportOption) => `${airport.city}, ${airport.country}`, [])

  const secondaryLabel = useCallback((airport: AirportOption) => {
    const trimmedName = airport.name?.trim()
    return trimmedName ? `${airport.code} • ${trimmedName}` : airport.code
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={isOpen && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined}
        aria-autocomplete="list"
        aria-label={ariaLabel}
        value={inputValue}
        onFocus={() => {
          setIsOpen(true)
          setDebouncedValue((previous) => previous)
        }}
        onChange={(event) => {
          const nextValue = event.target.value
          setInputValue(nextValue)
          setIsOpen(true)
          setActiveIndex(-1)
          if (nextValue.trim() === "") {
            onSelect(null)
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
      {isOpen && (
        <div className="absolute left-0 right-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl">
          {suggestions.length > 0 ? (
            <ul className="divide-y divide-gray-100" role="listbox" id={listboxId}>
              {suggestions.map((airport, index) => {
                const isActive = index === activeIndex
                return (
                  <li key={`${airport.code}-${airport.name}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      id={`${listboxId}-option-${index}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => handleSelect(airport)}
                      className={`flex w-full flex-col items-start gap-1 px-4 py-3 text-left transition-colors ${
                        isActive ? "bg-orange-50" : "hover:bg-orange-50"
                      }`}
                    >
                      <span className="text-sm font-semibold text-foreground">
                        {renderHighlightedText(primaryLabel(airport), tokens)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {renderHighlightedText(secondaryLabel(airport), tokens)}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-muted-foreground">No matches found</div>
          )}
        </div>
      )}
    </div>
  )
}
