import { NextResponse } from "next/server"
import { z } from "zod"

import prisma from "@/lib/prisma"

export const umrahPackageSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  duration: z.string().min(1, "Duration is required"),
  price: z.string().min(1, "Price is required"),
  rating: z
    .preprocess((value) => (value === "" || value === null ? undefined : value), z.coerce.number().min(0).max(5))
    .optional(),
  reviews: z
    .preprocess((value) => (value === "" || value === null ? undefined : value), z.coerce.number().int().min(0))
    .optional(),
  image: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || val.startsWith("/") || /^https?:\/\//.test(val), {
      message: "Image must be a relative or absolute URL",
    })
    .optional(),
  highlights: z.array(z.string().min(1)).optional(),
  departure: z.string().min(1, "Departure is required"),
})

export async function GET() {
  const packages = await prisma.umrahPackage.findMany({
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(packages)
}

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    const parsed = umrahPackageSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", issues: parsed.error.flatten() }, { status: 400 })
    }

    const { highlights, image, rating, reviews, ...rest } = parsed.data

    const created = await prisma.umrahPackage.create({
      data: {
        ...rest,
        rating: rating ?? null,
        reviews: reviews ?? null,
        image: image && image.length > 0 ? image : null,
        highlights: highlights ?? [],
      },
    })

    return NextResponse.json(created, { status: 201 })
  } catch (error) {
    console.error("Failed to create Umrah package", error)
    return NextResponse.json({ error: "Failed to create package" }, { status: 500 })
  }
}
