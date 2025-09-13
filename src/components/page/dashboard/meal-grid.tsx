"use client"
import { Button } from "@/components/ui/button"
import { MealData } from "@/lib/type"
import Image from "next/image"
import { Fragment, useEffect, useState } from "react"
import { MealCategories } from "./meal-categories"

export function MealGrid() {
  const [mealData, setMealData] = useState<MealData[]>([])
  const [loading, setLoading] = useState(true)
  const defaultPagination = { page: 1, itemPerPage: 8, total: 0, totalPages: 0 }
  const [pagination, setPagination] = useState(defaultPagination)
  const [category, setCategory] = useState("All")
  const items = mealData.filter((meal) => category === "All" || meal.type === category).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const fetchMoreMeals = async () => {
    setLoading(true)
    try {
      const nextPage = pagination.page + 1
      const url = `/api/meals?page=${nextPage}&itemPerPage=${pagination.itemPerPage}?type=${category}`
      const response = await fetch(url)
      const data = await response.json()
      setMealData((prevMeals) => [...prevMeals, ...data.items])
      setPagination(data.pagination)
    } catch (error) {
      console.error("Error fetching more meals:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = (selectedCategory: string) => {
    if (selectedCategory === category) {
      // Toggle off filter if the same category is selected
      setCategory("All")
      return
    }
    setCategory(selectedCategory)
  }

  useEffect(() => {
    const fetchInitialMeals = async () => {
      setPagination(defaultPagination)
      setLoading(true)
      await fetchMoreMeals()
    }
    fetchInitialMeals()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  if (!loading && mealData?.length === 0) {
    return <div className="text-center py-8">No meals available.</div>
  }

  return (
    <Fragment>
      {/* Meal Categories */}
      <MealCategories onFilter={handleFilter} />
      {/* Meal Grid */}
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((meal, index) => (
            <div key={`meal-${meal.id}-${index}`} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div className="relative w-full h-full">
                <Image
                  src={meal.image}
                  alt={`${meal.type} meal`}
                  width={234}
                  height={234}
                  className="w-full h-[234px] object-cover"
                />
                <div className="absolute bottom-0 left-0 bg-primary-300 text-white px-[10px] py-2 text-base">
                  {meal.date}.{meal.type}
                </div>
              </div>
            </div>
          ))}
          {
            loading && Array.from({ length: 4 - mealData.length % 4 }).map((_, index) => (
              <div key={index} className="overflow-hidden hover:shadow-md transition-shadow animate-pulse">
                <div className="relative w-full h-full">
                  <div className="w-full h-[234px] bg-gray-200"></div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
      {/* Loadmore Button */}
      <div className="text-center mb-16">
        <Button className="h-full rounded-lg bg-linear-to-b from-primary-400 to-primary-300" onClick={fetchMoreMeals} disabled={loading || pagination.page >= pagination.totalPages}>
          <span className="px-12 py-1.5 text-lg text-white font-hiragino ">記録をもっと見る</span>
        </Button>
      </div>
    </Fragment>
  )
}
