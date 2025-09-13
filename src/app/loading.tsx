"use client";

import LogoPulseSpinner from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="w-screen h-screen relative">
      <LogoPulseSpinner />
    </div>
  )
}