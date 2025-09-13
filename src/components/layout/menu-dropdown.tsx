"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import MenuIcon from "../icons/menu-icon";
import DropDown, { DropDownRef } from "@/components/ui/dropdown";
import CloseIcon from "../icons/close-icon";
import { cn } from "@/lib/style";

const MenuDropdown = () => {  
  const ref = useRef<DropDownRef>(null);
  const [open, setOpen] = useState(ref.current?.open || false);
  const pathName = usePathname();

  const navigationItems = [
    { name: "自分の記録", href: "/my-record" },
    { name: "体重グラフ", href: "/graph" },
    { name: "目標", href: "/goal" },
    { name: "選択中のコース", href: "/selected-course" },
    { name: "コラム一覧", href: "/column" },
    { name: "設定", href: "/settings" },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current?.insideRef.current && !ref.current?.insideRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleClick = () => {
    setOpen(true);
    ref.current?.setOpen();
  };

  const handleClose = () => {
    setOpen(false);
    ref.current?.setOpen();
  }

  const renderTriggerButton = () => {
    if (open) {
      return (
        <button className="h-12 cursor-pointer" onClick={handleClose}>
          <CloseIcon />
        </button>
      );
    }

    return (
      <button className="h-12 cursor-pointer" onClick={handleClick}>
        <MenuIcon />
      </button>
    )
  }

  return (
    <DropDown
      ref={ref}
      triggerButton={renderTriggerButton()}
      align="right"
      bodyClassName="min-w-56"
    >
      {navigationItems.map((item) => (
        <Link key={item.name} href={item.href} onClick={handleClose} >
          <button
            aria-label={item.name}
            className={cn("w-full flex flex-col justify-between bg-gray-400 text-white text-lg text-left cursor-pointer hover:bg-gray-400/95")}
          >
            <div className="w-full h-[1px] bg-white opacity-15"></div>
            <span className="pl-8 py-6">{item.name}</span>
            <div className="w-full h-[1px] bg-white opacity-15"></div>
          </button>
        </Link>
      ))}
    </DropDown>
  );
  
}

export default MenuDropdown;