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
      aria-label="Kembali ke atas halaman"
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#0F3D2E] hover:bg-[#0A291E] text-[#C5A059] border-2 border-[#C5A059] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px] min-w-[44px] flex items-center justify-center animate-fade-up"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
