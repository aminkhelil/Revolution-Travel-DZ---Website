import { NextResponse } from "next/server"
import { ZodError } from "zod"

import { leadSchema } from "@/lib/lead-schema"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    const data = leadSchema.parse(payload)

    const { type, email, phone, ...searchData } = data
    const cleanedSearchParameters = Object.fromEntries(
      Object.entries(searchData).filter(([, value]) => {
        if (typeof value !== "string") {
          return false
        }
        return value.trim().length > 0
      }),
    )

    await prisma.lead.create({
      data: {
        type,
        email,
        phone,
        searchParameters: cleanedSearchParameters,
      },
    })

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: "Controleer de ingevoerde gegevens en probeer het opnieuw.",
          issues: error.issues,
        },
        { status: 400 },
      )
    }

    console.error("Failed to create lead", error)

    return NextResponse.json(
      {
        message: "Er ging iets mis bij het opslaan van de lead.",
      },
      { status: 500 },
    )
  }
}
