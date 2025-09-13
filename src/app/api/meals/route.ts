import { NextResponse } from "next/server"

const mealTypes = ["Morning", "Lunch", "Dinner", "Snack"]
const descriptions = [
  "Healthy breakfast sandwich with avocado",
  "Traditional Japanese bento box",
  "Colorful healthy lunch plate",
  "Japanese dinner set with rice",
  "Light healthy ramen bowl",
  "Healthy dessert option",
  "Fresh salad bowl with chicken",
  "Grilled salmon with veggies",
]
const mealImages = [
  "/images/m01.jpg",
  "/images/l03.jpg",
  "/images/d01.jpg",
  "/images/d02.jpg",
  "/images/l01.jpg",
  "/images/l02.jpg",
  "/images/l03.jpg",
  "/images/s01.jpg",
]

function randomMeal(id: number) {
  const type = mealTypes[Math.floor(Math.random() * mealTypes.length)]
  const date = `05.${String(Math.floor(Math.random() * 30) + 1).padStart(2, "0")}`
  const calories = Math.floor(Math.random() * 300) + 200
  const description = descriptions[Math.floor(Math.random() * descriptions.length)]
  const image = mealImages[Math.floor(Math.random() * mealImages.length)]

  return {
    id: `meal-${id}`,
    date,
    type,
    image,
    calories,
    description,
  }
}

// Generate mock meals
function generateMeals(count: number) {
  return Array.from({ length: count }, (_, i) => randomMeal(i + 1))
}

// GET with pagination
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get("page") || "1", 10)
  const itemPerPage = parseInt(searchParams.get("itemPerPage") || "10", 10)
  const typeFilter = searchParams.get("type")

  const allMeals = generateMeals(100) // mock 100 meals
  let filteredMeals = allMeals

  // Apply filter
  if (typeFilter && mealTypes.includes(typeFilter)) {
    filteredMeals = filteredMeals.filter(
      (meal) => meal.type.toLowerCase() === typeFilter.toLowerCase()
    )
  }

  // Apply pagination
  const start = (page - 1) * itemPerPage
  const end = start + itemPerPage
  const paginatedMeals = filteredMeals.slice(start, start + end)

  return NextResponse.json({
    pagination: {
      page,
      itemPerPage,
      total: allMeals.length,
      totalPages: Math.ceil(allMeals.length / itemPerPage),
    },
    items: paginatedMeals,
  })
}
