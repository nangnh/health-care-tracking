"use client";

import { DataAchievementRate } from "@/components/page/dashboard/data-achievement-rate";
import { MealGrid } from "@/components/page/dashboard/meal-grid";
import { ProgressChart } from "@/components/page/dashboard/progress-chart";

const TopPage = () => {
  return (
    <div className="w-full">
      {/* Hero Section with Food Image and Chart */}
      <div className="w-full h-fit flex flex-col md:flex-row bg-dark-600">
        {/* Food Image Section */}
        <div className="flex-1 min-h-72 md:h-auto md:flex-5/12 relative bg-[url(/images/d01.jpg)] bg-cover bg-center flex items-center justify-center">
          <DataAchievementRate />
        </div>

        {/* Progress Chart */}
        <div className="flex-1 md:flex-7/12">
          <div className="mx-auto w-full sm:w-lg md:w-2xl lg:w-3xl h-auto">
            <ProgressChart />
          </div>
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