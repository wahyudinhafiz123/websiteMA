"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { SiteSettings } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface StatsAndMudirProps {
  settings: SiteSettings;
  totalStudents?: number;
  totalClasses?: number;
  totalStaff?: number;
  totalAlumni?: number;
}

function CounterNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!target) return;
    let startTimestamp: number | null = null;
    const duration = 1200;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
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

export default function StatsAndMudir({
  settings,
  totalStudents,
  totalClasses,
  totalStaff,
  totalAlumni,
}: StatsAndMudirProps) {
  const statsList = [
    {
      value: totalStudents !== undefined ? String(totalStudents) : settings.stats.santriCount,
      label: totalStudents !== undefined ? "Santri Aktif" : settings.stats.santriLabel,
      sub:
        totalClasses !== undefined
          ? `Tersebar di ${totalClasses} rombel kelas X–XII`
          : "Asrama putra & putri terpisah",
    },
    {
      value: totalStaff !== undefined ? String(totalStaff) : settings.stats.teacherCount,
      label: totalStaff !== undefined ? "Tenaga Pendidik & GTK" : settings.stats.teacherLabel,
      sub: "Pengajar pesantren & guru mata pelajaran",
    },
    {
      value: settings.stats.tahfidzTarget,
      label: settings.stats.tahfidzLabel,
      sub: "Pembinaan tahfidz bersanad",
    },
    {
      value: totalAlumni !== undefined ? String(totalAlumni) : settings.stats.gradRate,
      label: totalAlumni !== undefined ? "Profil Alumni & Beasiswa" : settings.stats.gradLabel,
      sub: "Melanjutkan ke PTN & Timur Tengah",
    },
  ];

  return (
    <section id="profil" className="py-6 sm:py-10 lg:py-16 bg-[#FAF9F6] border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-8 lg:space-y-12">

        <ScrollReveal animation="fade-up">
          <div className="bg-white rounded-xl border border-[#E5E2DC] shadow-xs overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {statsList.map((st, i) => (
                <div
                  key={st.label}
                  className={`p-4 sm:p-5 lg:p-6 border-[#E5E2DC] ${
                    i < 2 ? "border-b md:border-b-0" : ""
                  } ${i % 2 === 0 ? "border-r" : ""} md:border-r md:last:border-r-0`}
                >
                  <ScrollReveal animation="fade-up" delay={i * 75}>
                    <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#0F3D2E] tracking-tight leading-none">
                      <CounterNumber value={st.value} />
                    </div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#85641F] dark:text-[#C5A059] leading-snug mt-2">
                      {st.label}
                    </h3>
                    <p className="text-xs text-[#55606D] mt-1 leading-relaxed">
                      {st.sub}
                    </p>
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={100}>
        <div className="bg-white rounded-xl border border-[#E5E2DC] p-4 sm:p-6 lg:p-10 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start md:grid md:grid-cols-12 gap-4 sm:gap-6 lg:gap-10">

            <div className="w-28 sm:w-40 md:w-full md:col-span-4 shrink-0">
              <div className="relative aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden rounded-lg bg-[#F3F1EC] border border-[#E5E2DC] shadow-xs">
                <Image
                  src={settings.mudirPhotoUrl || "/images/kepala-madrasah.jpg"}
                  alt={`Potret ${settings.mudirName}`}
                  fill
                  sizes="(max-width: 640px) 120px, (max-width: 1024px) 180px, 30vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-2.5 sm:space-y-4 lg:space-y-5 md:col-span-8">
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#85641F] dark:text-[#C5A059] uppercase">
                <Quote className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059] rotate-180 shrink-0" aria-hidden="true" />
                <span>Kalam Mudir Madrasah</span>
              </div>

              <blockquote className="text-sm sm:text-base md:text-lg lg:text-xl font-editorial text-[#0F3D2E] leading-relaxed italic">
                &ldquo;{settings.mudirQuote}&rdquo;
              </blockquote>

              <div className="pt-2 border-t border-[#E5E2DC]">
                <h4 className="text-sm sm:text-base lg:text-lg font-bold text-[#1E242B] font-editorial leading-tight">
                  {settings.mudirName}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#55606D] mt-0.5 leading-snug">
                  {settings.mudirTitle}
                </p>
              </div>

              <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#55606D] bg-[#FAF9F6] p-3.5 rounded-lg border border-[#E5E2DC]">
                <div>
                  <span className="font-bold text-[#0F3D2E] block text-xs mb-0.5">Visi Madrasah</span>
                  Mewujudkan madrasah unggul berakidah salafush shalih, berakhlak karimah, mahir berbahasa Arab, dan kompetitif dalam sains teknologi.
                </div>
                <div>
                  <span className="font-bold text-[#0F3D2E] block text-xs mb-0.5">Misi Utama</span>
                  Menyelenggarakan halaqah tahfidz sanad, pengajaran kitab mu&apos;tabarah, serta pembelajaran sains madrasah bernilai keislaman.
                </div>
              </div>

              <div className="pt-0.5 sm:pt-1">
                <a
                  href="/siswa-guru#gtk"
                  className="inline-flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-[#0F3D2E] hover:text-[#85641F] dark:hover:text-[#C5A059] underline underline-offset-4 transition-colors py-2 min-h-[44px]"
                >
                  <span>Lihat Dewan Asatidz dan Tenaga Pendidik</span>
                </a>
              </div>
            </div>

          </div>
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
