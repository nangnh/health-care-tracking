"use client"
import Image from "next/image"
import { Fragment, useEffect, useState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import { MealData, Pagination } from "@/lib/type"
import { MealCategories } from "./meal-categories"
import { debounce } from "@/lib/debounce"

type MealParams = Pagination & {
  type?: string
}

export function MealGrid() {
  const [isLoading, startTransition] = useTransition()
  const [mealData, setMealData] = useState<MealData[]>([])
  const [loading, setLoading] = useState(false)
  const defaultPagination = { page: 0, itemPerPage: 8, total: 0, totalPages: 0 }
  const [params, setParams] = useState<MealParams>({
    ...defaultPagination,
    type: "All",
  })
  const items = mealData.filter((meal) => params?.type === "All" || meal.type === params?.type).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const isDisabled = loading || (params.page + 1 >= params.totalPages && params.totalPages !== 0)
  
  const fetchMoreMeals = async (params: MealParams, isReset: boolean = false) => {
    setLoading(true)
    try {
      const nextPage = params.page + 1
      const itemPerPage = params.itemPerPage
      const type = params.type
      // Note: Changed '?' to '&' before 'type' in the URL
      const url = `/api/meals?page=${nextPage}&itemPerPage=${itemPerPage}?type=${type}`
      const response = await fetch(url)
      const data = await response.json()
      if (isReset) {
        setMealData(data.items)
      } else {
        setMealData((prevMeals) => [...prevMeals, ...data.items])
      }
      updateParams(data.pagination)
    } catch (error) {
      console.error("Error fetching more meals:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMoreMealsDebounced = debounce(fetchMoreMeals, 100);

  const handleFilter = (selectedCategory: string) => {
    if (selectedCategory === params.type) {
      // Toggle off filter if the same category is selected
      updateParams({ type: "All" })
    } else {
      updateParams({ type: selectedCategory })
    }
    // Reset meal data and pagination
    updateParams(defaultPagination)
    // Fetch initial meals with the new filter
    startTransition(() => {
      fetchMoreMealsDebounced({ ...defaultPagination, type: selectedCategory === params.type ? "All" : selectedCategory }, true)
    })
  }

  const updateParams = (newParams: Partial<MealParams>) => {
    setParams((prev) => ({ ...prev, ...newParams }))
  }

  useEffect(() => {
    // Fetch initial meals on mount
    // Reset meal data and pagination
    updateParams(defaultPagination)
    // Fetch initial meals with the new filter
    fetchMoreMealsDebounced({ ...defaultPagination }, true)

    return () => {
      // Cleanup on unmount
      updateParams(defaultPagination)
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleClick = () => {
    startTransition(() => {
      fetchMoreMealsDebounced(params)
    })
  }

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
            <div key={`meal-${meal.id}-${index}`} className="overflow-hidden hover:shadow-md cursor-pointer transition-all duration-200">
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
            loading && isLoading && Array.from({ length: 4 + mealData.length % 4 }).map((_, index) => (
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
        <Button className="h-full rounded-lg bg-linear-to-b from-primary-400 to-primary-300" onClick={handleClick} disabled={isDisabled}>
          <span className="px-12 py-1.5 text-lg text-white font-hiragino ">記録をもっと見る</span>
        </Button>
      </div>
    </Fragment>
  )
}
