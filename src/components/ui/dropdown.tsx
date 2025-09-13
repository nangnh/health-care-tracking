"use client";

import { cn } from "@/lib/style";
import React, { useEffect, useImperativeHandle, useRef, useState } from "react";

interface DropDownProps {
  triggerButton?: React.ReactNode;
  triggerLabel?: string;
  children: React.ReactNode;
  align?: "left" | "right";
  className?: string;
  triggerClassName?: string;
  bodyClassName?: string;
}

export interface DropDownRef {
  open: boolean;
  setOpen: () => void;
  insideRef: React.RefObject<HTMLDivElement | null>;
}

const DropDown = React.forwardRef<DropDownRef, DropDownProps>(
  ({ triggerButton, triggerLabel, children, align = "right", className = "", triggerClassName = "cursor-pointer", bodyClassName = "" }, ref) => {
    const [open, setOpen] = useState(false);
    const insideRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (insideRef.current && !insideRef.current.contains(event.target as Node)) {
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

    useImperativeHandle(ref, () => {
      return {
        open,
        insideRef,
        setOpen: () => setOpen((v) => !v),
      };
    }, [open]);

    return (
      <div ref={insideRef} className={cn("relative inline-block", className)}>
        {triggerLabel && (
          <button type="button" onClick={() => setOpen((prev) => !prev)} className={triggerClassName}>
            {triggerLabel}
          </button>
        )}
        {triggerButton && triggerButton}
        {open && (
          <div
            className={cn(
              "absolute z-50 mt-0 min-w-[160px] rounded-md shadow-card",
              align === "right" ? "right-0" : "left-0",
              bodyClassName
            )}
          >
            {children}
          </div>
        )}
      </div>
    );
  }
);

DropDown.displayName = "DropDown";
export default DropDown;
