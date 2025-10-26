import { promises as fs } from "fs"
import path from "path"

export type UmrahPackageRecord = {
  id: number
  name: string
  description: string | null
  duration: string
  price: string
  rating: number | null
  reviews: number | null
  image: string | null
  highlights: string[]
  departure: string
  createdAt: string
  updatedAt: string
}

export type ReservationRecord = {
  id: number
  fullName: string
  email: string
  phone: string | null
  travelDate: string
  travelers: number
  notes: string | null
  packageId: number
  createdAt: string
}

type DatabaseState = {
  umrahPackages: UmrahPackageRecord[]
  reservations: ReservationRecord[]
  nextPackageId: number
  nextReservationId: number
}

const DEFAULT_STATE: DatabaseState = {
  umrahPackages: [],
  reservations: [],
  nextPackageId: 1,
  nextReservationId: 1,
}

const DATABASE_FILE = process.env.MOCK_DB_FILE ?? path.join(process.cwd(), "prisma", "data.json")

type PrismaErrorCode = "P2003" | "P2025"

export class PrismaClientKnownRequestError extends Error {
  public readonly code: PrismaErrorCode

  constructor(code: PrismaErrorCode, message: string) {
    super(message)
    this.name = "PrismaClientKnownRequestError"
    this.code = code
  }
}

function clone<T>(value: T): T {
  if (value === undefined || value === null) {
    return value
  }

  return JSON.parse(JSON.stringify(value))
}

async function ensureDatabaseFile(filePath: string) {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, JSON.stringify(DEFAULT_STATE, null, 2))
}

function normalizePackage(record: UmrahPackageRecord): UmrahPackageRecord {
  return {
    ...record,
    description: record.description ?? null,
    rating: record.rating ?? null,
    reviews: record.reviews ?? null,
    image: record.image ?? null,
    highlights: Array.isArray(record.highlights) ? record.highlights.filter((entry): entry is string => typeof entry === "string") : [],
  }
}

function normalizeReservation(record: ReservationRecord): ReservationRecord {
  return {
    ...record,
    phone: record.phone ?? null,
    notes: record.notes ?? null,
  }
}

async function readDatabase(filePath: string): Promise<DatabaseState> {
  try {
    const contents = await fs.readFile(filePath, "utf8")
    const parsed = JSON.parse(contents) as Partial<DatabaseState>

    const umrahPackages = Array.isArray(parsed.umrahPackages)
      ? parsed.umrahPackages.map((record) => normalizePackage({
          id: typeof record?.id === "number" ? record.id : 0,
          name: typeof record?.name === "string" ? record.name : "",
          description: (record as UmrahPackageRecord | undefined)?.description ?? null,
          duration: typeof record?.duration === "string" ? record.duration : "",
          price: typeof record?.price === "string" ? record.price : "",
          rating: typeof record?.rating === "number" ? record.rating : null,
          reviews: typeof record?.reviews === "number" ? record.reviews : null,
          image: typeof record?.image === "string" ? record.image : null,
          highlights: Array.isArray(record?.highlights)
            ? record.highlights.filter((entry: unknown): entry is string => typeof entry === "string")
            : [],
          departure: typeof record?.departure === "string" ? record.departure : "",
          createdAt: typeof record?.createdAt === "string" ? record.createdAt : new Date().toISOString(),
          updatedAt: typeof record?.updatedAt === "string" ? record.updatedAt : new Date().toISOString(),
        }))
      : []

    const reservations = Array.isArray(parsed.reservations)
      ? parsed.reservations.map((record) => normalizeReservation({
          id: typeof record?.id === "number" ? record.id : 0,
          fullName: typeof record?.fullName === "string" ? record.fullName : "",
          email: typeof record?.email === "string" ? record.email : "",
          phone: typeof record?.phone === "string" ? record.phone : null,
          travelDate: typeof record?.travelDate === "string" ? record.travelDate : new Date().toISOString(),
          travelers: typeof record?.travelers === "number" ? record.travelers : 1,
          notes: typeof record?.notes === "string" ? record.notes : null,
          packageId: typeof record?.packageId === "number" ? record.packageId : 0,
          createdAt: typeof record?.createdAt === "string" ? record.createdAt : new Date().toISOString(),
        }))
      : []

    const nextPackageId = typeof parsed.nextPackageId === "number" && parsed.nextPackageId > 0
      ? parsed.nextPackageId
      : umrahPackages.reduce((max, record) => Math.max(max, record.id), 0) + 1

    const nextReservationId = typeof parsed.nextReservationId === "number" && parsed.nextReservationId > 0
      ? parsed.nextReservationId
      : reservations.reduce((max, record) => Math.max(max, record.id), 0) + 1

    return {
      umrahPackages,
      reservations,
      nextPackageId,
      nextReservationId,
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      await ensureDatabaseFile(filePath)
      return clone(DEFAULT_STATE)
    }

    throw error
  }
}

async function writeDatabase(filePath: string, state: DatabaseState) {
  await fs.writeFile(filePath, JSON.stringify(state, null, 2))
}

type OrderDirection = "asc" | "desc"

type FindManyArgs = {
  orderBy?: {
    createdAt?: OrderDirection
  }
  include?: {
    package?: boolean
  }
}

type PackageCreateInput = {
  name: string
  description?: string | null
  duration: string
  price: string
  rating?: number | null
  reviews?: number | null
  image?: string | null
  highlights?: string[]
  departure: string
}

type PackageUpdateInput = Partial<PackageCreateInput>

type ReservationCreateInput = {
  fullName: string
  email: string
  phone?: string | null
  travelDate: Date | string
  travelers: number
  notes?: string | null
  packageId: number
}

class MockPrismaClient {
  private state: DatabaseState | null = null
  private queue: Promise<void> = Promise.resolve()
  private readonly dbFile: string

  constructor(filePath: string) {
    this.dbFile = filePath
  }

  private async ensureState(): Promise<DatabaseState> {
    if (!this.state) {
      this.state = await readDatabase(this.dbFile)
    }

    return this.state
  }

  private async withRead<T>(fn: (state: DatabaseState) => T | Promise<T>): Promise<T> {
    const run = this.queue.then(async () => {
      const state = await this.ensureState()
      return fn(state)
    })

    this.queue = run.then(
      () => undefined,
      () => undefined,
    )

    const result = await run
    return clone(result)
  }

  private async withWrite<T>(fn: (state: DatabaseState) => T | Promise<T>): Promise<T> {
    const run = this.queue.then(async () => {
      const state = await this.ensureState()
      const result = await fn(state)
      await writeDatabase(this.dbFile, state)
      return result
    })

    this.queue = run.then(
      () => undefined,
      () => undefined,
    )

    const result = await run
    return clone(result)
  }

  public umrahPackage = {
    findMany: (args?: FindManyArgs) =>
      this.withRead((state) => {
        const records = [...state.umrahPackages]

        const direction = args?.orderBy?.createdAt
        if (direction === "desc") {
          records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        } else if (direction === "asc") {
          records.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        }

        return records
      }),
    create: ({ data }: { data: PackageCreateInput }) =>
      this.withWrite((state) => {
        const now = new Date().toISOString()
        const record: UmrahPackageRecord = {
          id: state.nextPackageId++,
          name: data.name,
          description: data.description ?? null,
          duration: data.duration,
          price: data.price,
          rating: data.rating ?? null,
          reviews: data.reviews ?? null,
          image: data.image ?? null,
          highlights: Array.isArray(data.highlights) ? [...data.highlights] : [],
          departure: data.departure,
          createdAt: now,
          updatedAt: now,
        }

        state.umrahPackages.push(record)
        return record
      }),
    update: ({ where, data }: { where: { id: number }; data: PackageUpdateInput }) =>
      this.withWrite((state) => {
        const index = state.umrahPackages.findIndex((record) => record.id === where.id)

        if (index === -1) {
          throw new PrismaClientKnownRequestError("P2025", "Record not found")
        }

        const record = state.umrahPackages[index]

        if (data.name !== undefined) record.name = data.name
        if (data.description !== undefined) record.description = data.description ?? null
        if (data.duration !== undefined) record.duration = data.duration
        if (data.price !== undefined) record.price = data.price
        if (data.rating !== undefined) record.rating = data.rating ?? null
        if (data.reviews !== undefined) record.reviews = data.reviews ?? null
        if (data.image !== undefined) record.image = data.image ?? null
        if (data.highlights !== undefined) record.highlights = Array.isArray(data.highlights) ? [...data.highlights] : []
        if (data.departure !== undefined) record.departure = data.departure

        record.updatedAt = new Date().toISOString()

        return record
      }),
    delete: ({ where }: { where: { id: number } }) =>
      this.withWrite((state) => {
        const index = state.umrahPackages.findIndex((record) => record.id === where.id)

        if (index === -1) {
          throw new PrismaClientKnownRequestError("P2025", "Record not found")
        }

        const [removed] = state.umrahPackages.splice(index, 1)
        state.reservations = state.reservations.filter((reservation) => reservation.packageId !== removed.id)

        return removed
      }),
  }

  public reservation = {
    findMany: (args?: FindManyArgs) =>
      this.withRead((state) => {
        const records = [...state.reservations]
        const direction = args?.orderBy?.createdAt

        if (direction === "desc") {
          records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        } else if (direction === "asc") {
          records.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        }

        if (args?.include?.package) {
          return records.map((reservation) => ({
            ...reservation,
            package: state.umrahPackages.find((pkg) => pkg.id === reservation.packageId) ?? null,
          }))
        }

        return records
      }),
    create: ({ data }: { data: ReservationCreateInput }) =>
      this.withWrite((state) => {
        const packageRecord = state.umrahPackages.find((pkg) => pkg.id === data.packageId)

        if (!packageRecord) {
          throw new PrismaClientKnownRequestError("P2003", "Foreign key constraint failed")
        }

        const now = new Date().toISOString()
        const travelDate =
          data.travelDate instanceof Date ? data.travelDate.toISOString() : new Date(data.travelDate).toISOString()

        const record: ReservationRecord = {
          id: state.nextReservationId++,
          fullName: data.fullName,
          email: data.email,
          phone: data.phone ?? null,
          travelDate,
          travelers: data.travelers,
          notes: data.notes ?? null,
          packageId: data.packageId,
          createdAt: now,
        }

        state.reservations.push(record)
        return record
      }),
  }
}

type GlobalPrisma = typeof globalThis & {
  prisma?: MockPrismaClient
}

const globalForPrisma = globalThis as GlobalPrisma

export const prisma = globalForPrisma.prisma ?? new MockPrismaClient(DATABASE_FILE)

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma
}

export default prisma
