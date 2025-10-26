"use client"

import { ChangeEvent, FormEvent, useEffect, useState } from "react"

import { MapPin, Calendar, Star } from "lucide-react"

type UmrahPackage = {
  id: number
  name: string
  description?: string | null
  duration: string
  price: string
  rating?: number | null
  reviews?: number | null
  image?: string | null
  highlights?: string[] | null
  departure: string
}

type ReservationForm = {
  fullName: string
  email: string
  phone: string
  travelDate: string
  travelers: number
  notes: string
}

const emptyForm: ReservationForm = {
  fullName: "",
  email: "",
  phone: "",
  travelDate: "",
  travelers: 1,
  notes: "",
}

export default function UmrahPackages() {
  const [packages, setPackages] = useState<UmrahPackage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activePackageId, setActivePackageId] = useState<number | null>(null)
  const [form, setForm] = useState<ReservationForm>(emptyForm)
  const [submissionState, setSubmissionState] = useState<"idle" | "success" | "error">("idle")
  const [submissionMessage, setSubmissionMessage] = useState<string>("")

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setIsLoading(true)
        const response = await fetch("/api/umrah-packages", { cache: "no-store" })

        if (!response.ok) {
          throw new Error("Failed to load Umrah packages")
        }

        const data: UmrahPackage[] = await response.json()

        setPackages(
          data.map((pkg) => ({
            ...pkg,
            highlights: Array.isArray(pkg.highlights)
              ? pkg.highlights.filter((item): item is string => typeof item === "string")
              : [],
          })),
        )
        setError(null)
      } catch (err) {
        console.error(err)
        setError(err instanceof Error ? err.message : "Failed to load Umrah packages")
      } finally {
        setIsLoading(false)
      }
    }

    fetchPackages()
  }, [])

  useEffect(() => {
    if (submissionState !== "idle") {
      const timeout = setTimeout(() => {
        setSubmissionState("idle")
        setSubmissionMessage("")
      }, 4000)

      return () => clearTimeout(timeout)
    }
  }, [submissionState])

  const handleReservationSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!activePackageId) {
      return
    }

    try {
      setSubmissionState("idle")
      setSubmissionMessage("")

      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          packageId: activePackageId,
        }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const details = "error" in data ? data.error : "Unable to complete reservation"
        throw new Error(details)
      }

      setSubmissionState("success")
      setSubmissionMessage("Reservation submitted successfully. We will contact you soon!")
      setForm(emptyForm)
      setActivePackageId(null)
    } catch (err) {
      console.error(err)
      setSubmissionState("error")
      setSubmissionMessage(err instanceof Error ? err.message : "Failed to submit reservation")
    }
  }

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target

    setForm((previous) => {
      if (name === "travelers") {
        const numericValue = Number(value)
        const sanitized = value === "" || Number.isNaN(numericValue) ? 1 : numericValue

        return {
          ...previous,
          travelers: Math.max(1, sanitized),
        }
      }

      return {
        ...previous,
        [name]: value,
      }
    })
  }

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Latest Umrah Packages
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
            Experience peace of mind with our certified Umrah programs. From visa and flights to hotels in Makkah and Madinah —
            we handle every detail so you can focus on your spiritual journey.
          </p>
        </div>

        {isLoading ? (
          <p className="text-center text-foreground/70">Loading Umrah packages...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {packages.map((pkg) => {
              const highlights = Array.isArray(pkg.highlights) ? pkg.highlights : []

              return (
                <div
                  key={pkg.id}
                  className="group rounded-lg overflow-hidden bg-white border border-border hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
                    <img
                      src={pkg.image || "/placeholder.svg"}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5 md:p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-bold text-foreground line-clamp-2">{pkg.name}</h3>
                      <p className="text-2xl md:text-3xl font-bold text-orange-500">{pkg.price}</p>
                    </div>

                    <div className="space-y-2 text-sm text-foreground/70">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-orange-500" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-orange-500" />
                        <span>Departs: {pkg.departure}</span>
                      </div>
                    </div>

                    {highlights.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide">Includes</p>
                        <div className="flex flex-wrap gap-2">
                          {highlights.map((highlight, idx) => (
                            <span key={`${pkg.id}-highlight-${idx}`} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {(typeof pkg.rating === "number" || typeof pkg.reviews === "number") && (
                      <div className="flex items-center gap-2 pt-2 border-t border-border">
                        {typeof pkg.rating === "number" && !Number.isNaN(pkg.rating) && (
                          <div className="flex items-center gap-1">
                            <Star size={16} className="fill-orange-400 text-orange-400" />
                            <span className="font-semibold text-foreground">{pkg.rating.toFixed(1)}</span>
                          </div>
                        )}
                        {typeof pkg.reviews === "number" && (
                          <span className="text-sm text-foreground/60">({pkg.reviews} reviews)</span>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setActivePackageId((current) => (current === pkg.id ? null : pkg.id))
                        setForm(emptyForm)
                        setSubmissionState("idle")
                        setSubmissionMessage("")
                      }}
                      className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200"
                    >
                      {activePackageId === pkg.id ? "Close Reservation" : "Reserve Package"}
                    </button>

                    {activePackageId === pkg.id && (
                      <form className="mt-6 space-y-4" onSubmit={handleReservationSubmit}>
                        <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-1">
                            <label htmlFor={`fullName-${pkg.id}`} className="text-sm font-medium text-foreground/80">
                              Full name
                            </label>
                            <input
                              id={`fullName-${pkg.id}`}
                              name="fullName"
                              value={form.fullName}
                              onChange={handleInputChange}
                              required
                              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                              placeholder="Your full name"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor={`email-${pkg.id}`} className="text-sm font-medium text-foreground/80">
                              Email
                            </label>
                            <input
                              id={`email-${pkg.id}`}
                              name="email"
                              type="email"
                              value={form.email}
                              onChange={handleInputChange}
                              required
                              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                              placeholder="you@example.com"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor={`phone-${pkg.id}`} className="text-sm font-medium text-foreground/80">
                              Phone
                            </label>
                            <input
                              id={`phone-${pkg.id}`}
                              name="phone"
                              value={form.phone}
                              onChange={handleInputChange}
                              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                              placeholder="Optional phone number"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor={`travelDate-${pkg.id}`} className="text-sm font-medium text-foreground/80">
                              Preferred travel date
                            </label>
                            <input
                              id={`travelDate-${pkg.id}`}
                              name="travelDate"
                              type="date"
                              value={form.travelDate}
                              onChange={handleInputChange}
                              required
                              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor={`travelers-${pkg.id}`} className="text-sm font-medium text-foreground/80">
                              Number of travelers
                            </label>
                            <input
                              id={`travelers-${pkg.id}`}
                              name="travelers"
                              type="number"
                              min={1}
                              value={form.travelers}
                              onChange={handleInputChange}
                              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor={`notes-${pkg.id}`} className="text-sm font-medium text-foreground/80">
                              Additional notes
                            </label>
                            <textarea
                              id={`notes-${pkg.id}`}
                              name="notes"
                              rows={3}
                              value={form.notes}
                              onChange={handleInputChange}
                              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                              placeholder="Share any travel preferences"
                            />
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200"
                        >
                          Confirm Reservation
                        </button>
                        {submissionState !== "idle" && (
                          <p
                            className={`text-sm ${submissionState === "success" ? "text-green-600" : "text-red-500"}`}
                          >
                            {submissionMessage}
                          </p>
                        )}
                      </form>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
