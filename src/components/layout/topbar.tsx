"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import MemoIcon from "../icons/memo-icon";
import ChallengeIcon from "../icons/challenge-icon";
import InfoIcon from "../icons/info-icon";
import MenuDropdown from "./menu-dropdown";
import { cn } from "@/lib/style";


type NavItem = {
  name: string;
  href: string;
  icon?: React.ReactNode;
};

const TopBar = () => {
  const pathName = usePathname();

  const items: NavItem[] = [
    { name: "自分の記録", href: "/my-record", icon: <MemoIcon /> },//my-record 
    { name: "チャレンジ", href: "/challenge", icon: <ChallengeIcon /> },
    { name: "お知らせ", href: "/column", icon: <InfoIcon /> }, // column
  ];

  return (
    <div className="fixed top-0 left-0 w-full h-20 bg-dark-500 shadow-box z-50 flex items-center mx-auto px-4 md:px-20 lg:px-40">
      <Link href="/">
        <div className="w-36 h-16 flex items-center">
          <Image src="/images/logo.png" alt="Logo" width={109} height={40} className="ml-4" />
        </div>
      </Link>
      {/* Add navigation links or user profile here */}
      <div className="ml-auto mr-4 flex">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn("w-40 h-12 flex flex-row items-center hover:text-primary-600 transition-colors duration-300 gap-2 cursor-pointer", (pathName === item.href ? "text-primary-600" : "text-white"))}
          >
            {item.icon}
            <span className="text-base font-hiragino">{item.name}</span>
          </Link>
        ))}
      </div>
      <MenuDropdown />
    </div>
  );
};

export default TopBar;