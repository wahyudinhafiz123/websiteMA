"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Quote, ArrowRight, Award, Users, BookOpen, GraduationCap } from "lucide-react";
import { SiteSettings } from "@/lib/db";

interface StatsAndMudirProps {
  settings: SiteSettings;
}

function CounterNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  // Extract number and suffix from string like "480+", "38", "30 Juz", "94%"
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!target) return;
    let startTimestamp: number | null = null;
    const duration = 1200; // 1.2s smooth animation

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing out cubic: 1 - pow(1 - progress, 3)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.floor(easeOut * target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [target]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsAndMudir({ settings }: StatsAndMudirProps) {
  const statsList = [
    {
      icon: Users,
      value: settings.stats.santriCount,
      label: settings.stats.santriLabel,
      sub: "Berasal dari berbagai daerah di Sumatera",
    },
    {
      icon: Award,
      value: settings.stats.teacherCount,
      label: settings.stats.teacherLabel,
      sub: "Lulusan Timur Tengah dan PTN ternama",
    },
    {
      icon: BookOpen,
      value: settings.stats.tahfidzTarget,
      label: settings.stats.tahfidzLabel,
      sub: "Dengan sanad riwayat mutqin",
    },
    {
      icon: GraduationCap,
      value: settings.stats.gradRate,
      label: settings.stats.gradLabel,
      sub: "Melanjutkan studi tinggi berbeasiswa",
    },
  ];

  return (
    <section id="profil" className="py-16 bg-[#FAF9F6] border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Bilah Statistik Institusi dengan Animasi Counter (Gambar 1: Satu Baris Saja) */}
        <div className="bg-[#0F3D2E] text-white rounded-xl p-4 sm:p-6 lg:p-8 border border-[#C5A059]/40 shadow-sm overflow-hidden">
          <div
            className="flex flex-nowrap items-stretch gap-4 sm:gap-6 lg:gap-8 overflow-x-auto scrollbar-none divide-x divide-[#C5A059]/20 py-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {statsList.map((st, i) => {
              const IconComp = st.icon;
              return (
                <div
                  key={i}
                  className={`min-w-[190px] sm:min-w-[220px] lg:min-w-0 lg:flex-1 shrink-0 ${
                    i > 0 ? "pl-4 sm:pl-6 lg:pl-8" : ""
                  } flex flex-col justify-between`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-1.5 sm:mb-2">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-[#0A291E] border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] shrink-0">
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-bold font-editorial text-[#FAF9F6] tracking-tight">
                      <CounterNumber value={st.value} />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#C5A059] leading-snug">
                      {st.label}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#E5E2DC]/80 mt-0.5 leading-relaxed">
                      {st.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kalam Mudir Madrasah (Split Portrait & Quote) */}
        <div className="bg-white rounded-lg border border-[#E5E2DC] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Foto Potret Kepala Madrasah (4 Cols) */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] max-w-sm mx-auto overflow-hidden rounded bg-[#0A291E] border border-[#E5E2DC]">
                <Image
                  src={settings.mudirPhotoUrl || "/images/kepala-madrasah.jpg"}
                  alt={`Potret ${settings.mudirName}`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 border-2 border-[#C5A059]/20 pointer-events-none rounded" />
              </div>
            </div>

            {/* Kutipan Kalam Mudir & Visi (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#C5A059] uppercase">
                <Quote className="w-5 h-5 text-[#C5A059] rotate-180" aria-hidden="true" />
                <span>Kalam Mudir Madrasah</span>
              </div>

              {/* Kutipan Utama */}
              <blockquote className="text-xl sm:text-2xl md:text-[26px] font-editorial text-[#0F3D2E] leading-relaxed italic">
                &ldquo;{settings.mudirQuote}&rdquo;
              </blockquote>

              <div className="pt-2 border-t border-[#E5E2DC]">
                <h4 className="text-lg font-bold text-[#1E242B] font-editorial">
                  {settings.mudirName}
                </h4>
                <p className="text-sm font-medium text-[#55606D]">
                  {settings.mudirTitle}
                </p>
              </div>

              {/* Detail Visi & Misi Ringkas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#55606D] bg-[#FAF9F6] p-4 rounded border border-[#E5E2DC]">
                <div>
                  <span className="font-bold text-[#0F3D2E] block text-sm mb-1">Visi Madrasah</span>
                  Mewujudkan madrasah unggul berakidah salafush shalih, berakhlak karimah, mahir berbahasa Arab, dan kompetitif dalam sains teknologi.
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block text-sm mb-1">Misi Utama</span>
                  Menyelenggarakan halaqah tahfidz sanad, pengajaran kitab mu&apos;tabarah, serta pembelajaran sains terintegrasi nilai keislaman.
                </div>
              </div>

              <div>
                <a
                  href="#gtk"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D2E] hover:text-[#C5A059] transition-colors focus-visible:ring-2 focus-visible:ring-[#C5A059] py-1 min-h-[44px] items-center"
                >
                  <span>Lihat Dewan Asatidz dan Tenaga Pendidik</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
