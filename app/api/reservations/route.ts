import { NextResponse } from "next/server"
import { z } from "zod"

import prisma, { PrismaClientKnownRequestError } from "@/lib/prisma"

const reservationSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("A valid email is required"),
  phone: z
    .string()
    .transform((value) => value.trim())
    .refine((value) => value.length === 0 || value.length >= 6, {
      message: "Phone number is too short",
    })
    .optional(),
  travelDate: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Travel date must be a valid date",
  }),
  travelers: z
    .preprocess((value) => (value === "" || value === null ? undefined : value), z.coerce.number().int().min(1))
    .default(1),
  notes: z
    .string()
    .transform((value) => value.trim())
    .optional(),
  packageId: z.coerce.number().int().positive(),
})

export async function GET() {
  const reservations = await prisma.reservation.findMany({
    orderBy: { createdAt: "desc" },
    include: { package: true },
  })

  return NextResponse.json(reservations)
}

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    const parsed = reservationSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", issues: parsed.error.flatten() }, { status: 400 })
    }

    const { travelDate, packageId, phone, notes, ...rest } = parsed.data

    const created = await prisma.reservation.create({
      data: {
        ...rest,
        packageId,
        travelDate: new Date(travelDate),
        phone: phone?.length ? phone : null,
        notes: notes && notes.length > 0 ? notes : null,
      },
    })

    return NextResponse.json(created, { status: 201 })
  } catch (error) {
    console.error("Failed to create reservation", error)

    if (error instanceof PrismaClientKnownRequestError && error.code === "P2003") {
      return NextResponse.json({ error: "Associated package not found" }, { status: 404 })
    }

    return NextResponse.json({ error: "Failed to create reservation" }, { status: 500 })
  }
}
