import { type NextRequest, NextResponse } from "next/server"
import { addStat, getPaginatedAndSortedStats, getAllStats, type Stat } from "@app/lib/data"

// GET: returns paginated and sorted stats
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "10")
  const sortBy = (searchParams.get("sortBy") as keyof Stat) || "date"
  const order = (searchParams.get("order") as "asc" | "desc") || "desc"

  const { data, totalItems, totalPages } = getPaginatedAndSortedStats(page, limit, sortBy, order)

  return NextResponse.json({ data, totalItems, totalPages })
}

// POST: add a new stat
export async function POST(request: NextRequest) {
  const newStat: Stat = await request.json()

  // Simple validation: unique id
  if (getAllStats().find((s) => s.id === newStat.id)) {
    return NextResponse.json({ error: "ID already exists" }, { status: 400 })
  }

  // Basic field validation
  if (!newStat.id || !newStat.name || !newStat.value || !newStat.date) {
    return NextResponse.json({ error: "Missing required fields (id, name, value, date)" }, { status: 400 })
  }

  addStat(newStat)
  return NextResponse.json(newStat, { status: 201 })
}