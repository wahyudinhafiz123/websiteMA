"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Award,
  ChevronLeft,
  ChevronRight,
  Camera,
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
    caption: "Eksplorasi sains modern dan praktikum biologi serta fisika terpadu di laboratorium madrasah",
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

  // Determine slides: if settings has configured heroSlider, use it; otherwise fallback
  const slides: HeroSlideItem[] =
    settings.heroSlider && settings.heroSlider.length > 0
      ? settings.heroSlider
      : [
          {
            id: "slide-primary",
            imageUrl: settings.heroImageUrl || "/images/hero-santri.jpg",
            title: "Tahfidz Al-Qur'an",
            caption: settings.heroImageCaption || defaultHeroSlides[0].caption,
          },
          ...defaultHeroSlides.slice(1),
        ];

  // Auto-play interval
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

  // Touch swipe support for mobile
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

  return (
    <section className="relative overflow-hidden pt-5 pb-5 sm:pt-8 sm:pb-12 md:py-16 lg:py-20 border-b border-[#E5E2DC] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 md:gap-6 lg:gap-8 items-center">
          
          {/* Left Editorial Text Column (7 Cols) - Pada Mobile Berada di Bawah Gambar, Tablet & Desktop Berdampingan */}
          <div className="md:col-span-7 space-y-3 sm:space-y-5 lg:space-y-6 animate-fade-up order-2 md:order-1">
            
            {/* Editorial Identity Kicker (Clean typographic eyebrow without decorative pulsing dot) */}
            <p className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase">
              {(settings.eyebrowText || "").replace(/â€¢|Â€¢|Â•/g, "•") || "AKREDITASI B • MADRASAH ALIYAH BERBASIS PESANTREN"}
            </p>

            {/* Main Editorial H1 Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#0F3D2E] font-editorial leading-[1.15] tracking-tight">
              {settings.heroHeadline}
            </h1>

            {/* Honest Narrative Description */}
            <p className="text-base sm:text-lg text-[#55606D] leading-relaxed max-w-2xl font-normal">
              {settings.heroDescription}
            </p>

            {/* Quick Features List */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5 pt-0 sm:pt-2 text-xs sm:text-sm text-[#1E242B] w-full">
              <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] transition-all shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F3D2E] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[11px] sm:text-xs md:text-sm leading-tight text-[#1E242B]">
                  Sanad Mutqin Tahfidz 30 Juz
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] transition-all shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F3D2E] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[11px] sm:text-xs md:text-sm leading-tight text-[#1E242B]">
                  Bilingual Arab &amp; Inggris Aktif
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] transition-all shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F3D2E] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[11px] sm:text-xs md:text-sm leading-tight text-[#1E242B]">
                  Kurikulum Resmi Kemenag &amp; Pondok
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] transition-all shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F3D2E] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[11px] sm:text-xs md:text-sm leading-tight text-[#1E242B]">
                  Bimbingan PTN &amp; Timur Tengah
                </span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="pt-1 sm:pt-3 grid grid-cols-2 gap-2 sm:gap-3 w-full">
              <a
                href="#ppdb"
                onClick={(e) => handleClick(e, "ppdb")}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-[#0F3D2E] text-white font-semibold text-xs sm:text-sm hover:bg-[#0A291E] hover:shadow-md hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px] text-center w-full"
              >
                <span className="truncate">Informasi PPDB</span>
              </a>

              <a
                href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-[#157A3D] text-white font-semibold text-xs sm:text-sm hover:bg-[#106130] hover:shadow-md hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px] text-center w-full"
              >
                <MessageCircle className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                <span className="truncate">Konsultasi WhatsApp</span>
              </a>
            </div>

            <div className="pt-1 hidden md:block">
              <a
                href="#ppdb"
                onClick={(e) => handleClick(e, "ppdb")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#55606D] hover:text-[#0F3D2E] underline underline-offset-4 py-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <span>Sudah mendaftar? Klik di sini untuk cek status berkas Anda.</span>
              </a>
            </div>
          </div>

          {/* Right Column: Animated Editorial Carousel Frame (5 Cols) - Pada Mobile Berada di Atas Judul, Tablet & Desktop Berdampingan */}
          <div className="md:col-span-5 animate-scale-up order-1 md:order-2">
            <div
              className="relative mx-auto max-w-md md:max-w-none group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              
              {/* Subtle double border framing */}
              <div className="relative p-2 bg-white rounded-lg border border-[#E5E2DC] group-hover:border-[#C5A059] shadow-sm group-hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden rounded-md bg-[#0A291E]">
                  
                  {/* Slides with Crossfade Animation */}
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
                          alt={slide.caption || "Dokumentasi Kampus MA Ihya' As-Sunnah Singkut"}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          priority={idx === 0}
                          fetchPriority={idx === 0 ? "high" : "auto"}
                          className={`object-cover transition-transform duration-[6000ms] ease-out ${
                            isActive ? "scale-105" : "scale-100"
                          }`}
                        />
                      </div>
                    );
                  })}
                  
                  {/* Floating Trust Badge Top Left */}
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0F3D2E]/95 text-white text-[11px] font-bold border border-[#C5A059]/60 shadow-md">
                    <Award className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span>Akreditasi B (Kemenag RI)</span>
                  </div>

                  {/* Slide Counter Badge Top Right */}
                  {slides.length > 1 && (
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1 rounded bg-[#0A291E]/90 text-white text-[10px] font-semibold border border-white/20 shadow-md">
                      <span className="text-[#C5A059] font-bold">{activeSlide + 1}</span>
                      <span className="text-white/60">/</span>
                      <span>{slides.length}</span>
                    </div>
                  )}

                  {/* Previous & Next Navigation Buttons (Show on hover or tap) */}
                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Slide foto sebelumnya"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0A291E]/85 hover:bg-[#0F3D2E] text-white flex items-center justify-center border border-white/20 transition-all opacity-80 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#C5A059] hover:scale-105 shadow-md"
                      >
                        <ChevronLeft className="w-5 h-5 text-[#FAF9F6]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Slide foto berikutnya"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0A291E]/85 hover:bg-[#0F3D2E] text-white flex items-center justify-center border border-white/20 transition-all opacity-80 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#C5A059] hover:scale-105 shadow-md"
                      >
                        <ChevronRight className="w-5 h-5 text-[#FAF9F6]" aria-hidden="true" />
                      </button>
                    </>
                  )}

                  {/* Floating Security Badge Bottom Overlay */}
                  <div className="absolute bottom-12 inset-x-3 z-20 p-3 rounded-lg bg-[#0A291E]/95 text-white border border-white/20 shadow-lg text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold text-[#FAF9F6] tracking-wide">
                        100% Asrama Bebas Distraksi Gadget
                      </span>
                    </div>
                    <p className="text-[11px] text-[#E5E2DC] leading-snug">
                      Pendampingan musyrif 24 jam, pembiasaan sholat berjamaah di masjid, dan adab islami terjaga.
                    </p>
                  </div>

                  {/* Dots Navigation Bar at Bottom */}
                  {slides.length > 1 && (
                    <div className="absolute bottom-3 inset-x-0 z-20 flex items-center justify-center gap-1.5 px-3">
                      {slides.map((s, idx) => {
                        const isActive = idx === activeSlide;
                        return (
                          <button
                            key={s.id || idx}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`Buka slide foto ${idx + 1}: ${s.title || "Dokumentasi"}`}
                            className="p-1 min-h-[44px] min-w-[28px] flex items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                          >
                            <span
                              className={`h-1.5 rounded-full transition-all duration-300 block ${
                                isActive
                                  ? "w-6 bg-[#C5A059] shadow-sm"
                                  : "w-2 bg-white/50 hover:bg-white/80"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Subtle Corner Accents */}
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#C5A059]/80 pointer-events-none" aria-hidden="true" />
                </div>
              </div>

              {/* Dynamic Photo Caption Note with Slide Info (Desktop & Tablet) */}
              <div className="mt-3 hidden md:flex items-start gap-2 text-xs text-[#55606D] bg-[#F3F1EC] p-3 rounded border border-[#E5E2DC] transition-all duration-300">
                <span className="font-semibold text-[#0F3D2E] shrink-0 flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
                  <span>Dokumentasi:</span>
                </span>
                <span className="text-[#1E242B] font-medium transition-opacity duration-300">
                  {currentSlide.caption || settings.heroImageCaption}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
