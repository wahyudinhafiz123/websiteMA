"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Check,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Camera,
  ArrowRight,
} from "lucide-react";
import { SiteSettings, HeroSlideItem } from "@/lib/db";

interface HeroSectionProps {
  settings: SiteSettings;
  onNavigate?: (sectionId: string) => void;
}

const defaultHeroSlides: HeroSlideItem[] = [
  {
    id: "slide-1",
    imageUrl: "/images/hero-santri.jpg",
    title: "Mushaf Tahfidz Al-Qur'an",
    caption: "Dokumentasi halaqah tahfidz Al-Qur'an pagi santri di Masjid Kampus MA Ihya' As-Sunnah Singkut",
  },
  {
    id: "slide-2",
    imageUrl: "/images/hero-santri-halaqah.jpg",
    title: "Halaqah Qur'an Bersanad",
    caption: "Suasana santri menyimak setoran hafalan Al-Qur'an bersama asatidz di halaqah masjid madrasah",
  },
  {
    id: "slide-3",
    imageUrl: "/images/gallery/lab-sains.jpg",
    title: "Praktikum Sains & Riset KSM",
    caption: "Eksplorasi sains modern dan praktikum biologi serta fisika di laboratorium madrasah",
  },
  {
    id: "slide-4",
    imageUrl: "/images/kajian-adab.jpg",
    title: "Pembinaan Adab & Turats",
    caption: "Pembiasaan adab islami dan pengkajian kitab turats ulama salaf dalam kehidupan asrama 24 jam",
  },
];

export default function HeroSection({ settings, onNavigate }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleClick = (e: React.MouseEvent, id: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  const whatsappMessage = encodeURIComponent(
    "Assalamu'alaikum Warahmatullahi Wabarakatuh, Panitia PPDB MA Ihya' As-Sunnah Singkut. Saya calon wali santri ingin berkonsultasi mengenai pendaftaran santri baru."
  );

  const slides: HeroSlideItem[] =
    settings.heroSlider && settings.heroSlider.length > 0
      ? settings.heroSlider
      : [
          {
            id: "slide-primary",
            imageUrl: settings.heroImageUrl || "/images/hero-santri.jpg",
            title: "Dokumentasi Madrasah",
            caption: settings.heroImageCaption || defaultHeroSlides[0].caption,
          },
          ...defaultHeroSlides.slice(1),
        ];

  const intervalSeconds = settings.heroSliderInterval ?? 5;

  useEffect(() => {
    if (slides.length <= 1 || isPaused || intervalSeconds <= 0) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, Math.max(3, intervalSeconds) * 1000);

    return () => clearInterval(timer);
  }, [slides.length, isPaused, intervalSeconds]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }
    touchStartX.current = null;
  };

  const currentSlide = slides[activeSlide] || slides[0];

  const keyHighlights = [
    "Sanad Mutqin Tahfidz 30 Juz",
    "Bilingual Arab & Inggris Aktif",
    "Kurikulum Resmi Kemenag & Pondok",
    "Bimbingan PTN & Timur Tengah",
  ];

  return (
    <section className="relative overflow-hidden pt-5 pb-6 sm:pt-8 sm:pb-12 md:py-14 lg:py-16 border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-8 lg:gap-10 items-center">
          <div className="md:col-span-7 space-y-4 sm:space-y-5 animate-fade-up order-2 md:order-1">
            <p className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase">
              {(settings.eyebrowText || "").replace(/â€¢|Â€¢|Â•/g, "•") || "AKREDITASI B • MADRASAH ALIYAH BERBASIS PESANTREN"}
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-[#0F3D2E] font-editorial leading-[1.15] tracking-tight">
              {settings.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#55606D] leading-relaxed max-w-2xl font-normal">
              {settings.heroDescription}
            </p>

            <ul className="pt-3 border-t border-[#E5E2DC] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-[#1E242B] max-w-2xl">
              {keyHighlights.map((point) => (
                <li key={point} className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#ppdb"
                onClick={(e) => handleClick(e, "ppdb")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F3D2E] text-white font-semibold text-xs sm:text-sm hover:bg-[#0A291E] hover:shadow-md transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
              >
                <span>Informasi &amp; Daftar PPDB</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#E5E2DC] text-[#0F3D2E] font-semibold text-xs sm:text-sm hover:border-[#C5A059] hover:bg-[#F3F1EC] transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-[#157A3D] shrink-0" aria-hidden="true" />
                <span>Konsultasi Panitia</span>
              </a>
            </div>

            <div className="hidden md:flex items-center gap-2 text-xs text-[#55606D]">
              <span>Sudah mendaftar?</span>
              <a
                href="#ppdb"
                onClick={(e) => handleClick(e, "ppdb")}
                className="font-semibold text-[#0F3D2E] hover:text-[#85641F] dark:hover:text-[#C5A059] underline underline-offset-4 py-1 focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                Cek status berkas
              </a>
            </div>
          </div>

          <div className="md:col-span-5 animate-scale-up order-1 md:order-2">
            <div
              className="relative mx-auto max-w-md md:max-w-none group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative p-2 bg-white rounded-xl border border-[#E5E2DC] group-hover:border-[#C5A059] shadow-sm transition-all duration-300">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#0A291E]">
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <div
                        key={slide.id || idx}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          isActive
                            ? "opacity-100 z-10 pointer-events-auto"
                            : "opacity-0 z-0 pointer-events-none"
                        }`}
                        aria-hidden={!isActive}
                      >
                        <Image
                          src={slide.imageUrl}
                          alt={slide.caption || currentSlide.title || "Dokumentasi Kampus MA Ihya' As-Sunnah Singkut"}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          priority={idx === 0}
                          fetchPriority={idx === 0 ? "high" : "auto"}
                          className="object-cover"
                        />
                      </div>
                    );
                  })}

                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent z-10 pointer-events-none" aria-hidden="true" />

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Slide foto sebelumnya"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0A291E] text-white flex items-center justify-center border border-white/25 transition-opacity opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#C5A059] shadow-md"
                      >
                        <ChevronLeft className="w-5 h-5 text-[#FAF9F6]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Slide foto berikutnya"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0A291E] text-white flex items-center justify-center border border-white/25 transition-opacity opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#C5A059] shadow-md"
                      >
                        <ChevronRight className="w-5 h-5 text-[#FAF9F6]" aria-hidden="true" />
                      </button>

                      <div className="absolute bottom-2.5 inset-x-3 z-20 flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-black/55 text-white text-[10px] font-semibold">
                          {activeSlide + 1} / {slides.length}
                        </span>

                        <div className="flex items-center gap-1">
                          {slides.map((s, idx) => {
                            const isActive = idx === activeSlide;
                            return (
                              <button
                                key={s.id || idx}
                                type="button"
                                onClick={() => setActiveSlide(idx)}
                                aria-label={`Buka slide foto ${idx + 1}: ${s.title || "Dokumentasi"}`}
                                className="p-1.5 flex items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                              >
                                <span
                                  className={`h-1.5 rounded-full transition-all duration-300 block ${
                                    isActive
                                      ? "w-5 bg-[#C5A059]"
                                      : "w-1.5 bg-white/60 hover:bg-white"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-3 hidden md:flex items-start gap-2.5 text-xs text-[#55606D] bg-[#F3F1EC] p-3 rounded-lg border border-[#E5E2DC]">
                <Camera className="w-4 h-4 text-[#85641F] dark:text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-0.5 min-w-0">
                  {currentSlide.title && (
                    <span className="font-bold text-[#0F3D2E] block truncate">
                      {currentSlide.title}
                    </span>
                  )}
                  <span className="text-[#1E242B] leading-relaxed block">
                    {currentSlide.caption || settings.heroImageCaption}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
