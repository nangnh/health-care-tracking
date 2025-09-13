import { NextResponse } from "next/server"

export async function GET() {
  const progressData = [
    { id: 1, month: "6月", bodyFat: 75, weight: 68, bmi: 22.5 },
    { id: 2, month: "7月", bodyFat: 72, weight: 67, bmi: 22.2 },
    { id: 3, month: "8月", bodyFat: 70, weight: 66, bmi: 21.9 },
    { id: 4, month: "9月", bodyFat: 68, weight: 65, bmi: 21.6 },
    { id: 5, month: "10月", bodyFat: 66, weight: 64, bmi: 21.3 },
    { id: 6, month: "11月", bodyFat: 64, weight: 63, bmi: 21.0 },
    { id: 7, month: "12月", bodyFat: 62, weight: 62, bmi: 20.7 },
    { id: 8, month: "1月", bodyFat: 60, weight: 61, bmi: 20.4 },
    { id: 9, month: "2月", bodyFat: 58, weight: 60, bmi: 20.1 },
    { id: 10, month: "3月", bodyFat: 56, weight: 59, bmi: 19.8 },
    { id: 11, month: "4月", bodyFat: 54, weight: 58, bmi: 19.5 },
    { id: 12, month: "5月", bodyFat: 52, weight: 57, bmi: 19.2 },
  ]

  return NextResponse.json(progressData)
}
