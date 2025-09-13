"use client";
import Image from "next/image";
import Link from "next/link";

import { BodyRecordChart } from "@/components/page/my-record/body-record-chart";
import { MyDiary } from "@/components/page/my-record/my-diary";
import { MyExercise } from "@/components/page/my-record/my-exercise";

const MyRecordPage = () => {
  const sections = [
    { id: "body-record", title: "BODY RECORD", action: "自分のカラダの記録", bg: "/images/MyRecommend-1.jpg" },
    { id: "my-exercise", title: "MY EXERCISE", action: "自分のカラダの記録", bg: "/images/MyRecommend-2.jpg" },
    { id: "my-diary", title: "MY DIARY", action: "自分のカラダの記録", bg: "/images/MyRecommend-3.jpg" },
  ];

  return (
    <div className="container max-w-[960px] mx-auto px-4 py-8 space-y-14">
      {/* Sections */}
      <div className="w-full flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
        {sections.map((section) => (
          <Link href={`#${section.id}`} key={section.id}>
            <div className="relative w-[240px] h-[240px]">
              <Image src={section.bg} alt="exercise" className="w-full h-full object-cover grayscale" width={240} height={240} />

              <div className="absolute inset-0 rotate-0 opacity-100 mix-blend-luminosity bg-black/50"></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h2 className="text-yellow-400 font-bold">{section.title}</h2>
                <p className="bg-orange-400 text-white px-3 py-1 text-sm mt-2">{section.action}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Body Record Chart */}
      <section id="body-record">
        <BodyRecordChart />
      </section>
      
      {/* My Exercise */}
      <section id="my-exercise">
        <MyExercise />
      </section>

      {/* My Diary */}
      <section id="my-diary">
        <MyDiary />
      </section>
    </div>
  );
};

export default MyRecordPage;