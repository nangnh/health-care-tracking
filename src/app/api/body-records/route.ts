import { NextRequest, NextResponse } from "next/server"

export interface BodyData {
  id: number
  weight: number
  bodyFat: number
  muscle: number
  createdAt: string
  label: string // <-- new
}

function randomInRange(min: number, max: number): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1))
}

function formatLabel(date: Date, filter: string): string {
  switch (filter) {
    case "day":
      return `${date.getHours()}:00`
    case "week":
      return date.toLocaleDateString("en-US", { weekday: "short" }) // e.g., "Mon"
    case "month":
      return `${date.getMonth() + 1}/${date.getDate()}` // e.g., "9/5"
    case "year":
    default:
      return `${date.getMonth() + 1}月` // e.g., "6月"
  }
}

function generateBodyData(filter: string): BodyData[] {
  const now = new Date()
  const data: BodyData[] = []

  let count = 0
  let intervalDays = 1

  switch (filter) {
    case "day":
      count = 24
      intervalDays = 0
      break
    case "week":
      count = 7
      intervalDays = 1
      break
    case "month":
      count = 30
      intervalDays = 1
      break
    case "year":
    default:
      count = 12
      intervalDays = 30
      break
  }

  for (let i = 0; i < count; i++) {
    const date = new Date(now)
    if (filter === "day") {
      date.setHours(now.getHours() - (count - i - 1))
    } else {
      date.setDate(now.getDate() - intervalDays * (count - i - 1))
    }

    data.push({
      id: i + 1,
      weight: randomInRange(55, 70),
      bodyFat: randomInRange(10, 25),
      muscle: randomInRange(40, 55),
      createdAt: date.toISOString(),
      label: formatLabel(date, filter),
    })
  }

  return data
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const filter = searchParams.get("filter") || "year"

  const bodyData = generateBodyData(filter)

  return NextResponse.json(bodyData)
}

// Example: /api/body-records?filter=month