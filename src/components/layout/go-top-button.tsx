"use client";
import { useEffect, useState } from "react";
import ArrowTopIcon from "../icons/arrow-top-icon";

const GoTopButton = () => {
  // Only show button when scrolled down
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!isVisible) {
    return null;
  }
  

  return (
    <button
      className="fixed bottom-[50%] right-6 lg:right-20 bg-transparent text-white rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors duration-300 z-50 cursor-pointer"
      aria-label="Go to top"
      onClick={handleClick}
    >
      <ArrowTopIcon />
    </button>
  );
};

export default GoTopButton;