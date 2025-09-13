import { NextResponse } from "next/server"

// Exercise titles (Japanese style as your example)
const exerciseTitles = [
  "家事全般（立位・軽い）",
  "ウォーキング（中程度）",
  "ランニング（軽め）",
  "自転車（屋外・中程度）",
  "ヨガ・ストレッチ",
  "筋トレ（軽い負荷）",
  "水泳（ゆっくり）",
  "階段昇降",
  "ダンス（軽快）",
  "ジョギング",
  "ピラティス",
  "有酸素運動",
  "縄跳び（軽い）",
]

// Random date generator (within 2024-09 ~ 2024-10 for example)
function randomDate() {
  const start = new Date("2024-09-15")
  const end = new Date("2024-10-15")
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return d.toISOString().split("T")[0] // format: YYYY-MM-DD
}

// Generate 13 mock items
function generateExercises(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const title = exerciseTitles[Math.floor(Math.random() * exerciseTitles.length)]
    const duration = Math.floor(Math.random() * 45) + 15 // 15–60 min
    const calories = duration * (5 + Math.floor(Math.random() * 8)) // random burn rate
    return {
      id: `exercise-${i + 1}`,
      title,
      duration,
      caloriesBurned: calories,
      date: randomDate(),
    }
  })
}

export async function GET() {
  const data = generateExercises(13)
  return NextResponse.json(data)
}
