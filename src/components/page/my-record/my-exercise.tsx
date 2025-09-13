"use client"

import dayjs from "dayjs";
import { useEffect, useState } from "react";

type Excersise = {
  id: string;
  title: string;
  duration: number; // in minutes
  caloriesBurned: number; // in kcal
  date: string; // ISO date string
}

export function MyExercise() {
  const [exerciseData, setExerciseData] = useState<Excersise[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const response = await fetch("/api/my-exercises")
        const data = await response.json()
        setExerciseData(data)
      } catch (error) {
        console.error("Error fetching exercises:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchExercises()
  }, [])

  return (
    <div className="w-full h-full py-4 px-6 flex flex-col bg-dark-500">
      {/* Header */}
      <div className="flex flex-row items-center text-left gap-4 text-white uppercase">
        <h1 className="text-[15px]">My<br />Exercise</h1>
        <h2 className="text-[22px]">{dayjs().format("YYYY.MM.DD")}</h2>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-10 pr-6 overflow-y-auto max-h-[400px] scrollbar-custom">
        {exerciseData.map((exercise) => (
          <li
            key={exercise.id}
            className="relative flex justify-between items-center border-b border-gray-200 p-3 transition"
          >
            <div className="w-1 h-1 bg-white rounded-full absolute left-0 top-4/12" />
            <div className="flex flex-col">
              <p className="font-semibold text-white text-[15px]">{exercise.title}</p>
              <p className="text-sm text-primary-300">
                {exercise.caloriesBurned}kcal
              </p>
            </div>
            <div>
              <p className="text-lg text-primary-300">{exercise.duration} min</p>
            </div>
          </li>
        ))}
        {
          loading && (
            <div className="w-full h-80 bg-card rounded-lg p-6 flex items-center justify-center col-span-2">
              <div className="text-center text-white">Loading exercises...</div>
            </div>
          )
        }
      </ul>
    </div>
  )
}
