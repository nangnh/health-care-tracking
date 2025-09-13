import { NextRequest, NextResponse } from "next/server"

export type Blog = {
  id: string
  summary: string
  content?: string
  imageUrl: string
  tags: string[]
  publishedAt: string
  createdAt: string
  updatedAt: string
  category: string
}

// Sample Japanese-style summaries
const summaries = [
  "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリットとおすすめレシピ",
  "毎日の食事に取り入れたい！簡単で美味しい魚料理レシピ5選",
  "魚を食べることで得られる健康効果とは？専門家が解説！",
  "魚の選び方と保存方法：新鮮な魚を手に入れるためのポイント",
  "魚を使ったダイエットレシピ：ヘルシーで満足感のある食事を楽しもう",
  "美肌に効果あり！？魚に含まれる栄養素が美容に与える影響",
  "健康志向のあなたへ！魚を中心とした食事のすすめ",
  "アンチエイジングに効果的な魚料理とは？",
]

// Tags
const tagOptions = [
  "DHA", "魚料理", "和食", "レシピ", "健康", "美容", "ダイエット", "保存", "アンチエイジング"
]

// Images
const imageUrls = [
  "/images/column-1.jpg",
  "/images/column-2.jpg",
  "/images/column-3.jpg",
  "/images/column-4.jpg",
  "/images/column-5.jpg",
  "/images/column-6.jpg",
  "/images/column-7.jpg",
  "/images/column-8.jpg",
]

// Categories
const categories = ["health", "diet", "beauty", "column"]

// Random date generator (between given dates)
function randomDateISO(startStr: string = "2023-09-01", endStr: string = "2023-11-01"): string {
  const start = new Date(startStr)
  const end = new Date(endStr)
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return date.toISOString()
}

// Random tag picker
function randomTags(): string[] {
  const shuffled = [...tagOptions].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, Math.floor(Math.random() * 3) + 1) // 1–3 tags
}

// Generate mock blog list
function generateBlogs(count: number): Blog[] {
  return Array.from({ length: count }, (_, i) => {
    const summary = summaries[Math.floor(Math.random() * summaries.length)]
    const imageUrl = imageUrls[i % imageUrls.length]
    const createdAt = randomDateISO("2023-09-01", "2023-10-01")
    const updatedAt = randomDateISO(new Date(createdAt).toISOString(), "2023-11-01")
    const publishedAt = randomDateISO(new Date(updatedAt).toISOString(), "2023-11-15")
    const category = categories[i % categories.length]

    return {
      id: `blog-${i + 1}`,
      summary,
      imageUrl,
      tags: randomTags(),
      publishedAt,
      createdAt,
      updatedAt,
      category,
    }
  })
}


export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const category = searchParams.get("category") // e.g., 'health'
  const page = parseInt(searchParams.get("page") || "1", 10)
  const itemPerPage = parseInt(searchParams.get("itemPerPage") || "8", 10)

  let filteredBlogs = generateBlogs(100) // Generate 100 mock blogs

  if (category && categories.includes(category)) {
    filteredBlogs = filteredBlogs.filter((blog) => blog.category === category)
  }

  const start = (page - 1) * itemPerPage
  const end = start + itemPerPage

  const paginated = filteredBlogs.slice(start, end)

  return NextResponse.json({
    items: paginated,
    pagination: {
      total: filteredBlogs.length,
      page,
      itemPerPage,
      hasNext: end < filteredBlogs.length,
    },
  })
}
// Example: /api/blogs?category=health&page=1&itemPerPage=4