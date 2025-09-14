"use client"

import { Button } from "@/components/ui/button";
import { dayjs } from "@/lib/datetime";
import { Fragment, useEffect, useState, useTransition } from "react";

type Diary = {
  id: string;
  title: string;
  description: string;
  createdAt: string; // ISO date string
}

export function MyDiary() {
  const [isLoading, startTransition] = useTransition()
  const [myDiarys, setDiaryData] = useState<Diary[]>([])
  const [loading, setLoading] = useState(true)
  const defaultPagination = { page: 1, itemPerPage: 8, total: 0, totalPages: 0 }
  const [pagination, setPagination] = useState(defaultPagination)
  const sortedDiarys = myDiarys.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const fetchMoreDiarys = async () => {
    try {
      const url = `/api/my-diarys?page=${pagination.page}&itemPerPage=${pagination.itemPerPage}`
      const response = await fetch(url)
      const data = await response.json()
        
      setDiaryData((prevDiarys) => [...prevDiarys, ...data.items])
      setPagination(data.pagination)
    } catch (error) {
      console.error("Error fetching diarys:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchInitialMyDiarys = async () => {
      setPagination(defaultPagination)
      setLoading(true)
      startTransition(async() => {
        await fetchMoreDiarys()
      })
    }
    fetchInitialMyDiarys()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
   <Fragment>
     <div className="w-full h-full flex flex-col">
        {/* Header */}
        <div className="text-left text-white uppercase">
          <h1 className="text-[22px] text-dark-500 font-inter">My Diary</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {sortedDiarys.map((diary, index) => (
            <div key={`${diary.id}-${index}`} className="relative flex flex-col border-2 border-gray-300 p-4 transition" >
              <div className="font-inter">{dayjs(diary.createdAt).locale("ja").format("YYYY.MM.DD")}</div>
              <div className="font-inter">{dayjs(diary.createdAt).locale("ja").format("HH:mm")}</div>
              <p className="text-dark-500 text-[12px] text-wrap font-hiragino">{diary.title}</p>
              <p className="text-dark-500 text-[12px] text-wrap line-clamp-4 font-hiragino">{diary.description}</p>
            </div>
          ))}
          {
            loading && isLoading && Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="relative flex flex-col border-2 border-gray-300 p-4 transition animate-pulse">
                <div className="font-inter bg-gray-300 h-4 w-24 mb-2 rounded"></div>
                <div className="font-inter bg-gray-300 h-4 w-16 mb-2 rounded"></div>
                <div className="bg-gray-300 h-16 w-full mb-2 rounded"></div>
              </div>)
            )
          }
        </div>
      </div>
      {/* See More */}
      <div className="text-center mt-6 mb-16">
        <Button className="h-full rounded-lg bg-linear-to-b from-primary-400 to-primary-300" onClick={fetchMoreDiarys} disabled={loading || isLoading || pagination.page >= pagination.totalPages}>
          <span className="px-12 py-1.5 text-lg text-white font-hiragino ">自分の日記をもっと見る</span>
        </Button>
      </div>
   </Fragment>
  )
}
