"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      title="Kembali ke atas"
      aria-label="Kembali ke atas halaman"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0F3D2E]/90 hover:bg-[#0A291E] text-[#C5A059] border border-[#C5A059] shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] flex items-center justify-center animate-fade-up"
    >
      <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
    </button>
  );
}
