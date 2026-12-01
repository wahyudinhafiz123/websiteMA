"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, User, Trophy, ChevronRight, X, CheckCircle2 } from "lucide-react";
import { ExtracurricularItem } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface EkstrakurikulerSectionProps {
  items: ExtracurricularItem[];
}

export default function EkstrakurikulerSection({ items }: EkstrakurikulerSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const [selectedItem, setSelectedItem] = useState<ExtracurricularItem | null>(null);

  const categories = [
    "Semua",
    "Olahraga Sunnah",
    "Akademik & Riset",
    "Bahasa & Dakwah",
    "Seni & Keterampilan",
  ];

  const filteredItems = items.filter((it) => {
    if (activeFilter === "Semua") return true;
    return it.category === activeFilter;
  });

  return (
    <section id="ekstrakurikuler" className="py-20 bg-[#FAF9F6] border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Section */}
        <ScrollReveal animation="fade-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E2DC]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase mb-1.5">
              <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pengembangan Bakat &amp; Minat Santri</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Kegiatan Ekstrakurikuler Pesantren
            </h2>
            <p className="mt-2 text-sm text-[#55606D] leading-relaxed">
              Menyeimbangkan kedalaman ilmu syar&apos;i dengan keterampilan praktis, ketangkasan olahraga sunnah, kepemimpinan lapangan, dan prestasi olimpiade sains.
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Filter kategori ekstrakurikuler">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                  activeFilter === cat
                    ? "bg-[#0F3D2E] text-white shadow-sm"
                    : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        </ScrollReveal>

        {/* Grid Ekstrakurikuler */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <ScrollReveal key={item.id} animation="fade-up" delay={Math.min(idx * 55, 220)} className="h-full">
            <div
              className="h-full bg-white rounded-lg border border-[#E5E2DC] overflow-hidden hover:border-[#C5A059] transition-all flex flex-col justify-between shadow-xs group card-lift"
            >
              <div>
                {/* Photo Frame */}
                <div className="relative aspect-[16/10] w-full bg-[#0A291E] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={`Kegiatan ${item.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0F3D2E] text-[10px] font-bold text-white tracking-wide uppercase border border-white/20">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold font-editorial text-[#0F3D2E] group-hover:text-[#85641F] dark:group-hover:text-[#C5A059] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55606D] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  {/* Info Row: Jadwal & Pembina */}
                  <div className="pt-2 border-t border-[#E5E2DC] space-y-1.5 text-xs text-[#1E242B]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span className="truncate">{item.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span className="truncate text-[#55606D]">Pembina: {item.coach}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-[#FAF9F6] hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] hover:border-[#C5A059] text-xs font-semibold transition-all min-h-[44px]"
                >
                  <span>Lihat Prestasi &amp; Detail</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
                </button>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Modal Detail View */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ekskul-detail-title"
          >
            <div className="bg-white rounded-lg border border-[#E5E2DC] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup jendela detail ekstrakurikuler"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all min-h-[44px] min-w-[44px]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#0A291E]">
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2 py-0.5 rounded bg-[#C5A059] text-black text-[10px] font-bold uppercase tracking-wider">
                    {selectedItem.category}
                  </span>
                  <h3 id="ekskul-detail-title" className="text-xl sm:text-2xl font-bold font-editorial text-white mt-1">
                    {selectedItem.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-[#55606D] leading-relaxed">
                  {selectedItem.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-xs">
                  <div>
                    <span className="text-[#55606D] block">Jadwal Latihan:</span>
                    <span className="font-bold text-[#0F3D2E]">{selectedItem.schedule}</span>
                  </div>
                  <div>
                    <span className="text-[#55606D] block">Pelatih / Pembina:</span>
                    <span className="font-bold text-[#0F3D2E]">{selectedItem.coach}</span>
                  </div>
                </div>

                {Array.isArray(selectedItem.achievements) && selectedItem.achievements.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#E5E2DC]">
                    <h4 className="text-xs font-bold text-[#0F3D2E] uppercase tracking-wider flex items-center gap-1.5">
                      <Trophy className="w-4 h-4 text-[#C5A059]" />
                      <span>Capaian Prestasi Ekstrakurikuler:</span>
                    </h4>
                    <ul className="space-y-2 text-xs text-[#1E242B]">
                      {selectedItem.achievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2 p-2.5 rounded bg-[#FAF9F6] border border-[#E5E2DC]">
                          <CheckCircle2 className="w-4 h-4 text-[#0F3D2E] shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-[#E5E2DC] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-5 py-2.5 rounded bg-[#0F3D2E] text-white hover:bg-[#1E5642] text-xs font-bold transition-all min-h-[44px]"
                  >
                    Tutup Tampilan
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
