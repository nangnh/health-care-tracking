"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useEffect, useState } from "react"
import { BodyData } from "@/lib/type"
import dayjs from "dayjs"

const chartConfig = {
  bodyFat: {
    label: "体脂肪率",
    color: "hsl(var(--chart-1))",
  },
  weight: {
    label: "体重",
    color: "hsl(var(--chart-2))",
  },
}
const buttonGroups = [
  { label: "日", value: "day" },
  { label: "週", value: "week" },
  { label: "月", value: "month" },
  { label: "年", value: "year" },
]

export function BodyRecordChart() {
  const [selectedRange, setSelectedRange] = useState("month")
  const [bodyData, setBodyData] = useState<BodyData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBodyRecords = async () => {
      try {
        const response = await fetch(`/api/body-records?filter=${selectedRange}`)
        const data = await response.json()
        setBodyData(data)
      } catch (error) {
        console.error("Error fetching body records:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBodyRecords()
  }, [selectedRange])


  // Handle button click to change date range
  const handleRangeChange = (range: string) => {
    setSelectedRange(range)
  }

  if (loading) {
    return (
      <div className="w-full h-80 bg-card rounded-lg p-6 flex items-center justify-center">
        <div className="text-center">Loading body records...</div>
      </div>
    )
  }

  return (
    <div className="w-full h-full py-4 pl-0 pr-6 flex flex-col bg-dark-500">
      {/* Header */}
      <div className="flex flex-row items-center text-left gap-4 pl-6 text-white uppercase">
        <h1 className="text-[15px]">BODY<br />RECORD</h1>
        <h2 className="text-[22px]">{dayjs().format("YYYY.MM.DD")}</h2>
      </div>
      {/* Chart */}
      <ChartContainer config={chartConfig}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={bodyData}>
            <CartesianGrid stroke="var(--color-gray-400)" vertical={true} horizontal={false}/>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-background)", fontSize: 12 }}
            />
            <YAxis axisLine={false} tickLine={false} tick={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="bodyFat"
              stroke="var(--color-chart-2)"
              strokeWidth={2}
              dot={{ fill: "var(--color-chart-2)", strokeWidth: 2, r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="var(--color-chart-4)"
              strokeWidth={2}
              dot={{ fill: "var(--color-chart-4)", strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
      {/* Filter */}
      <div className="flex flex-row items-center gap-4 pl-6">
        {/* Filter date range */}
        {buttonGroups.map((button) => (
          <button
            key={button.value}
            className={`px-5 rounded-2xl text-base cursor-pointer ${
              selectedRange === button.value
                ? "bg-primary-300 text-white"
                : "bg-white text-primary-300 hover:bg-primary-300 hover:text-white"
            }`}
            onClick={() => handleRangeChange(button.value)}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  )
}
