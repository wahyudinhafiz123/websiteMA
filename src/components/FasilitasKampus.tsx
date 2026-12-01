"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  X,
  Search,
  Users,
  Compass,
  CalendarCheck,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { FacilityItem, SiteSettings } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface FasilitasKampusProps {
  facilities?: FacilityItem[];
  facilityMetrics?: SiteSettings["facilityMetrics"];
}

export default function FasilitasKampus({ facilities = [], facilityMetrics }: FasilitasKampusProps) {
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const safeFacilities = useMemo(() => {
    return Array.isArray(facilities) ? facilities : [];
  }, [facilities]);

  // Ambil daftar kategori dinamis dari data fasilitas yang tersimpan di database
  const categories = useMemo(() => {
    const cats = Array.from(new Set(safeFacilities.map((f) => f.category))).filter(Boolean);
    return ["Semua", ...cats];
  }, [safeFacilities]);

  const filteredFacilities = useMemo(() => {
    return safeFacilities.filter((fac) => {
      const q = searchQuery.toLowerCase().trim();
      const matchCat = activeFilter === "Semua" || fac.category === activeFilter;
      const feats = Array.isArray(fac.features) ? fac.features : [];
      const matchSearch =
        q === "" ||
        (fac.name || "").toLowerCase().includes(q) ||
        (fac.description || "").toLowerCase().includes(q) ||
        (fac.capacity || "").toLowerCase().includes(q) ||
        feats.some((ft) => (ft || "").toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [safeFacilities, activeFilter, searchQuery]);

  return (
    <section id="fasilitas" className="py-20 bg-white border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Section dengan Badge & Statistik Ringkas */}
        <ScrollReveal animation="fade-up">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5E2DC]">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase mb-2">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sarana &amp; Prasarana Kampus Terpadu</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E] tracking-tight">
                Fasilitas Representatif untuk Iklim Belajar &amp; Ibadah Kondusif
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#55606D] leading-relaxed">
                Menyediakan ekosistem pesantren yang asri, disiplin, dan modern di atas lahan 2,4 hektar. Dirancang untuk menunjang kenyamanan ibadah berjamaah, halaqah tahfidz 30 juz, praktikum sains terpadu, dan asrama santri yang bersih.
              </p>
            </div>

            {/* Quick Campus Tour CTA */}
            <div className="shrink-0">
              <a
                href={facilityMetrics?.surveyWhatsappUrl || "https://wa.me/6285384780910?text=Bismillah,%20saya%20ingin%20jadwalkan%20kunjungan%20dan%20survei%20fasilitas%20kampus%20MA%20Ihya%20As-Sunnah%20Singkut."}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold transition-all shadow-sm min-h-[44px]"
              >
                <CalendarCheck className="w-4 h-4 text-[#C5A059]" />
                <span>{facilityMetrics?.surveyButtonText || "Jadwalkan Kunjungan Kampus"}</span>
              </a>
            </div>
          </div>

          {/* Metric Highlight Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
              <span className="text-[11px] font-bold text-[#55606D] uppercase tracking-wider block">
                {facilityMetrics?.areaLabel || "Luas Area Terpadu"}
              </span>
              <p className="text-2xl font-bold font-editorial text-[#0F3D2E]">
                {facilityMetrics?.areaValue || "2.4 Hektar"}
              </p>
              <p className="text-[11px] text-[#55606D]">
                {facilityMetrics?.areaDesc || "Kawasan hijau asri & kondusif"}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
              <span className="text-[11px] font-bold text-[#55606D] uppercase tracking-wider block">
                {facilityMetrics?.mosqueLabel || "Kapasitas Masjid"}
              </span>
              <p className="text-2xl font-bold font-editorial text-[#0F3D2E]">
                {facilityMetrics?.mosqueValue || "1.000 Jamaah"}
              </p>
              <p className="text-[11px] text-[#55606D]">
                {facilityMetrics?.mosqueDesc || "Masjid Jami dua lantai"}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
              <span className="text-[11px] font-bold text-[#55606D] uppercase tracking-wider block">
                {facilityMetrics?.dormLabel || "Daya Tampung Asrama"}
              </span>
              <p className="text-2xl font-bold font-editorial text-[#0F3D2E]">
                {facilityMetrics?.dormValue || "480 Santri"}
              </p>
              <p className="text-[11px] text-[#55606D]">
                {facilityMetrics?.dormDesc || "Kamar tidur bertingkat & lemari"}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
              <span className="text-[11px] font-bold text-[#55606D] uppercase tracking-wider block">
                {facilityMetrics?.labLabel || "Laboratorium & CBT"}
              </span>
              <p className="text-2xl font-bold font-editorial text-[#0F3D2E]">
                {facilityMetrics?.labValue || "100% Siap"}
              </p>
              <p className="text-[11px] text-[#55606D]">
                {facilityMetrics?.labDesc || "Lab sains dan komputer terstandar"}
              </p>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Filter Toolbar & Search Bar */}
        <ScrollReveal animation="fade-up" delay={70}>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC]">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Filter kategori fasilitas">
            {categories.map((cat) => {
              const count =
                cat === "Semua"
                  ? safeFacilities.length
                  : safeFacilities.filter((f) => f.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    activeFilter === cat
                      ? "bg-[#0F3D2E] text-white shadow-xs"
                      : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                      activeFilter === cat
                        ? "bg-[#C5A059] text-[#0A291E]"
                        : "bg-[#F3F1EC] text-[#55606D]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Search Input */}
          <div className="relative min-w-[220px]">
            <Search className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari fasilitas..."
              className="w-full pl-9 pr-3 py-2 rounded bg-white border border-[#E5E2DC] text-xs text-[#1E242B] placeholder:text-[#55606D] focus:outline-none focus:ring-2 focus:ring-[#C5A059] min-h-[44px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#55606D] hover:text-[#1E242B] p-1"
                aria-label="Bersihkan pencarian"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
        </ScrollReveal>

        {/* Facilities Grid */}
        {filteredFacilities.length === 0 ? (
          <div className="p-12 text-center bg-[#FAF9F6] rounded-lg border border-[#E5E2DC] space-y-3">
            <Building2 className="w-10 h-10 text-[#55606D] mx-auto opacity-50" />
            <h3 className="text-base font-bold text-[#0F3D2E]">Tidak Ada Fasilitas yang Ditemukan</h3>
            <p className="text-xs text-[#55606D] max-w-sm mx-auto">
              Tidak ada data fasilitas yang sesuai dengan kategori atau kata kunci pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("Semua");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] min-h-[44px]"
            >
              Tampilkan Semua Fasilitas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFacilities.map((fac, idx) => {
              const feats = Array.isArray(fac.features) ? fac.features : [];
              return (
                <ScrollReveal key={fac.id} animation="fade-up" delay={Math.min(idx * 55, 220)} className="h-full">
                <div
                  className="h-full bg-[#FAF9F6] rounded-lg border border-[#E5E2DC] overflow-hidden hover:border-[#C5A059] transition-all flex flex-col justify-between shadow-xs group card-lift"
                >
                  <div>
                    {/* Photo Header */}
                    <div className="relative aspect-[16/10] w-full bg-[#0A291E] overflow-hidden">
                      {fac.imageUrl ? (
                        <Image
                          src={fac.imageUrl}
                          alt={`Fasilitas ${fac.name}`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover img-zoom"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/50 text-xs">
                          Foto Belum Tersedia
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0F3D2E]/90 text-[10px] font-bold text-white tracking-wide uppercase backdrop-blur-xs border border-white/20">
                        {fac.category}
                      </span>
                      {fac.capacity && (
                        <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 text-[10px] font-medium text-white backdrop-blur-xs flex items-center gap-1">
                          <Users className="w-3 h-3 text-[#C5A059]" />
                          <span>{fac.capacity}</span>
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-3">
                      <h3 className="text-lg font-bold font-editorial text-[#0F3D2E] group-hover:text-[#85641F] dark:group-hover:text-[#C5A059] transition-colors">
                        {fac.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#55606D] leading-relaxed line-clamp-2">
                        {fac.description}
                      </p>

                      {/* Highlights */}
                      <div className="pt-2 border-t border-[#E5E2DC] space-y-1.5">
                        {feats.slice(0, 3).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-[#1E242B]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F3D2E] shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="p-5 pt-0">
                    <button
                      type="button"
                      onClick={() => setSelectedFacility(fac)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-white hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] hover:border-[#C5A059] text-xs font-semibold transition-all min-h-[44px]"
                    >
                      <span>Lihat Spesifikasi &amp; Detail</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
                    </button>
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        {/* Campus Survey Invitation Banner */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div className="rounded-xl bg-[#0F3D2E] p-6 sm:p-8 text-white border border-[#C5A059]/40 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#C5A059] text-[#0A291E] uppercase">
              <Compass className="w-3.5 h-3.5" />
              Survei Kampus Terbuka
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#FAF9F6]">
              Ingin Melihat Langsung Fasilitas Kampus Bersama Putra/Putri Anda?
            </h3>
            <p className="text-xs sm:text-sm text-[#E5E2DC] leading-relaxed">
              Kami menyambut hangat kedatangan calon santri dan wali santri untuk bersilaturahmi, meninjau asrama, ruang kelas, laboratorium, dan masjid jami di Singkut, Sarolangun, Jambi.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/6285384780910?text=Bismillah,%20saya%20ingin%20jadwalkan%20survei%20dan%20kunjungan%20ke%20fasilitas%20kampus%20MA%20Ihya%20As-Sunnah%20Singkut."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold transition-all shadow-sm min-h-[44px]"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Hubungi Panitia Kunjungan</span>
            </a>
            <a
              href="#kontak"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-white/10 hover:bg-white/20 text-[#FAF9F6] border border-white/20 text-xs font-bold transition-all min-h-[44px]"
            >
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Lihat Petunjuk Arah</span>
            </a>
          </div>
        </div>
        </ScrollReveal>

        {/* Modal Detail View */}
        {selectedFacility && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-detail-title"
          >
            <div className="bg-white rounded-lg border border-[#E5E2DC] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
              <button
                type="button"
                onClick={() => setSelectedFacility(null)}
                aria-label="Tutup jendela detail fasilitas"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all min-h-[44px] min-w-[44px]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#0A291E]">
                {selectedFacility.imageUrl ? (
                  <Image
                    src={selectedFacility.imageUrl}
                    alt={selectedFacility.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/50 text-xs">
                    Foto Belum Tersedia
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded bg-[#C5A059] text-black text-[10px] font-bold uppercase tracking-wider">
                      {selectedFacility.category}
                    </span>
                    {selectedFacility.capacity && (
                      <span className="px-2.5 py-0.5 rounded bg-black/50 text-white text-[10px] font-semibold border border-white/20">
                        {selectedFacility.capacity}
                      </span>
                    )}
                  </div>
                  <h3 id="facility-detail-title" className="text-xl sm:text-2xl font-bold font-editorial text-white">
                    {selectedFacility.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <h4 className="text-xs font-bold text-[#55606D] uppercase tracking-wider mb-1">
                    Deskripsi Sarana
                  </h4>
                  <p className="text-sm text-[#1E242B] leading-relaxed">
                    {selectedFacility.description}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#E5E2DC]">
                  <h4 className="text-xs font-bold text-[#0F3D2E] uppercase tracking-wider">
                    Spesifikasi &amp; Keunggulan Fasilitas:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1E242B]">
                    {(selectedFacility.features || []).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 p-2.5 rounded bg-[#FAF9F6] border border-[#E5E2DC]">
                        <CheckCircle2 className="w-4 h-4 text-[#0F3D2E] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E5E2DC] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <a
                    href="https://wa.me/6285384780910?text=Bismillah,%20saya%20ingin%20bertanya%20mengenai%20fasilitas%20kampus%20MA%20Ihya%20As-Sunnah%20Singkut."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-[#FAF9F6] hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] text-xs font-bold transition-all min-h-[44px]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Tanya Panitia via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedFacility(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded bg-[#0F3D2E] text-white hover:bg-[#0A291E] text-xs font-bold transition-all min-h-[44px]"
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
