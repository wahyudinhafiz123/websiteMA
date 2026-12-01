"use client";

import React, { useState } from "react";
import { Clock, MapPin, Moon, Sun, Sunrise, Sunset, BookOpen, CheckCircle2 } from "lucide-react";
import { DailyScheduleItem } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface JadwalSantriProps {
  schedules: DailyScheduleItem[];
}

export default function JadwalSantri({ schedules }: JadwalSantriProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("Semua Waktu");

  const filters = [
    "Semua Waktu",
    "Ibadah & Tahfidz",
    "Akademik & Sains",
    "Bahasa & Turats",
    "Istirahat & Mandiri",
  ];

  const filtered = schedules.filter((item) => {
    if (selectedFilter === "Semua Waktu") return true;
    return item.category === selectedFilter;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Ibadah & Tahfidz":
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "Akademik & Sains":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "Bahasa & Turats":
        return "bg-amber-100 text-amber-800 border-amber-300";
      case "Istirahat & Mandiri":
        return "bg-stone-100 text-stone-800 border-stone-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <section id="jadwal-santri" className="py-20 bg-white border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <ScrollReveal animation="fade-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E2DC]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase mb-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Rutinitas Harian Pesantren</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              24 Jam Kehidupan Santri di Pesantren
            </h2>
            <p className="mt-2 text-sm text-[#55606D] leading-relaxed">
              Pola asuh terpadu yang membiasakan kedisiplinan ibadah, ketajaman nalar akademik, kemandirian hidup berasrama, dan adab islami sejak fajar hingga malam hari.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Filter kategori rutinitas">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                  selectedFilter === f
                    ? "bg-[#0F3D2E] text-white shadow-sm"
                    : "bg-[#FAF9F6] text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        </ScrollReveal>

        {/* Timeline Grid (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item, idx) => (
            <ScrollReveal key={item.id} animation="fade-up" delay={Math.min(idx * 45, 225)} className="h-full">
            <div
              className="h-full bg-[#FAF9F6] p-5 sm:p-6 rounded-lg border border-[#E5E2DC] hover:border-[#C5A059] transition-all space-y-3 flex flex-col justify-between shadow-xs group card-lift"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0F3D2E] text-[#FAF9F6] font-mono">
                    <Clock className="w-3 h-3 text-[#C5A059]" />
                    <span>{item.timeRange}</span>
                  </span>

                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-semibold border ${getCategoryColor(
                      item.category
                    )}`}
                  >
                    {item.category}
                  </span>
                </div>

                <h3 className="text-base font-bold font-editorial text-[#0F3D2E] group-hover:text-[#85641F] dark:group-hover:text-[#C5A059] transition-colors pt-1">
                  {item.activity}
                </h3>

                <p className="text-xs sm:text-sm text-[#55606D] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E5E2DC] flex items-center justify-between text-xs text-[#55606D]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
                <span className="text-[10px] text-[#85641F] dark:text-[#C5A059] font-bold">Terjadwal Setiap Hari</span>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Note Callout */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div className="bg-[#0F3D2E] text-white p-6 rounded-lg border border-[#C5A059]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold font-editorial text-[#FAF9F6]">
              Pendampingan Musyrif &amp; Asatidz 24 Jam
            </h4>
            <p className="text-xs text-[#E5E2DC]">
              Setiap asrama memiliki musyrif yang mendampingi dan mengevaluasi mutaba&apos;ah ibadah serta hafalan santri setiap hari.
            </p>
          </div>

          <a
            href="#ppdb"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold shrink-0 min-h-[44px]"
          >
            <span>Daftar Santri Baru TA 2026/2027</span>
          </a>
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
