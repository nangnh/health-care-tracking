"use client";

import { DataAchievementRate } from "@/components/page/dashboard/data-achievement-rate";
import { MealGrid } from "@/components/page/dashboard/meal-grid";
import { ProgressChart } from "@/components/page/dashboard/progress-chart";

const TopPage = () => {
  return (
    <div className="w-full">
      {/* Hero Section with Food Image and Chart */}
      <div className="w-full flex flex-col lg:flex-row bg-dark-600">
        {/* Food Image Section */}
        <div className="flex-none px-44 py-16 relative bg-[url(/images/d01.jpg)] bg-cover bg-center flex items-center justify-center">
          <DataAchievementRate />
        </div>

        {/* Progress Chart: w-full sm:w-md md:w-xl lg:w-2xl h-auto */}
        <div className="flex-1">
          <ProgressChart />
        </div>
      </div>

      <div className="container max-w-[960px] mx-auto px-4 space-y-6">
        {/* Meal Grid */}
        <MealGrid />
      </div>
    </div>
  );
};

export default TopPage;