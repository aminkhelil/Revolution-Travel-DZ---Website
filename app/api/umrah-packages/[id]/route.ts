import { Prisma } from "@prisma/client"
import { NextResponse } from "next/server"
import { z } from "zod"

import prisma from "@/lib/prisma"
import { umrahPackageSchema } from "../route"

const paramsSchema = z.object({
  id: z.string(),
})

const umrahPackageUpdateSchema = umrahPackageSchema.partial()

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const parsedParams = paramsSchema.safeParse(params)

  if (!parsedParams.success) {
    return NextResponse.json({ error: "Invalid package id" }, { status: 400 })
  }

  const packageId = Number(parsedParams.data.id)

  if (Number.isNaN(packageId)) {
    return NextResponse.json({ error: "Package id must be a number" }, { status: 400 })
  }

  try {
    const payload = await request.json()
    const parsed = umrahPackageUpdateSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", issues: parsed.error.flatten() }, { status: 400 })
    }

    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ error: "No fields provided" }, { status: 400 })
    }

    const { highlights, image, rating, reviews, ...rest } = parsed.data

    const updated = await prisma.umrahPackage.update({
      where: { id: packageId },
      data: {
        ...rest,
        rating: rating ?? null,
        reviews: reviews ?? null,
        image: image !== undefined ? (image && image.length > 0 ? image : null) : undefined,
        highlights: highlights ?? undefined,
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error(`Failed to update Umrah package ${packageId}`, error)

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ error: "Package not found" }, { status: 404 })
    }

    return NextResponse.json({ error: "Failed to update package" }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const parsedParams = paramsSchema.safeParse(params)

  if (!parsedParams.success) {
    return NextResponse.json({ error: "Invalid package id" }, { status: 400 })
  }

  const packageId = Number(parsedParams.data.id)

  if (Number.isNaN(packageId)) {
    return NextResponse.json({ error: "Package id must be a number" }, { status: 400 })
  }

  try {
    await prisma.umrahPackage.delete({ where: { id: packageId } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(`Failed to delete Umrah package ${packageId}`, error)

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ error: "Package not found" }, { status: 404 })
    }

    return NextResponse.json({ error: "Failed to delete package" }, { status: 500 })
  }
}
