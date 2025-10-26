"use client"

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react"

import Link from "next/link"

import { format } from "date-fns"

import { Button } from "@/components/ui/button"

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

type Reservation = {
  id: number
  fullName: string
  email: string
  phone?: string | null
  travelDate: string
  travelers: number
  notes?: string | null
  createdAt: string
  package: UmrahPackage
}

const emptyPackageForm = {
  name: "",
  description: "",
  duration: "",
  price: "",
  rating: "",
  reviews: "",
  image: "",
  highlights: "",
  departure: "",
}

export default function UmrahDashboardPage() {
  const [packages, setPackages] = useState<UmrahPackage[]>([])
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [createForm, setCreateForm] = useState({ ...emptyPackageForm })
  const [editForm, setEditForm] = useState({ ...emptyPackageForm })
  const [selectedPackageId, setSelectedPackageId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [statusMessage, setStatusMessage] = useState<string>("")
  const [statusType, setStatusType] = useState<"success" | "error" | "info">("info")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      await Promise.all([refreshPackages(), refreshReservations()])
      setLoading(false)
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (statusMessage) {
      const timeout = setTimeout(() => {
        setStatusMessage("")
      }, 4000)

      return () => clearTimeout(timeout)
    }
  }, [statusMessage])

  const refreshPackages = async () => {
    const response = await fetch("/api/umrah-packages", { cache: "no-store" })

    if (!response.ok) {
      setStatusType("error")
      setStatusMessage("Failed to load Umrah packages")
      return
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
  }

  const refreshReservations = async () => {
    const response = await fetch("/api/reservations", { cache: "no-store" })

    if (!response.ok) {
      setStatusType("error")
      setStatusMessage("Failed to load reservations")
      return
    }

    const data: Reservation[] = await response.json()
    setReservations(data)
  }

  const handleCreateChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setCreateForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleEditChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  const toHighlightArray = (value: string) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)

  const buildPayload = (form: typeof emptyPackageForm) => {
    const highlights = toHighlightArray(form.highlights)

    return {
      name: form.name,
      description: form.description || undefined,
      duration: form.duration,
      price: form.price,
      rating: form.rating ? Number(form.rating) : undefined,
      reviews: form.reviews ? Number(form.reviews) : undefined,
      image: form.image,
      highlights,
      departure: form.departure,
    }
  }

  const handleCreateSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/umrah-packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload(createForm)),
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.error ?? "Failed to create Umrah package")
      }

      setStatusType("success")
      setStatusMessage("Umrah package created successfully")
      setCreateForm({ ...emptyPackageForm })
      await refreshPackages()
    } catch (error) {
      console.error(error)
      setStatusType("error")
      setStatusMessage(error instanceof Error ? error.message : "Failed to create Umrah package")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSelectPackage = (event: ChangeEvent<HTMLSelectElement>) => {
    const id = Number(event.target.value)

    if (Number.isNaN(id)) {
      setSelectedPackageId(null)
      setEditForm({ ...emptyPackageForm })
      return
    }

    const selected = packages.find((pkg) => pkg.id === id)

    if (!selected) {
      setSelectedPackageId(null)
      setEditForm({ ...emptyPackageForm })
      return
    }

    setSelectedPackageId(id)
    setEditForm({
      name: selected.name ?? "",
      description: selected.description ?? "",
      duration: selected.duration ?? "",
      price: selected.price ?? "",
      rating: selected.rating != null ? String(selected.rating) : "",
      reviews: selected.reviews != null ? String(selected.reviews) : "",
      image: selected.image ?? "",
      highlights: Array.isArray(selected.highlights) ? selected.highlights.join(", ") : "",
      departure: selected.departure ?? "",
    })
  }

  const handleUpdateSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!selectedPackageId) {
      setStatusType("error")
      setStatusMessage("Select a package to update")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`/api/umrah-packages/${selectedPackageId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload(editForm)),
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.error ?? "Failed to update Umrah package")
      }

      setStatusType("success")
      setStatusMessage("Umrah package updated successfully")
      await refreshPackages()
    } catch (error) {
      console.error(error)
      setStatusType("error")
      setStatusMessage(error instanceof Error ? error.message : "Failed to update Umrah package")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedPackageId) {
      setStatusType("error")
      setStatusMessage("Select a package to delete")
      return
    }

    if (!confirm("Are you sure you want to delete this package?")) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`/api/umrah-packages/${selectedPackageId}`, { method: "DELETE" })

      if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.error ?? "Failed to delete Umrah package")
      }

      setStatusType("success")
      setStatusMessage("Umrah package deleted successfully")
      setSelectedPackageId(null)
      setEditForm({ ...emptyPackageForm })
      await refreshPackages()
    } catch (error) {
      console.error(error)
      setStatusType("error")
      setStatusMessage(error instanceof Error ? error.message : "Failed to delete Umrah package")
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedPackage = useMemo(
    () => packages.find((pkg) => pkg.id === selectedPackageId) ?? null,
    [packages, selectedPackageId],
  )

  const inputClasses =
    "w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Umrah Dashboard</h1>
          <p className="text-sm text-foreground/70">Create and manage Umrah packages, and review the latest reservations.</p>
        </div>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          &larr; Back to site
        </Link>
      </div>

      {statusMessage && (
        <div
          className={`rounded-md border px-4 py-3 text-sm ${
            statusType === "success"
              ? "border-green-500/30 bg-green-500/10 text-green-700"
              : statusType === "error"
                ? "border-red-500/30 bg-red-500/10 text-red-600"
                : "border-blue-500/30 bg-blue-500/10 text-blue-700"
          }`}
        >
          {statusMessage}
        </div>
      )}

      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground mb-4">Create new Umrah package</h2>
            <form className="space-y-4" onSubmit={handleCreateSubmit}>
              <input
                className={inputClasses}
                name="name"
                value={createForm.name}
                onChange={handleCreateChange}
                placeholder="Package name"
                required
              />
              <textarea
                className={inputClasses}
                name="description"
                value={createForm.description}
                onChange={handleCreateChange}
                placeholder="Short description"
                rows={3}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  className={inputClasses}
                  name="duration"
                  value={createForm.duration}
                  onChange={handleCreateChange}
                  placeholder="Duration (e.g. 10 Days)"
                  required
                />
                <input
                  className={inputClasses}
                  name="price"
                  value={createForm.price}
                  onChange={handleCreateChange}
                  placeholder="Price (e.g. $1299)"
                  required
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  className={inputClasses}
                  name="rating"
                  value={createForm.rating}
                  onChange={handleCreateChange}
                  placeholder="Rating (0-5)"
                />
                <input
                  className={inputClasses}
                  name="reviews"
                  value={createForm.reviews}
                  onChange={handleCreateChange}
                  placeholder="Number of reviews"
                />
              </div>
              <input
                className={inputClasses}
                name="image"
                value={createForm.image}
                onChange={handleCreateChange}
                placeholder="Image URL or /path"
              />
              <input
                className={inputClasses}
                name="highlights"
                value={createForm.highlights}
                onChange={handleCreateChange}
                placeholder="Highlights (comma separated)"
              />
              <input
                className={inputClasses}
                name="departure"
                value={createForm.departure}
                onChange={handleCreateChange}
                placeholder="Departure (e.g. Jan 15, 2025)"
                required
              />
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Saving..." : "Create package"}
              </Button>
            </form>
          </div>

          <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground mb-4">Update existing package</h2>
            <div className="space-y-4">
              <select
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={selectedPackageId ?? ""}
                onChange={handleSelectPackage}
              >
                <option value="">Select a package</option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name}
                  </option>
                ))}
              </select>

              {selectedPackage && (
                <form className="space-y-4" onSubmit={handleUpdateSubmit}>
                  <input
                    className={inputClasses}
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    placeholder="Package name"
                    required
                  />
                  <textarea
                    className={inputClasses}
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    placeholder="Short description"
                    rows={3}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      className={inputClasses}
                      name="duration"
                      value={editForm.duration}
                      onChange={handleEditChange}
                      placeholder="Duration"
                      required
                    />
                    <input
                      className={inputClasses}
                      name="price"
                      value={editForm.price}
                      onChange={handleEditChange}
                      placeholder="Price"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      className={inputClasses}
                      name="rating"
                      value={editForm.rating}
                      onChange={handleEditChange}
                      placeholder="Rating"
                    />
                    <input
                      className={inputClasses}
                      name="reviews"
                      value={editForm.reviews}
                      onChange={handleEditChange}
                      placeholder="Reviews"
                    />
                  </div>
                  <input
                    className={inputClasses}
                    name="image"
                    value={editForm.image}
                    onChange={handleEditChange}
                    placeholder="Image URL or /path"
                  />
                  <input
                    className={inputClasses}
                    name="highlights"
                    value={editForm.highlights}
                    onChange={handleEditChange}
                    placeholder="Highlights (comma separated)"
                  />
                  <input
                    className={inputClasses}
                    name="departure"
                    value={editForm.departure}
                    onChange={handleEditChange}
                    placeholder="Departure"
                    required
                  />
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button type="submit" disabled={isSubmitting} className="flex-1">
                      {isSubmitting ? "Saving..." : "Update package"}
                    </Button>
                    <Button type="button" variant="destructive" onClick={handleDelete} disabled={isSubmitting} className="flex-1">
                      Delete package
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground mb-4">Recent reservations</h2>

          {loading ? (
            <p className="text-sm text-foreground/70">Loading reservations...</p>
          ) : reservations.length === 0 ? (
            <p className="text-sm text-foreground/70">No reservations yet.</p>
          ) : (
            <ul className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {reservations.map((reservation) => (
                <li key={reservation.id} className="rounded-md border border-border/70 bg-muted/40 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{reservation.fullName}</h3>
                      <p className="text-xs text-foreground/60">{reservation.email}</p>
                      {reservation.phone && <p className="text-xs text-foreground/60">{reservation.phone}</p>}
                    </div>
                    <span className="text-xs text-foreground/60">
                      {format(new Date(reservation.createdAt), "PPP p")}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1 text-xs text-foreground/70">
                    <p>
                      <span className="font-medium text-foreground">Package:</span> {reservation.package?.name ?? "Unknown"}
                    </p>
                    <p>
                      <span className="font-medium text-foreground">Travel date:</span>{" "}
                      {format(new Date(reservation.travelDate), "PPP")}
                    </p>
                    <p>
                      <span className="font-medium text-foreground">Travelers:</span> {reservation.travelers}
                    </p>
                    {reservation.notes && (
                      <p className="text-foreground/80">
                        <span className="font-medium text-foreground">Notes:</span> {reservation.notes}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
