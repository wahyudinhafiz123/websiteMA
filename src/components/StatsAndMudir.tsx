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
    <section id="profil" className="py-6 sm:py-10 lg:py-16 bg-[#FAF9F6] border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8 lg:space-y-12">
        
        {/* Bilah Statistik Institusi dengan Animasi Counter (Rapi di Mobile 2x2, Desktop 4 Kolom) */}
        <div className="bg-[#0F3D2E] text-white rounded-xl p-3 sm:p-5 lg:p-6 border border-[#C5A059]/40 shadow-xs">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-8 divide-x-0 sm:divide-x divide-[#C5A059]/20">
            {statsList.map((st, i) => {
              const IconComp = st.icon;
              return (
                <div
                  key={i}
                  className={`flex items-center sm:items-start gap-2.5 sm:gap-3 p-1 sm:p-2 ${
                    i > 0 ? "sm:pl-4 lg:pl-6" : ""
                  }`}
                >
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded bg-[#0A291E] border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] shrink-0">
                    <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-lg sm:text-2xl lg:text-3xl font-bold font-editorial text-[#FAF9F6] tracking-tight leading-tight">
                      <CounterNumber value={st.value} />
                    </div>
                    <h3 className="text-[11px] sm:text-xs lg:text-sm font-semibold text-[#C5A059] leading-tight truncate mt-0.5">
                      {st.label}
                    </h3>
                    <p className="hidden sm:block text-[11px] text-[#E5E2DC]/80 mt-0.5 leading-relaxed truncate">
                      {st.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kalam Mudir Madrasah (Mobile: Foto & Kata-kata Berdampingan dalam 1 Layar Ringkas) */}
        <div className="bg-white rounded-xl border border-[#E5E2DC] p-3.5 sm:p-6 lg:p-10 shadow-xs">
          <div className="flex flex-row items-center sm:items-start lg:grid lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-10">
            
            {/* Foto Potret Kepala Madrasah (Dikecilkan di Mobile, Berdampingan) */}
            <div className="w-24 sm:w-36 md:w-44 lg:w-full lg:col-span-4 shrink-0">
              <div className="relative aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden rounded-lg bg-[#0A291E] border border-[#E5E2DC] shadow-xs">
                <Image
                  src={settings.mudirPhotoUrl || "/images/kepala-madrasah.jpg"}
                  alt={`Potret ${settings.mudirName}`}
                  fill
                  sizes="(max-width: 640px) 100px, (max-width: 1024px) 180px, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 border border-[#C5A059]/30 pointer-events-none rounded-lg" />
              </div>
            </div>

            {/* Tulisan Kata-kata Kalam Mudir (Di Samping Foto pada Mode Mobile) */}
            <div className="flex-1 min-w-0 space-y-1.5 sm:space-y-3 lg:space-y-5 lg:col-span-8">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold tracking-wider text-[#C5A059] uppercase">
                <Quote className="w-3 h-3 sm:w-4 sm:h-4 text-[#C5A059] rotate-180 shrink-0" aria-hidden="true" />
                <span>Kalam Mudir Madrasah</span>
              </div>

              {/* Kutipan Utama */}
              <blockquote className="text-xs sm:text-base md:text-lg lg:text-xl font-editorial text-[#0F3D2E] leading-snug sm:leading-relaxed italic line-clamp-4 sm:line-clamp-none">
                &ldquo;{settings.mudirQuote}&rdquo;
              </blockquote>

              <div className="pt-1.5 sm:pt-2 border-t border-[#E5E2DC]">
                <h4 className="text-xs sm:text-base lg:text-lg font-bold text-[#1E242B] font-editorial leading-tight">
                  {settings.mudirName}
                </h4>
                <p className="text-[10px] sm:text-xs lg:text-sm font-medium text-[#55606D] truncate">
                  {settings.mudirTitle}
                </p>
              </div>

              {/* Detail Visi & Misi Ringkas (Hanya Tampil di Tablet & Desktop agar Mobile Cukup 1 Layar) */}
              <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#55606D] bg-[#FAF9F6] p-3 rounded-lg border border-[#E5E2DC]">
                <div>
                  <span className="font-bold text-[#0F3D2E] block text-xs mb-0.5">Visi Madrasah</span>
                  Mewujudkan madrasah unggul berakidah salafush shalih, berakhlak karimah, mahir berbahasa Arab, dan kompetitif dalam sains teknologi.
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block text-xs mb-0.5">Misi Utama</span>
                  Menyelenggarakan halaqah tahfidz sanad, pengajaran kitab mu&apos;tabarah, serta pembelajaran sains terintegrasi nilai keislaman.
                </div>
              </div>

              <div className="pt-0.5 sm:pt-1">
                <a
                  href="/siswa-guru#gtk"
                  className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs lg:text-sm font-semibold text-[#0F3D2E] hover:text-[#C5A059] transition-colors py-1 min-h-[32px] sm:min-h-[40px]"
                >
                  <span>Lihat Dewan Asatidz dan Tenaga Pendidik</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
