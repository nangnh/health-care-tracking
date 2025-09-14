"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ProgressData } from "@/lib/type";

const CHART_HEIGHT = 308;

const chartConfig = {
  bodyFat: {
    label: "体脂肪率",
    color: "hsl(var(--chart-1))",
  },
  weight: {
    label: "体重",
    color: "hsl(var(--chart-2))",
  },
};

export function ProgressChart() {
  const [data, setData] = useState<ProgressData[]>([]);
  const [loading, setLoading] = useState(true);

  // ref to the wrapper that constrains the chart width
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // aspect ratio = width / height. We'll compute width at runtime and use fixed height.
  const [aspectRatio, setAspectRatio] = useState<number>(() => 16 / 7);

  // simple debounce helper
  const resizeTimerRef = useRef<number | null>(null);
  const debounceMs = 80;

  // fetch data (unchanged)
  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch("/api/progress", { signal: controller.signal });
        const json = await res.json();
        if (!mounted) return;
        setData(json);
      } catch (err) {
        if ((err as any).name !== "AbortError") console.error("Error fetching progress:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  // function to measure and update aspect ratio
  const measureAndUpdate = () => {
    const node = wrapperRef.current;
    if (!node) return;

    // measure width; use fixed chart height
    const rect = node.getBoundingClientRect();
    const width = rect.width || node.offsetWidth || 0;
    if (width <= 0 || CHART_HEIGHT <= 0) return;

    const newAspect = width / CHART_HEIGHT;

    // tiny threshold to avoid setState for negligible changes
    setAspectRatio((prev) => (Math.abs(prev - newAspect) > 0.01 ? newAspect : prev));
  };

  // measure initial size synchronously after paint/layout to avoid flicker
  useLayoutEffect(() => {
    // initial measurement
    measureAndUpdate();
  }, []);

  // Re-measure when data changes (chart may reflow)
  useLayoutEffect(() => {
    measureAndUpdate();
  }, [data?.length]);

  // Observe container size changes (ResizeObserver) + fallback to window resize
  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    const onResize = () => {
      if (resizeTimerRef.current) {
        window.clearTimeout(resizeTimerRef.current);
      }
      // debounce measurement
      resizeTimerRef.current = window.setTimeout(() => {
        measureAndUpdate();
        resizeTimerRef.current = null;
      }, debounceMs);
    };

    let ro: ResizeObserver | null = null;

    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(onResize);
      ro.observe(node);
    } else {
      // fallback
      window.addEventListener("resize", onResize);
    }

    return () => {
      if (ro) {
        ro.disconnect();
        ro = null;
      } else {
        window.removeEventListener("resize", onResize);
      }
      if (resizeTimerRef.current) {
        window.clearTimeout(resizeTimerRef.current);
        resizeTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wrapperRef.current]);

  // UI rendering
  if (loading) {
    return (
      <div className="w-full h-full p-4">
        <div className="w-full h-[312px] flex items-center justify-center">
          <p className="text-lg text-white">Loading...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-[312px] flex items-center justify-center text-sm text-muted">
        No data available.
      </div>
    );
  }

  return (
    <div className="w-full h-full pt-2 pr-8" ref={wrapperRef}>
      {/* pass the computed aspect to ChartContainer */}
      <ChartContainer config={chartConfig} aspect={aspectRatio} style={{ height: CHART_HEIGHT }}>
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
  );
}
