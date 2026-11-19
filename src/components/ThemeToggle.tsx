"use client";

import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "admin-sidebar" | "admin-header" | "login";
}

export default function ThemeToggle({
  className = "",
  showLabel = false,
  variant = "default",
}: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hasDarkClass = document.documentElement.classList.contains("dark");
    setIsDark(hasDarkClass);

    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ isDark?: boolean }>;
      if (customEvent?.detail?.isDark !== undefined) {
        setIsDark(customEvent.detail.isDark);
      } else {
        setIsDark(document.documentElement.classList.contains("dark"));
      }
    };

    window.addEventListener("theme-change", handleThemeChange);
    window.addEventListener("storage", handleThemeChange);

    return () => {
      window.removeEventListener("theme-change", handleThemeChange);
      window.removeEventListener("storage", handleThemeChange);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);

    if (nextDark) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme_mode", "dark");
      } catch {
        // Safe fallback if local storage is restricted
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme_mode", "light");
      } catch {
        // Safe fallback if local storage is restricted
      }
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("theme-change", { detail: { isDark: nextDark } })
      );
    }
  };

  // Placeholder while mounting to avoid layout shift
  if (!mounted) {
    if (variant === "admin-sidebar") {
      return (
        <div
          className={`w-full h-11 rounded-lg border border-[#D4AF37]/20 bg-[#153E75]/40 animate-pulse ${className}`}
          aria-hidden="true"
        />
      );
    }
    return (
      <div
        className={`w-11 h-11 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] opacity-60 ${className}`}
        aria-hidden="true"
      />
    );
  }

  // Variant 1: Admin Sidebar (Tailored specifically for the CMS Sidebar)
  if (variant === "admin-sidebar") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Beralih ke mode terang panel admin" : "Beralih ke mode gelap panel admin"}
        title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all min-h-[44px] cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
          isDark
            ? "bg-[#153E75]/80 hover:bg-[#153E75] border border-[#D4AF37]/50 text-[#FAF9F6]"
            : "bg-[#153E75]/60 hover:bg-[#153E75] border border-[#D4AF37]/30 text-[#FAF9F6]"
        } ${className}`}
      >
        <div className="flex items-center gap-2.5">
          {isDark ? (
            <Sun className="w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-300 hover:rotate-45" />
          ) : (
            <Moon className="w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-300 hover:-rotate-12" />
          )}
          <span className="text-xs font-semibold">
            {isDark ? "Mode Terang" : "Mode Gelap"}
          </span>
        </div>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
            isDark
              ? "bg-[#D4AF37] text-[#0D274C]"
              : "bg-white/15 text-[#D4AF37] border border-[#D4AF37]/40"
          }`}
        >
          {isDark ? "Aktif: Gelap" : "Aktif: Terang"}
        </span>
      </button>
    );
  }

  // Variant 2: Admin Top Header & Mobile Bar
  if (variant === "admin-header") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
        title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
        className={`inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#E5E2DC] bg-white text-[#153E75] hover:bg-[#FAF9F6] hover:border-[#D4AF37] transition-all min-h-[44px] min-w-[44px] shadow-xs cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-300 hover:rotate-45" />
        ) : (
          <Moon className="w-4 h-4 text-[#153E75] shrink-0 transition-transform duration-300 hover:-rotate-12" />
        )}
        <span className="text-xs font-bold hidden sm:inline">
          {isDark ? "Mode Terang" : "Mode Gelap"}
        </span>
      </button>
    );
  }

  // Variant 3: Login Screen
  if (variant === "login") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
        title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E5E2DC] bg-white text-[#153E75] hover:border-[#D4AF37] hover:bg-[#FAF9F6] text-xs font-bold transition-all min-h-[44px] shadow-sm cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-[#D4AF37] shrink-0" />
        ) : (
          <Moon className="w-4 h-4 text-[#153E75] shrink-0" />
        )}
        <span>{isDark ? "Mode Terang" : "Mode Gelap"}</span>
      </button>
    );
  }

  // Variant 4: Default (Public Website)
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
      title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
      className={`inline-flex items-center justify-center gap-2 p-2.5 rounded-lg border border-[#E5E2DC] bg-white text-[#0F3D2E] hover:bg-[#F3F1EC] hover:border-[#C5A059] transition-all min-h-[44px] min-w-[44px] shadow-2xs focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer ${className}`}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-[#C5A059] transition-transform duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 text-[#0F3D2E] transition-transform duration-300 hover:-rotate-12" />
      )}
      {showLabel && (
        <span className="text-xs font-semibold">
          {isDark ? "Mode Terang" : "Mode Gelap"}
        </span>
      )}
    </button>
  );
}
