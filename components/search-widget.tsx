"use client"

import { useEffect, useState } from "react"
import { ArrowRightLeft } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { leadSchema, type LeadFormValues } from "@/lib/lead-schema"
import { FlightsIcon, HotelsIcon, PackagesIcon, UmrahIcon } from "./icons"

type SearchTab = "flights" | "hotels" | "umrah" | "packages"

const baseTabValues = {
  tripType: "",
  baggage: "",
  from: "",
  to: "",
  location: "",
  destination: "",
  departureCity: "",
  dates: "",
  travelers: "",
} as const

const getDefaultValues = (tab: SearchTab, email = "", phone = ""): LeadFormValues => {
  switch (tab) {
    case "flights":
      return {
        type: "flights",
        email,
        phone,
        ...baseTabValues,
        tripType: "round-trip",
        baggage: "0",
      }
    case "hotels":
      return {
        type: "hotels",
        email,
        phone,
        ...baseTabValues,
      }
    case "umrah":
      return {
        type: "umrah",
        email,
        phone,
        ...baseTabValues,
      }
    case "packages":
    default:
      return {
        type: "packages",
        email,
        phone,
        ...baseTabValues,
      }
  }
}

export default function SearchWidget() {
  const [activeTab, setActiveTab] = useState<SearchTab>("flights")
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: getDefaultValues("flights"),
  })

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = form

  useEffect(() => {
    setValue("type", activeTab)
  }, [activeTab, setValue])

  const handleTabChange = (tab: SearchTab) => {
    const email = getValues("email")
    const phone = getValues("phone")

    setActiveTab(tab)
    reset(getDefaultValues(tab, email, phone))
    setSubmitError(null)
  }

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null)

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        let message = "Er ging iets mis bij het versturen. Probeer het opnieuw."
        try {
          const body = await response.json()
          if (body?.message) {
            message = body.message
          }
        } catch (error) {
          // ignore JSON parse errors and fall back to default message
        }
        throw new Error(message)
      }

      alert("Bedankt! We nemen zo snel mogelijk contact met je op.")
      reset(getDefaultValues(values.type))
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Er ging iets mis bij het versturen. Probeer het opnieuw."
      setSubmitError(message)
    }
  })

  const renderTabFields = () => {
    switch (activeTab) {
      case "flights":
        return (
          <div className="w-full">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex-1">
                <select
                  {...register("tripType")}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.tripType ? "true" : "false"}
                >
                  <option value="">Selecteer reistype</option>
                  <option value="round-trip">Round-trip</option>
                  <option value="one-way">One-way</option>
                  <option value="multi-city">Multi-city</option>
                </select>
                {errors.tripType?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.tripType.message}</p>
                )}
              </div>
              <div className="flex-1">
                <select
                  {...register("baggage")}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.baggage ? "true" : "false"}
                >
                  <option value="">Selecteer bagage</option>
                  <option value="0">0 bags</option>
                  <option value="1">1 bag</option>
                  <option value="2">2 bags</option>
                  <option value="3">3+ bags</option>
                </select>
                {errors.baggage?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.baggage.message}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="From?"
                  {...register("from")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.from ? "true" : "false"}
                />
                {errors.from?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.from.message}</p>
                )}
              </div>

              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <ArrowRightLeft size={20} className="text-muted-foreground" />
              </button>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="To?"
                  {...register("to")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.to ? "true" : "false"}
                />
                {errors.to?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.to.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Departure – Return"
                  {...register("dates")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.dates ? "true" : "false"}
                />
                {errors.dates?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.dates.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="1 adult, Economy"
                  {...register("travelers")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.travelers ? "true" : "false"}
                />
                {errors.travelers?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.travelers.message}</p>
                )}
              </div>
            </div>
          </div>
        )

      case "hotels":
        return (
          <div className="w-full">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter a city, hotel, airport, address or landmark"
                  {...register("location")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.location ? "true" : "false"}
                />
                {errors.location?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.location.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Mon 10/27 – Tue 10/28"
                  {...register("dates")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.dates ? "true" : "false"}
                />
                {errors.dates?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.dates.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="1 room, 2 guests"
                  {...register("travelers")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.travelers ? "true" : "false"}
                />
                {errors.travelers?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.travelers.message}</p>
                )}
              </div>
            </div>
          </div>
        )

      case "umrah":
        return (
          <div className="w-full">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Departure City"
                  {...register("departureCity")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.departureCity ? "true" : "false"}
                />
                {errors.departureCity?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.departureCity.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Travel Dates"
                  {...register("dates")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.dates ? "true" : "false"}
                />
                {errors.dates?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.dates.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Pilgrims"
                  {...register("travelers")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.travelers ? "true" : "false"}
                />
                {errors.travelers?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.travelers.message}</p>
                )}
              </div>
            </div>
          </div>
        )

      case "packages":
      default:
        return (
          <div className="w-full">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Destination"
                  {...register("destination")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.destination ? "true" : "false"}
                />
                {errors.destination?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.destination.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Travel Dates"
                  {...register("dates")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.dates ? "true" : "false"}
                />
                {errors.dates?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.dates.message}</p>
                )}
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Travelers"
                  {...register("travelers")}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-invalid={errors.travelers ? "true" : "false"}
                />
                {errors.travelers?.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.travelers.message}</p>
                )}
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="flex flex-wrap gap-3 mb-6 justify-center sm:justify-start">
        {["flights", "hotels", "umrah", "packages"].map((tab) => {
          const Icon =
            tab === "flights"
              ? FlightsIcon
              : tab === "hotels"
                ? HotelsIcon
                : tab === "umrah"
                  ? UmrahIcon
                  : PackagesIcon
          const isActive = activeTab === tab
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab as SearchTab)}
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
                {tab === "flights"
                  ? "Flights"
                  : tab === "hotels"
                    ? "Hotels"
                    : tab === "umrah"
                      ? "Umrah"
                      : "Packages"}
              </span>
            </button>
          )
        })}
      </div>

      <form
        onSubmit={onSubmit}
        className="bg-white rounded-2xl shadow-lg p-4 md:p-6 space-y-6"
      >
        {renderTabFields()}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <input
              type="email"
              placeholder="E-mail"
              {...register("email")}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-invalid={errors.email ? "true" : "false"}
            />
            {errors.email?.message && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div>
            <input
              type="tel"
              placeholder="Telefoonnummer"
              {...register("phone")}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-invalid={errors.phone ? "true" : "false"}
            />
            {errors.phone?.message && (
              <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>
        </div>

        {submitError && (
          <p className="text-sm text-red-600" role="alert">
            {submitError}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            style={{ backgroundColor: "var(--orange)" }}
            className="px-6 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex-shrink-0 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Bezig met versturen..." : "Verstuur aanvraag"}
          </button>
        </div>
      </form>
    </div>
  )
}
