// Mock in-memory database with statistical data
// NOTE: In a real application, this would be a connection to a persistent database.

export interface Stat {
  id: string
  name: string
  category: string
  value: number
  unit: string
  date: string
}

let statisticalData: Stat[] = [
  {
    id: "STAT001",
    name: "Website Visits",
    category: "Web",
    value: 1200,
    unit: "visits",
    date: "2024-01-01T10:00:00Z",
  },
  {
    id: "STAT002",
    name: "Registered Users",
    category: "Users",
    value: 250,
    unit: "users",
    date: "2024-01-02T11:30:00Z",
  },
  {
    id: "STAT003",
    name: "Monthly Sales",
    category: "Finance",
    value: 50000,
    unit: "USD",
    date: "2024-01-03T14:00:00Z",
  },
  {
    id: "STAT004",
    name: "Average Page Time",
    category: "Web",
    value: 3.5,
    unit: "minutes",
    date: "2024-01-04T09:15:00Z",
  },
  {
    id: "STAT005",
    name: "Conversion Rate",
    category: "Marketing",
    value: 2.1,
    unit: "%",
    date: "2024-01-05T16:45:00Z",
  },
  {
    id: "STAT006",
    name: "New Subscribers",
    category: "Marketing",
    value: 180,
    unit: "subscribers",
    date: "2024-01-06T10:00:00Z",
  },
  {
    id: "STAT007",
    name: "Server Errors",
    category: "Operations",
    value: 5,
    unit: "errors",
    date: "2024-01-07T08:00:00Z",
  },
  {
    id: "STAT008",
    name: "Cost per Acquisition",
    category: "Finance",
    value: 15.75,
    unit: "USD",
    date: "2024-01-08T13:00:00Z",
  },
  {
    id: "STAT009",
    name: "App Downloads",
    category: "Mobile",
    value: 750,
    unit: "downloads",
    date: "2024-01-09T11:00:00Z",
  },
  {
    id: "STAT010",
    name: "Customer Satisfaction",
    category: "Support",
    value: 4.2,
    unit: "stars",
    date: "2024-01-10T15:00:00Z",
  },
]

// Functions to manipulate the data
export const getAllStats = (): Stat[] => {
  return [...statisticalData]
}

export const getPaginatedAndSortedStats = (
  page: number,
  limit: number,
  sortBy: keyof Stat = "date",
  order: "asc" | "desc" = "desc",
): { data: Stat[]; totalItems: number; totalPages: number } => {
  const sortedData = [...statisticalData]

  // Sorting
  sortedData.sort((a, b) => {
    const valA: any = a[sortBy]
    const valB: any = b[sortBy]

    if (sortBy === "name" || sortBy === "category" || sortBy === "unit") {
      return order === "asc" ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA))
    } else if (sortBy === "value") {
      return order === "asc" ? Number(valA) - Number(valB) : Number(valB) - Number(valA)
    } else if (sortBy === "date") {
      const dateA = new Date(valA).getTime()
      const dateB = new Date(valB).getTime()
      return order === "asc" ? dateA - dateB : dateB - dateA
    }
    return 0
  })

  // Pagination
  const totalItems = sortedData.length
  const totalPages = Math.ceil(totalItems / limit)
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedData = sortedData.slice(startIndex, endIndex)

  return { data: paginatedData, totalItems, totalPages }
}

export const getStatById = (id: string): Stat | undefined => {
  return statisticalData.find((s) => s.id === id)
}

export const addStat = (newStat: Stat): Stat => {
  statisticalData.push(newStat)
  return newStat
}

export const updateStat = (id: string, updatedStatData: Partial<Stat>): Stat | undefined => {
  const statIndex = statisticalData.findIndex((s) => s.id === id)
  if (statIndex === -1) {
    return undefined
  }
  statisticalData[statIndex] = { ...statisticalData[statIndex], ...updatedStatData }
  return statisticalData[statIndex]
}

export const deleteStat = (id: string): boolean => {
  const initialLength = statisticalData.length
  statisticalData = statisticalData.filter((s) => s.id !== id)
  return statisticalData.length < initialLength
}