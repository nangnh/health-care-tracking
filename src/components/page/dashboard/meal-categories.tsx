"use client"

import CupIcon from "@/components/icons/cup-icon"
import KnifeIcon from "@/components/icons/knife-icon"

const mealCategories = [
  { name: "Morning", icon: <KnifeIcon />, color: "bg-primary" },
  { name: "Lunch", icon: <KnifeIcon />, color: "bg-primary" },
  { name: "Dinner", icon: <KnifeIcon />, color: "bg-primary" },
  { name: "Snack", icon: <CupIcon />, color: "bg-primary" },
]

export function MealCategories({ onFilter }: { onFilter?: (category: string) => void }) { 
  const handleFilter = (category: string) => {
    if (onFilter) {
      onFilter(category)
    }
  }
  return (
    <div className="flex flex-wrap justify-center gap-16 my-8">
      {mealCategories.map((category) => {
        return (
          <button key={category.name} className="hexagon w-[134px] min-h-[116px] text-center py-3 cursor-pointer" onClick={() => handleFilter(category.name)}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto">
              {category.icon}
            </div>
            <h3 className="text-xl text-white leading-6 font-inter">{category.name}</h3>
          </button>
        )
      })}
    </div>
  )
}
