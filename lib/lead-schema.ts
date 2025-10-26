import { z } from "zod"

export const leadSchema = z
  .object({
    type: z.enum(["flights", "hotels", "umrah", "packages"]),
    email: z
      .string()
      .min(1, { message: "E-mail is verplicht." })
      .email({ message: "Voer een geldig e-mailadres in." }),
    phone: z.string().min(1, { message: "Telefoonnummer is verplicht." }),
    tripType: z.string().optional(),
    baggage: z.string().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
    location: z.string().optional(),
    destination: z.string().optional(),
    departureCity: z.string().optional(),
    dates: z.string().optional(),
    travelers: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const ensureValue = (field: keyof typeof data, message: string) => {
      const value = data[field]
      if (typeof value !== "string" || value.trim().length === 0) {
        ctx.addIssue({
          path: [field],
          code: z.ZodIssueCode.custom,
          message,
        })
      }
    }

    ensureValue("dates", "Datums zijn verplicht.")
    ensureValue("travelers", "Aantal reizigers is verplicht.")

    switch (data.type) {
      case "flights":
        ensureValue("tripType", "Reistype is verplicht.")
        ensureValue("baggage", "Bagage is verplicht.")
        ensureValue("from", "Vertreklocatie is verplicht.")
        ensureValue("to", "Bestemming is verplicht.")
        break
      case "hotels":
        ensureValue("location", "Locatie is verplicht.")
        break
      case "umrah":
        ensureValue("departureCity", "Vertrekstad is verplicht.")
        break
      case "packages":
        ensureValue("destination", "Bestemming is verplicht.")
        break
      default:
        break
    }
  })

export type LeadFormValues = z.infer<typeof leadSchema>
