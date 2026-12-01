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
  const overlayEnabled = settings.heroOverlayEnabled !== false;
  const overlayStrength = settings.heroOverlayStrength || "medium";
  const gradientClass =
    overlayStrength === "strong"
      ? "from-black/95 via-black/70 to-transparent"
      : overlayStrength === "normal"
        ? "from-black/75 via-black/35 to-transparent"
        : "from-black/90 via-black/50 to-transparent";

  const keyHighlights = [
    "Sanad Mutqin Tahfidz 30 Juz",
    "Bilingual Arab & Inggris Aktif",
    "Kurikulum Resmi Kemenag & Pondok",
    "Bimbingan PTN & Timur Tengah",
  ];

  return (
    <section className="relative overflow-hidden pt-0 pb-6 sm:pb-10 lg:py-16 border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 order-2 lg:order-1">
            <p
              className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase animate-fade-up"
              style={{ animationDelay: "0ms" }}
            >
              {(settings.eyebrowText || "").replace(/â€¢|Â€¢|Â•/g, "•") || "AKREDITASI B • MADRASAH ALIYAH BERBASIS PESANTREN"}
            </p>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-[#0F3D2E] font-editorial leading-[1.15] tracking-tight animate-fade-up"
              style={{ animationDelay: "70ms" }}
            >
              {settings.heroHeadline}
            </h1>

            <p
              className="text-base sm:text-lg text-[#55606D] leading-relaxed max-w-2xl font-normal animate-fade-up"
              style={{ animationDelay: "140ms" }}
            >
              {settings.heroDescription}
            </p>

            <ul
              className="pt-3 border-t border-[#E5E2DC] grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-2 text-[11px] sm:text-sm text-[#1E242B] max-w-2xl animate-fade-up"
              style={{ animationDelay: "210ms" }}
            >
              {keyHighlights.map((point) => (
                <li key={point} className="flex items-start sm:items-center gap-1.5 sm:gap-2 font-medium leading-snug">
                  <Check className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 animate-fade-up"
              style={{ animationDelay: "270ms" }}
            >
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

            <div
              className="hidden md:flex items-center gap-2 text-xs text-[#55606D] animate-fade-up"
              style={{ animationDelay: "320ms" }}
            >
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

          <div
            className="lg:col-span-5 animate-scale-up order-1 lg:order-2 -mx-4 sm:-mx-6 lg:mx-0"
            style={{ animationDelay: "90ms" }}
          >
            <div
              className="relative w-full group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative p-0 lg:p-2 bg-transparent lg:bg-white rounded-none lg:rounded-xl border-0 lg:border lg:border-[#E5E2DC] lg:group-hover:border-[#C5A059] shadow-none lg:shadow-sm transition-all duration-300">
                <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] w-full overflow-hidden rounded-none lg:rounded-lg bg-[#0A291E]">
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
                          className="object-cover object-[50%_20%]"
                        />
                      </div>
                    );
                  })}

                  <div
                    className={`absolute inset-x-0 bottom-0 z-10 pointer-events-none ${
                      overlayEnabled
                        ? `h-[58%] sm:h-[52%] bg-gradient-to-t ${gradientClass}`
                        : "h-16 bg-gradient-to-t from-black/50 to-transparent"
                    }`}
                    aria-hidden="true"
                  />

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Slide foto sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#0A291E] text-white flex items-center justify-center border border-white/25 transition-opacity opacity-75 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#C5A059] shadow-md"
                      >
                        <ChevronLeft className="w-5 h-5 text-[#FAF9F6]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Slide foto berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#0A291E] text-white flex items-center justify-center border border-white/25 transition-opacity opacity-75 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#C5A059] shadow-md"
                      >
                        <ChevronRight className="w-5 h-5 text-[#FAF9F6]" aria-hidden="true" />
                      </button>

                      <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs text-white text-[11px] font-semibold border border-white/15">
                        {activeSlide + 1} / {slides.length}
                      </span>
                    </>
                  )}

                  {(overlayEnabled || slides.length > 1) && (
                    <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6 lg:p-4 space-y-2">
                      {overlayEnabled && (currentSlide.title || currentSlide.caption || settings.heroImageCaption) && (
                        <div className="space-y-1 max-w-2xl">
                          {currentSlide.title && (
                            <span className="text-xs sm:text-sm font-bold text-[#F5D68E] tracking-wide block drop-shadow-xs">
                              {currentSlide.title}
                            </span>
                          )}
                          {(currentSlide.caption || settings.heroImageCaption) && (
                            <p className="text-xs sm:text-sm lg:text-xs font-medium !text-white leading-relaxed line-clamp-3 drop-shadow-xs">
                              {currentSlide.caption || settings.heroImageCaption}
                            </p>
                          )}
                        </div>
                      )}

                      {slides.length > 1 && (
                        <div className="flex items-center gap-1 pt-0.5">
                          {slides.map((s, idx) => {
                            const isActive = idx === activeSlide;
                            return (
                              <button
                                key={s.id || idx}
                                type="button"
                                onClick={() => setActiveSlide(idx)}
                                aria-label={`Buka slide foto ${idx + 1}: ${s.title || "Dokumentasi"}`}
                                className="p-1 flex items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                              >
                                <span
                                  className={`h-1.5 rounded-full transition-all duration-300 block ${
                                    isActive
                                      ? "w-6 bg-[#C5A059]"
                                      : "w-1.5 bg-white/60 hover:bg-white"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {!overlayEnabled && (
                <div className="mt-3 mx-4 sm:mx-6 lg:mx-0 flex items-start gap-2.5 text-xs text-[#55606D] bg-[#F3F1EC] p-3 rounded-lg border border-[#E5E2DC]">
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
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
