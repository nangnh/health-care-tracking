"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useEffect, useRef, useState } from "react"
import { ProgressData } from "@/lib/type"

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

export function ProgressChart() {
  const [data, setData] = useState<ProgressData[]>([])
  const [loading, setLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const aspectRatio = containerRef.current
    ? containerRef.current.offsetWidth / (containerRef.current.offsetHeight || 1)
    : 16 / 7

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await fetch("/api/progress")
        const progressData = await response.json()
        setData(progressData)
      } catch (error) {
        console.error("Error fetching progress:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProgress()
  }, [])

  if (loading) {
    return (
      <div className="w-full h-full p-4">
        <div className="w-full h-[312px] flex items-center justify-center">
          <p className="text-lg text-white">Loading...</p>
        </div>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-[312px] flex items-center justify-center text-sm text-muted">
        No data available.
      </div>
    )
  }

  return (
    <div className="w-full h-full py-2 pr-8" ref={containerRef}>
      <ChartContainer config={chartConfig} aspect={aspectRatio} style={{ height: 308 }}>
        <LineChart data={data}>
          <CartesianGrid stroke="var(--color-gray-400)" vertical={true} horizontal={false} />
          <XAxis
            dataKey="month"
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
      </ChartContainer>
    </div>
  )
}
