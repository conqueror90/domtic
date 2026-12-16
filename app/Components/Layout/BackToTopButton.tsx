"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 600) setVisible(true);
      else setVisible(false);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="fixed cursor-pointer bottom-6 right-6 lg:bottom-9 lg:right-9 z-50 p-2.5 sm:p-3 rounded bg-primary text-white shadow-xs hover:bg-primary/90 transition duration-200"
      >
        <ChevronUp size={26} />
      </button>
    )
  );
}
