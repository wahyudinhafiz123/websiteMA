"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowRight,
  X,
  BookOpen,
  Film,
  Play,
  Pause,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Eye,
} from "lucide-react";
import { Post, Agenda } from "@/lib/db";

interface WartaAgendaProps {
  posts: Post[];
  agendas: Agenda[];
  onNavigate?: (sectionId: string) => void;
}

function getEmbedUrl(url?: string): string {
  if (!url) return "";
  if (url.includes("youtube.com/watch?v=")) {
    return url.replace("watch?v=", "embed/").split("&")[0];
  }
  if (url.includes("youtu.be/")) {
    return "https://www.youtube.com/embed/" + url.split("youtu.be/")[1].split("?")[0];
  }
  return url;
}

export default function WartaAgenda({ posts, agendas, onNavigate }: WartaAgendaProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [activePost, setActivePost] = useState<Post | null>(null);
  const [selectedAgenda, setSelectedAgenda] = useState<Agenda | null>(null);

  const categories = ["Semua", "Berita", "Prestasi Santri", "Pengumuman Resmi", "Kajian & Artikel"];

  const filteredPosts = posts.filter((p) => {
    if (selectedCategory === "Semua") return true;
    return p.category === selectedCategory;
  });

  const featuredPost = filteredPosts.find((p) => p.isFeatured) || filteredPosts[0];
  const supportingPosts = filteredPosts.filter((p) => p.id !== featuredPost?.id);

  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Periksa posisi gulir carousel dan cari kartu yang sedang aktif
  const checkScrollState = () => {
    const container = carouselRef.current;
    if (!container) return;

    const children = Array.from(container.children) as HTMLElement[];
    if (!children.length) return;

    const containerLeft = container.getBoundingClientRect().left;
    let closestIndex = 0;
    let minDistance = Infinity;

    children.forEach((child, idx) => {
      const childLeft = child.getBoundingClientRect().left;
      const distance = Math.abs(childLeft - containerLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveSlideIndex(closestIndex);
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    checkScrollState();
    el.addEventListener("scroll", checkScrollState, { passive: true });
    window.addEventListener("resize", checkScrollState);
    return () => {
      el.removeEventListener("scroll", checkScrollState);
      window.removeEventListener("resize", checkScrollState);
    };
  }, [supportingPosts.length]);

  // Reset posisi gulir saat kategori warta berganti
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
    setActiveSlideIndex(0);
  }, [selectedCategory]);

  const scrollToSlide = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const children = Array.from(container.children) as HTMLElement[];
    if (!children.length) return;

    const validIndex = Math.max(0, Math.min(index, children.length - 1));
    const target = children[validIndex];
    if (target) {
      const containerLeft = container.getBoundingClientRect().left;
      const targetLeft = target.getBoundingClientRect().left;
      const scrollTarget = container.scrollLeft + (targetLeft - containerLeft);

      container.scrollTo({
        left: Math.max(0, scrollTarget),
        behavior: "smooth",
      });
      setActiveSlideIndex(validIndex);
    }
  };

  const handleNext = () => {
    const container = carouselRef.current;
    if (!container) return;
    const children = Array.from(container.children) as HTMLElement[];
    if (!children.length) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    // Jika sudah di ujung kanan atau kartu terakhir, gulir kembali ke kartu pertama
    if (scrollLeft >= scrollWidth - clientWidth - 15) {
      scrollToSlide(0);
      return;
    }

    const containerLeft = container.getBoundingClientRect().left;
    let nextIndex = -1;
    for (let i = 0; i < children.length; i++) {
      const childLeftRel = children[i].getBoundingClientRect().left - containerLeft;
      if (childLeftRel > 20) {
        nextIndex = i;
        break;
      }
    }

    if (nextIndex !== -1) {
      scrollToSlide(nextIndex);
    } else {
      scrollToSlide(0);
    }
  };

  const handlePrev = () => {
    const container = carouselRef.current;
    if (!container) return;
    const children = Array.from(container.children) as HTMLElement[];
    if (!children.length) return;

    const { scrollLeft } = container;
    // Jika di awal, gulir ke kartu terakhir
    if (scrollLeft <= 15) {
      scrollToSlide(children.length - 1);
      return;
    }

    const containerLeft = container.getBoundingClientRect().left;
    let prevIndex = -1;
    for (let i = children.length - 1; i >= 0; i--) {
      const childLeftRel = children[i].getBoundingClientRect().left - containerLeft;
      if (childLeftRel < -20) {
        prevIndex = i;
        break;
      }
    }

    if (prevIndex !== -1) {
      scrollToSlide(prevIndex);
    } else {
      scrollToSlide(0);
    }
  };

  // Auto-slide otomatis terus menerus setiap 4 detik (jeda sementara saat kursor membaca kartu)
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      const container = carouselRef.current;
      if (!container) return;

      // Hanya geser jika jumlah kartu melebihi kapasitas layar (overflow)
      if (container.scrollWidth <= container.clientWidth + 10) return;

      handleNext();
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, supportingPosts.length]);

  return (
    <section id="berita" className="py-6 sm:py-12 lg:py-20 bg-[#FAF9F6] border-b border-[#E5E2DC] scroll-mt-20">
      <div id="warta" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-8 lg:space-y-12">
        
        {/* Section Heading & Category Filter: Jarak Rapat di Mobile */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 pb-3 sm:pb-6 border-b border-[#E5E2DC]">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider block mb-1">
              Publikasi dan Informasi Terkini
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Warta &amp; Berita Terkini Madrasah
            </h2>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#55606D]">
              Kabar prestasi santri, pengumuman resmi kepesantrenan, video dokumentasi, dan khazanah kajian ilmiah.
            </p>
          </div>

          {/* Filter Buttons (Desktop & Tablet) */}
          <div className="hidden md:flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Filter kategori warta">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                  selectedCategory === cat
                    ? "bg-[#0F3D2E] text-white shadow-sm"
                    : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Layout: 8 Cols Warta + 4 Cols Agenda */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 md:gap-5 lg:gap-8 items-start">
          
          {/* Main Warta Column (8 Cols) */}
          <div className="md:col-span-8 space-y-6">
            {filteredPosts.length === 0 ? (
              /* Empty State (R-27) */
              <div className="bg-white p-12 rounded-lg border border-[#E5E2DC] text-center space-y-3">
                <BookOpen className="w-10 h-10 text-[#C5A059] mx-auto opacity-70" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#1E242B]">Belum ada warta untuk kategori ini</h3>
                <p className="text-xs text-[#55606D]">
                  Silakan pilih kategori warta lain atau kembali ke kategori Semua.
                </p>
                <button
                  onClick={() => setSelectedCategory("Semua")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-semibold text-white bg-[#0F3D2E] hover:bg-[#0A291E]"
                >
                  Tampilkan Semua Warta
                </button>
              </div>
            ) : (
              <>
                {/* Featured Post Card (Editorial Big Photo / Video) */}
                {featuredPost && (
                  <article className="bg-white rounded-lg border border-[#E5E2DC] overflow-hidden shadow-sm hover:border-[#C5A059] transition-all group card-lift">
                    <div className="relative aspect-[16/9] w-full bg-[#0A291E] overflow-hidden">
                      <Image
                        src={featuredPost.thumbnailUrl}
                        alt={featuredPost.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover img-zoom"
                      />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 rounded text-xs font-bold bg-[#0F3D2E] text-[#FAF9F6] border border-[#C5A059]/40 shadow-sm">
                          {featuredPost.category}
                        </span>
                        {featuredPost.mediaType === "video" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold bg-[#C5A059] text-[#0A291E] shadow-sm animate-badge-pulse">
                            <Film className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Video</span>
                          </span>
                        )}
                      </div>

                      {featuredPost.mediaType === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                          <div className="w-16 h-16 rounded-full bg-[#0F3D2E]/90 border-2 border-[#C5A059] flex items-center justify-center text-[#C5A059] shadow-xl transition-all duration-300 group-hover:scale-115 group-hover:bg-[#0F3D2E]">
                            <Play className="w-7 h-7 ml-1" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4">
                      {/* Meta bar: 1 baris simple & rapi */}
                      <div className="flex items-center gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs text-[#55606D] whitespace-nowrap overflow-hidden">
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                          <span>{featuredPost.publishedAt}</span>
                        </span>
                        <span className="text-[#C5A059] shrink-0 font-bold">•</span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                          <span>{featuredPost.readTime}</span>
                        </span>
                        <span className="text-[#C5A059] shrink-0 font-bold">•</span>
                        <span className="truncate shrink min-w-0">
                          <span className="sm:hidden">Humas MA</span>
                          <span className="hidden sm:inline">Oleh: {featuredPost.author}</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] leading-snug group-hover:text-[#B38E46] transition-colors">
                        {featuredPost.title}
                      </h3>

                      <p className="text-sm text-[#55606D] leading-relaxed">
                        {featuredPost.excerpt}
                      </p>

                      <div className="pt-2">
                        <button
                          onClick={() => setActivePost(featuredPost)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D2E] hover:text-[#C5A059] focus-visible:ring-2 focus-visible:ring-[#C5A059] py-1"
                        >
                          <span>{featuredPost.mediaType === "video" ? "Tonton Video & Baca Ulasan" : "Baca Warta Lengkap"}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                )}
              </>
            )}
          </div>

          {/* Agenda Column (4 Cols) - Desktop & Tablet Saja */}
          <aside id="agenda" className="hidden md:block md:col-span-4 bg-white rounded-lg border border-[#E5E2DC] p-4 sm:p-5 lg:p-6 space-y-4 sm:space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  Agenda Terdekat
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#55606D] bg-[#F3F1EC] px-2 py-0.5 rounded">
                Semester Ganjil
              </span>
            </div>

            {/* Hanya Tampilkan 3 Agenda Terdekat */}
            <div className="space-y-2 sm:space-y-3.5">
              {agendas.slice(0, 3).map((agenda) => {
                const parts = agenda.startDate.split(" ");
                const day = parts[0] || "10";
                const month = parts[1] ? parts[1].substring(0, 3).toUpperCase() : "AGD";

                return (
                  <div
                    key={agenda.id}
                    className="p-2.5 sm:p-3.5 rounded border border-[#E5E2DC] bg-[#FAF9F6] flex gap-2.5 sm:gap-3.5 items-start hover:border-[#C5A059] transition-all card-lift"
                  >
                    {/* Date Block */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded bg-[#0F3D2E] text-white flex flex-col items-center justify-center shrink-0 border border-[#C5A059]/40 shadow-xs">
                      <span className="text-sm sm:text-base font-bold font-editorial leading-none">{day}</span>
                      <span className="text-[9px] sm:text-[10px] text-[#C5A059] font-semibold tracking-wider">{month}</span>
                    </div>

                    <div className="space-y-1 min-w-0 flex-1">
                      <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider block">
                        {agenda.category}
                      </span>
                      <h4
                        onClick={() => {
                          if (typeof window !== "undefined" && window.innerWidth < 640) {
                            setSelectedAgenda(agenda);
                          }
                        }}
                        className="text-sm font-normal text-black leading-snug line-clamp-2 cursor-pointer sm:cursor-default"
                      >
                        {agenda.title}
                      </h4>
                      <p className="text-xs text-[#55606D] line-clamp-2 hidden sm:block">
                        {agenda.description}
                      </p>
                      <p className="text-[11px] text-[#55606D] italic pt-0.5 truncate hidden sm:block">
                        Lokasi: {agenda.location}
                      </p>
                    </div>

                    {/* Ikon Mata di Sebelah Kanan untuk Mode Mobile */}
                    <button
                      type="button"
                      onClick={() => setSelectedAgenda(agenda)}
                      className="sm:hidden self-center p-1.5 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] text-[#0F3D2E] hover:text-[#C5A059] transition-all shrink-0 shadow-2xs min-w-[32px] min-h-[32px] flex items-center justify-center"
                      title="Lihat selengkapnya"
                      aria-label={`Lihat selengkapnya: ${agenda.title}`}
                    >
                      <Eye className="w-4 h-4 text-black hover:text-[#C5A059]" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Tombol Lihat Yang Lain */}
            <div className="pt-3 border-t border-[#E5E2DC] text-center">
              <Link
                href="/kalender"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("kalender");
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded text-xs font-bold text-white bg-[#0F3D2E] hover:bg-[#0A291E] border border-[#0F3D2E] hover:border-[#C5A059] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 min-h-[44px] group"
              >
                <Calendar className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                <span>Lihat Yang Lain</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </aside>

        </div>

        {/* Row 2: Supporting News Carousel / Slide Bergulir (Jarak Rapat di Mobile) */}
        {supportingPosts.length > 0 && (
          <div className="space-y-2 sm:space-y-4 pt-3 sm:pt-6 lg:pt-8 border-t border-[#E5E2DC]">
            {/* Header: Rata Tengah Penuh di Mode Desktop dan Mobile */}
            <div className="text-center max-w-xl mx-auto space-y-1.5 px-4">
              <div className="inline-flex items-center justify-center gap-2 mx-auto">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                  Warta Terkait Lainnya
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F3F1EC] text-[#55606D] border border-[#E5E2DC]">
                  {supportingPosts.length} Warta
                </span>
              </div>
              <p className="text-[11px] text-[#55606D] text-center">
                Geser ke samping atau nikmati tayangan slide warta madrasah yang bergulir otomatis.
              </p>
            </div>

            {/* Horizontal Scroll Track: 3 Kolom Sejajar di Desktop (lg:w-[calc(33.333%-16px)]) */}
            <div
              ref={carouselRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onTouchStart={() => setIsHovered(true)}
              onTouchEnd={() => {
                setTimeout(() => setIsHovered(false), 2500);
              }}
              className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-lg"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
              tabIndex={0}
              aria-label="Daftar warta bergulir"
            >
              {supportingPosts.map((post) => (
                <article
                  key={post.id}
                  className="group w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-lg border border-[#E5E2DC] overflow-hidden hover:border-[#C5A059] transition-all duration-300 flex flex-col justify-between card-lift"
                >
                  <div>
                    {/* Gambar Utama / Foto Depan Berita */}
                    <div className="relative aspect-[16/10] w-full bg-[#0A291E] overflow-hidden">
                      <Image
                        src={post.thumbnailUrl}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover img-zoom group-hover:scale-105 transition-transform duration-500 ease-out"
                        onError={(e) => {
                          (e.target as any).src =
                            "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Overlaid Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#0F3D2E]/90 text-white backdrop-blur-xs border border-white/20 shadow-xs">
                          {post.category}
                        </span>
                        {post.mediaType === "video" && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold bg-[#C5A059] text-[#0A291E] shadow-xs">
                            <Film className="w-3 h-3" />
                            <span>Video</span>
                          </span>
                        )}
                      </div>

                      {/* Center Play Icon for Video */}
                      {post.mediaType === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-10 h-10 rounded-full bg-[#0F3D2E]/85 border border-[#C5A059] flex items-center justify-center text-[#C5A059] shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Play className="w-4 h-4 ml-0.5" />
                          </div>
                        </div>
                      )}

                      {/* Bottom Date Overlay */}
                      <div className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white/90 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-[#C5A059]" />
                        <span>{post.publishedAt}</span>
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-4 sm:p-5 space-y-2">
                      <h4 className="text-base font-bold font-editorial text-[#0F3D2E] leading-snug line-clamp-2 group-hover:text-[#B38E46] transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-xs text-[#55606D] line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="p-4 sm:p-5 pt-0 border-t border-[#E5E2DC] mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D2E] group-hover:text-[#C5A059] transition-colors min-h-[44px]"
                    >
                      <span>
                        {post.mediaType === "video" ? "Tonton Video" : "Baca Selengkapnya"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                    <span className="text-[11px] text-[#55606D]">
                      {post.readTime}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination Dots */}
            {supportingPosts.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                {supportingPosts.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => {
                      scrollToSlide(dotIdx);
                      setIsHovered(true);
                      setTimeout(() => setIsHovered(false), 3000);
                    }}
                    aria-label={`Buka slide warta ${dotIdx + 1}`}
                    className="min-h-[32px] sm:min-h-[44px] min-w-[20px] sm:min-w-[24px] flex items-center justify-center group focus:outline-none"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlideIndex === dotIdx
                          ? "w-7 bg-[#0F3D2E] shadow-xs"
                          : "w-2 bg-[#D4CEBF] group-hover:bg-[#C5A059]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MODE MOBILE ONLY: Agenda Terdekat 1 Baris Running di Bawah Warta */}
        {agendas.length > 0 && (
          <div className="md:hidden pt-3 border-t border-[#E5E2DC] space-y-2">
            {/* Header Mini & Link Kalender */}
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F3D2E]">
                <Calendar className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                <span>Agenda Terdekat</span>
                <span className="text-[10px] font-semibold text-[#55606D] bg-[#F3F1EC] px-1.5 py-0.5 rounded">
                  Semester Ganjil
                </span>
              </div>
              <Link
                href="/kalender"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("kalender");
                  }
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F3D2E] hover:text-[#C5A059]"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
              </Link>
            </div>

            {/* 1 Baris Running Marquee */}
            <div className="bg-[#0F3D2E] text-white rounded-xl p-2 sm:p-2.5 border border-[#C5A059]/40 shadow-xs overflow-hidden">
              <div className="relative overflow-hidden py-0.5">
                <div
                  className="animate-marquee whitespace-nowrap text-xs text-[#FAF9F6] flex items-center"
                  style={{ animationDuration: "35s" }}
                >
                  {[...agendas, ...agendas, ...agendas].map((agenda, idx) => {
                    const parts = agenda.startDate.split(" ");
                    const day = parts[0] || "10";
                    const month = parts[1] ? parts[1].substring(0, 3).toUpperCase() : "AGD";

                    return (
                      <button
                        key={`${agenda.id}-${idx}`}
                        type="button"
                        onClick={() => setSelectedAgenda(agenda)}
                        className="inline-flex items-center gap-2 px-3 py-1 mr-3 rounded-lg bg-white/10 hover:bg-[#C5A059] hover:text-[#0A291E] transition-all text-xs border border-white/10 text-white shrink-0 group/item text-left focus:outline-none"
                      >
                        <span className="font-bold text-[#C5A059] group-hover/item:text-[#0A291E] text-[10px] bg-[#0A291E] group-hover/item:bg-white/90 px-1.5 py-0.5 rounded uppercase shrink-0">
                          {day} {month}
                        </span>
                        <span className="font-medium text-[#FAF9F6] group-hover/item:text-[#0A291E] truncate max-w-[220px]">
                          {agenda.title}
                        </span>
                        <span className="text-[10px] text-[#C5A059] group-hover/item:text-[#0A291E] shrink-0 font-semibold">
                          • {agenda.category}
                        </span>
                        <Eye className="w-3.5 h-3.5 text-[#C5A059] group-hover/item:text-[#0A291E] shrink-0" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Modal Detail Warta (Photo or Video Player) */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-post-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onKeyDown={(e) => {
            if (e.key === "Escape") setActivePost(null);
          }}
        >
          <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-lg border border-[#E5E2DC] shadow-xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold bg-[#F3F1EC] text-[#0F3D2E]">
                    {activePost.category}
                  </span>
                  {activePost.mediaType === "video" && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-[#C5A059] text-[#0A291E]">
                      <Film className="w-3 h-3" />
                      <span>Video Dokumentasi</span>
                    </span>
                  )}
                </div>
                <h3 id="modal-post-title" className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E]">
                  {activePost.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#55606D] pt-1">
                  <span>{activePost.publishedAt}</span>
                  <span>•</span>
                  <span>Oleh: {activePost.author}</span>
                </div>
              </div>

              <button
                onClick={() => setActivePost(null)}
                className="p-2 text-[#55606D] hover:text-[#1E242B] rounded-full hover:bg-[#F3F1EC] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Tutup jendela warta"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Media Player: Video if mediaType === "video", else Photo */}
            {activePost.mediaType === "video" && activePost.videoUrl ? (
              <div className="relative aspect-[16/9] w-full rounded bg-black overflow-hidden border border-[#E5E2DC]">
                {activePost.videoUrl.endsWith(".mp4") ? (
                  <video src={activePost.videoUrl} controls className="w-full h-full object-cover" />
                ) : (
                  <iframe
                    src={getEmbedUrl(activePost.videoUrl)}
                    title={activePost.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            ) : (
              <div className="relative aspect-[16/9] w-full rounded bg-[#0A291E] overflow-hidden border border-[#E5E2DC]">
                <Image
                  src={activePost.thumbnailUrl}
                  alt={activePost.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="text-sm sm:text-base text-[#1E242B] leading-relaxed space-y-4">
              <p>{activePost.content}</p>
            </div>

            <div className="pt-4 border-t border-[#E5E2DC] flex justify-end">
              <button
                onClick={() => setActivePost(null)}
                className="px-5 py-2.5 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] min-h-[44px]"
              >
                Tutup Warta
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detail Agenda */}
      {selectedAgenda && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-agenda-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedAgenda(null);
          }}
          onClick={() => setSelectedAgenda(null)}
        >
          <div
            className="bg-white max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-lg border border-[#E5E2DC] shadow-xl p-5 sm:p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E5E2DC] pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded bg-[#0F3D2E] text-white flex flex-col items-center justify-center shrink-0 border border-[#C5A059]/40 shadow-xs">
                  <span className="text-base font-bold font-editorial leading-none">
                    {selectedAgenda.startDate.split(" ")[0] || "10"}
                  </span>
                  <span className="text-[10px] text-[#C5A059] font-semibold tracking-wider">
                    {selectedAgenda.startDate.split(" ")[1]?.substring(0, 3).toUpperCase() || "AGD"}
                  </span>
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[#F3F1EC] text-[#C5A059] uppercase tracking-wider">
                    {selectedAgenda.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-[#55606D] mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>
                      {selectedAgenda.startDate} {selectedAgenda.endDate ? `- ${selectedAgenda.endDate}` : ""}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAgenda(null)}
                className="p-1.5 text-[#55606D] hover:text-[#1E242B] rounded-full hover:bg-[#F3F1EC] transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                aria-label="Tutup jendela detail agenda"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <h3 id="modal-agenda-title" className="text-lg sm:text-xl font-bold font-editorial text-[#0F3D2E] leading-snug">
                {selectedAgenda.title}
              </h3>

              {selectedAgenda.location && (
                <div className="flex items-center gap-2 text-xs text-[#0F3D2E] bg-[#FAF9F6] p-2.5 rounded border border-[#E5E2DC]">
                  <span className="font-bold text-[#C5A059]">Lokasi:</span>
                  <span>{selectedAgenda.location}</span>
                </div>
              )}

              <div className="text-sm text-[#55606D] leading-relaxed pt-1">
                <p>{selectedAgenda.description}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E2DC] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedAgenda(null)}
                className="px-4 py-2 rounded text-xs font-semibold text-[#55606D] hover:bg-[#F3F1EC] transition-colors min-h-[38px]"
              >
                Tutup
              </button>
              <Link
                href="/kalender"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("kalender");
                  }
                  setSelectedAgenda(null);
                }}
                className="px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] flex items-center gap-1.5 min-h-[38px]"
              >
                <span>Lihat Semua Agenda</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
