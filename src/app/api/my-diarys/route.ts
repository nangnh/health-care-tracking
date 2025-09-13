import { NextResponse } from "next/server"

// Titles pool
const titles = [
  "朝の散歩",
  "昼食の感想",
  "運動の記録",
  "健康チェック",
  "友人との会話",
  "仕事の進捗",
  "読書メモ",
  "リラックスタイム",
  "ジムトレーニング",
  "晩御飯の記録",
  "睡眠の質",
  "今日の気分",
  "学びの一日",
]

// Word pool for long text
const wordPool = [
  "今日は", "本当に", "充実した", "一日で", "朝から", "散歩をして", "気分が良く", "体も軽く", "健康的な", "食事をして",
  "友人と話し", "笑顔があふれ", "とても", "リラックスできた", "本を読んで", "新しいことを学び", "心が満たされ", "夜は", "ぐっすり眠れて",
  "次の日に向けて", "準備ができた", "気持ちよく", "前向きな", "考えを持てた", "自分自身の", "成長を感じた", "小さなことに", "感謝できた",
  "運動を取り入れて", "健康を維持できた", "幸せを感じた", "一歩前進した", "体力もついて", "集中力も増した", "毎日を大切にしたい"
]

// Generate long description with >=30 words
function generateLongDescription(minWords = 30): string {
  const words: string[] = []
  while (words.length < minWords) {
    words.push(wordPool[Math.floor(Math.random() * wordPool.length)])
  }
  return words.join(" ")
}

// Random date within last 30 days
function randomDate() {
  const now = new Date()
  const past = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  const d = new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()))
  return d.toISOString()
}

// Generate mock diaries
function generateDiaries(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    title: titles[i % titles.length],
    description: generateLongDescription(30),
    createdAt: randomDate(),
  }))
}

// Keep a fixed dataset for consistency
const allDiaries = generateDiaries(50)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get("page") ?? "1", 10)
  const itemPerPage = parseInt(searchParams.get("itemPerPage") ?? "10", 10)

  const totalItems = allDiaries.length
  const totalPages = Math.ceil(totalItems / itemPerPage)
  const start = (page - 1) * itemPerPage
  const end = start + itemPerPage
  const items = allDiaries.slice(start, end)

  return NextResponse.json({
    items,
    pagination: {
      page,
      itemPerPage,
      totalItems,
      totalPages,
      nextPage: page < totalPages ? page + 1 : null,
      prevPage: page > 1 ? page - 1 : null,
    },
  })
}
// Example: /api/my-diarys?page=2&itemPerPage=5