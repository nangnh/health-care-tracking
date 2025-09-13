"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { dayjs } from "@/lib/datetime";
import { Button } from "@/components/ui/button";

type Category = {
  id: string;
  title: string;
  description: string;
};

type Blog = {
  id: string;
  summary: string;
  content?: string;
  imageUrl: string;
  tags: string[];
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  category: string;
}

const ColumnBlogs = () => {
  const categories: Category[] = [
    { id: "column", title: "RECOMMENDED COLUMN", description: "オススメ" },
    { id: "diet", title: "RECOMMENDED DIET", description: "ダイエット" },
    { id: "beauty", title: "RECOMMENDED BEAUTY", description: "美容" },
    { id: "health", title: "RECOMMENDED HEALTH", description: "健康" },
  ];

  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const defaultPagination = { page: 1, itemPerPage: 8, total: 0, totalPages: 0 }
  const [pagination, setPagination] = useState(defaultPagination)
  const [category, setCategory] = useState("All")

  // sort by publishedAt desc
  const sortedBlogs = blogs.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  
  const fetchMoreBlogs = async (params?: any) => {
    setLoading(true)
    try {
      const nextPage = (params?.page || pagination.page) + 1
      const url = `/api/blogs?page=${nextPage}&itemPerPage=${pagination.itemPerPage}?category=${category}`
      const response = await fetch(url)
      const data = await response.json()
      setBlogs((prevBlogs) => [...prevBlogs, ...data.items])
      setPagination(data.pagination)
    } catch (error) {
      console.error("Error fetching more blogs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = (selectedCategory: string) => {
    if (selectedCategory === category) {
      // Toggle off filter if the same category is selected
      setCategory("All")
      return
    }
    setCategory(selectedCategory)
  }

  useEffect(() => {
    const fetchInitialBlogs = async () => {
      setBlogs([])
      setLoading(true)
      await fetchMoreBlogs(defaultPagination)
    }
    fetchInitialBlogs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  const renderBlogs = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
      {sortedBlogs.map((blog, index) => (
        <div key={`${blog.id}-${index}`}>
          <div className="relative w-full h-40 mb-2">
            <Image width={234} height={234} src={blog.imageUrl} alt={blog.summary} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 bg-primary-300 text-white text-[15px] leading-6 z-10 px-2">
              <span>{dayjs.utc(blog.publishedAt).local().locale("ja").format("YYYY.MM.DD")}</span>
              <span className="ml-2">{dayjs.utc(blog.publishedAt).local().locale("ja").format("HH:mm")}</span>
            </div>
          </div>
          <h3 className="text-[15px] text-dark-500 line-clamp-2 mb-1 font-hiragino">{blog.summary}</h3>
          <div>
            {blog.tags.map((tag, index) => (
              <span key={index} className="text-[12px] text-primary-600 mr-2 leading-6">#{tag}</span>
            ))}
          </div>
        </div>
      ))}
      {
        sortedBlogs.length === 0 && !loading && (
          <div className="col-span-4 text-center text-dark-500">該当する記事がありません。</div>
        )
      }
      {
        loading && Array.from({ length: 4 - blogs.length % 4 }).map((_, index) => (
          <div key={index} className="overflow-hidden hover:shadow-md transition-shadow animate-pulse">
            <div className="relative w-full h-full">
              <div className="w-full h-40 bg-gray-200"></div>
            </div>
            <div className="h-6 bg-gray-200 mt-2 mb-1"></div>
            <div className="h-4 bg-gray-200 w-1/2"></div>
          </div>
        ))
      }
    </div>
  )

  return (
    <div className="container max-w-[960px] mx-auto py-14 space-y-14">
      {/* Sections */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
        {categories.map((category: Category) => (
          <button key={category.id} onClick={() => handleFilter(category.id)} className="focus:outline-none cursor-pointer">
            <div className="relative w-[216px] px-2 py-6 bg-dark-600 text-center">
              <h1 className="text-[22px] text-primary-300 whitespace-pre-line mb-2">{category.title}</h1>
              <div className="w-14 mx-auto border-t border-white mb-2"></div>
              <p className="text-lg text-white">{category.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Blogs */}
      <section id="my-blogs">
        {renderBlogs()}
      </section>

      {/* See More */}
      <div className="text-center">
        <Button className="h-full rounded-lg bg-linear-to-b from-primary-400 to-primary-300" onClick={fetchMoreBlogs} disabled={loading || pagination.page >= pagination.totalPages}>
          <span className="px-12 py-1.5 text-lg text-white font-hiragino ">自分の日記をもっと見る</span>
        </Button>
      </div>
    </div>
  )
}

export default ColumnBlogs