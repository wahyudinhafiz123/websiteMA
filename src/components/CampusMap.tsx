"use client";

import React, { useState, useEffect } from "react";
import { MapsConfig } from "@/lib/db";
import {
  MapPin,
  Navigation,
  ExternalLink,
  Copy,
  Check,
  Compass,
  X,
  Maximize2,
} from "lucide-react";

interface CampusMapProps {
  config?: MapsConfig;
  contactAddress?: string;
  isPreview?: boolean;
}

export default function CampusMap({
  config,
  contactAddress,
  isPreview = false,
}: CampusMapProps) {
  const [copied, setCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [showCard, setShowCard] = useState(true);

  // Fallback configuration
  const activeConfig: MapsConfig = {
    enabled: config?.enabled ?? true,
    title: config?.title || "Peta Lokasi Kampus & Navigasi Rute",
    subtitle:
      config?.subtitle ||
      contactAddress ||
      "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
    embedUrl:
      config?.embedUrl && config.embedUrl.trim() !== ""
        ? config.embedUrl
        : "https://maps.google.com/maps?q=ponpes+ihya+as+sunnah+singkut&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directUrl:
      config?.directUrl && config.directUrl.trim() !== ""
        ? config.directUrl
        : "https://www.google.com/maps?sca_esv=4ba72456d5e3b6d3&biw=1745&bih=866&output=search&q=ponpes+ihya+as+sunnah+singkut&source=lnms&fbs=ACAhTvxF1bsk5UqHyJUqgtSn0Lfm0cVbFLOHwJpyzncccmlXNa65NEt3EsP5VeJaGKY7zYfaeHuRnhsmr_KV7nCdU2Wf31513rgcKuMvQGK94ht5vjItvYPa5e26KtVR2PnR4PXju_iJgQFZts_8yHUL3KxwhNeBAf0W6YE837zXDL5kt281G7MAYsOyK8kdcnObY1Cg_gxC71I4om3bHYATXkdMcJbZQA&entry=mc&ved=1t:200715&ictx=111",
    placeName: config?.placeName || "MA Ihya' As-Sunnah Singkut",
    coordinates: config?.coordinates || "-2.5516°, 102.6714°",
    showFloatingCard: config?.showFloatingCard ?? true,
  };

  // Pastikan placeholder loading otomatis hilang setelah maksimal 800ms
  // agar tidak ada bug loading tak henti di perangkat mobile
  useEffect(() => {
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 800);
    return () => clearTimeout(timer);
  }, [activeConfig.embedUrl]);

  if (!activeConfig.enabled && !isPreview) {
    return null;
  }

  const handleCopy = () => {
    const textToCopy = `${activeConfig.placeName} - ${activeConfig.subtitle}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-[#141b18] rounded-2xl border border-[#E5E2DC] dark:border-white/10 shadow-sm overflow-hidden card-lift transition-all">
      {/* Banner Khusus Mode Pratinjau di Admin */}
      {isPreview && (
        <div className="bg-amber-500 text-slate-950 text-[11px] font-bold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-1.5 shrink-0">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          <span>PRATINJAU PETA LOKASI INTERAKTIF (ADMIN)</span>
        </div>
      )}

      {/* Header Bar Peta */}
      <div className="p-4 sm:p-6 bg-[#FAF9F6] dark:bg-[#141b18] border-b border-[#E5E2DC] dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Kolom Informasi & Animasi Pin (diminta khusus oleh user) */}
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          {/* Animated Pin Marker dengan Efek Sonar Pulse */}
          <div className="relative flex items-center justify-center shrink-0 w-12 h-12 rounded-xl bg-[#0F3D2E] text-[#C5A059] shadow-md group">
            <span
              className="absolute inset-0 rounded-xl bg-[#C5A059] opacity-75 animate-sonar-pulse pointer-events-none"
              aria-hidden="true"
            />
            <MapPin className="w-6 h-6 relative z-10 text-[#C5A059] animate-pin-bounce" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="text-[11px] font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider">
                Peta Kampus Interaktif
              </span>
              <span className="text-xs font-semibold text-[#55606D] dark:text-[#A0AEC0] truncate">
                • {activeConfig.placeName}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold font-editorial text-[#0F3D2E] dark:text-[#F7F3E9] leading-snug">
              {activeConfig.title}
            </h3>

            <p className="text-xs text-[#55606D] dark:text-[#CBD5E1] mt-0.5 line-clamp-2">
              {activeConfig.subtitle}
            </p>
          </div>
        </div>

        {/* Tombol Aksi Navigasi & Salin Alamat */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 pt-2 lg:pt-0">
          {/* Tombol Buka di Google Maps / Petunjuk Arah */}
          <a
            href={activeConfig.directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F3D2E] hover:bg-[#0A291E] text-white border border-[#0F3D2E] hover:border-[#C5A059] text-xs font-bold transition-all shadow-sm hover:shadow-md min-h-[44px] group"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C5A059] group-hover:rotate-45 transition-transform" />
            <span>Petunjuk Arah (Google Maps)</span>
            <ExternalLink className="w-3 h-3 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Tombol Salin Alamat */}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-white/10 hover:bg-[#F3F1EC] dark:hover:bg-white/20 text-[#0F3D2E] dark:text-white border border-[#E5E2DC] dark:border-white/20 text-xs font-semibold transition-all min-h-[44px]"
            title="Salin alamat lengkap ke papan klip"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                  Alamat Tersalin!
                </span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Salin Alamat</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Frame Wadah Peta */}
      <div className="relative w-full h-[360px] sm:h-[420px] md:h-[480px] bg-[#FAF9F6] dark:bg-[#101412] overflow-hidden group">
        
        {/* Shimmer Skeleton Placeholder - Diberi pointer-events-none dan auto fade-out */}
        <div
          className={`absolute inset-0 bg-[#F3F1EC] dark:bg-[#1a231f] flex flex-col items-center justify-center gap-3 z-10 transition-opacity duration-500 pointer-events-none ${
            mapLoaded ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden={mapLoaded}
        >
          <div className="w-12 h-12 rounded-full bg-[#0F3D2E]/10 dark:bg-white/10 flex items-center justify-center text-[#0F3D2E] dark:text-[#C5A059]">
            <Compass className="w-6 h-6 animate-spin text-[#C5A059]" />
          </div>
          <p className="text-xs font-semibold text-[#55606D] dark:text-[#CBD5E1]">
            Menyiapkan Peta Kampus...
          </p>
        </div>

        {/* Iframe Peta Interaktif - SELALU TERENDER & BEBAS BLOKIR */}
        <iframe
          src={activeConfig.embedUrl}
          onLoad={() => setMapLoaded(true)}
          className="w-full h-full border-0 relative z-0"
          allowFullScreen
          loading="eager"
          title={`Peta Lokasi ${activeConfig.placeName}`}
        />

        {/* Floating Quick Navigation Pill untuk Mobile di Kanan Atas Peta */}
        <a
          href={activeConfig.directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:hidden absolute top-3 right-3 z-20 px-3 py-2 rounded-lg bg-[#0F3D2E] text-white text-[11px] font-bold shadow-lg flex items-center gap-1.5 border border-[#C5A059] active:scale-95 transition-transform min-h-[44px]"
        >
          <Navigation className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
          <span>Buka di Google Maps</span>
        </a>

        {/* Floating Info Card di Atas Peta */}
        {activeConfig.showFloatingCard && showCard && (
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-xs p-3.5 sm:p-4 rounded-xl bg-white/95 dark:bg-[#141b18]/95 backdrop-blur-md border border-[#C5A059]/40 shadow-xl space-y-2 pointer-events-auto transition-all duration-300 z-20">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span className="text-[10px] font-bold text-[#0F3D2E] dark:text-[#C5A059] uppercase tracking-wider">
                  Kampus Aktif
                </span>
              </div>

              <div className="flex items-center gap-1">
                {activeConfig.coordinates && (
                  <span className="text-[10px] font-mono text-[#55606D] dark:text-[#A0AEC0]">
                    {activeConfig.coordinates}
                  </span>
                )}
                {/* Tombol tutup kartu info di layar kecil */}
                <button
                  type="button"
                  onClick={() => setShowCard(false)}
                  className="w-11 h-11 -mr-2 -my-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10 flex items-center justify-center text-[#55606D] dark:text-[#CBD5E1] transition-colors"
                  title="Sembunyikan kartu info"
                  aria-label="Sembunyikan kartu info lokasi"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="text-xs font-bold text-[#1E242B] dark:text-[#F7F3E9] leading-snug">
              {activeConfig.placeName}
            </p>

            <p className="text-[11px] text-[#55606D] dark:text-[#CBD5E1] leading-relaxed line-clamp-2">
              Kawasan asri pesantren, bebas kebisingan kota, kondusif untuk tahfidz Al-Qur&apos;an &amp; penguasaan ilmu syar&apos;i.
            </p>

            <div className="pt-2 flex items-center justify-between text-[11px] border-t border-[#E5E2DC] dark:border-white/10">
              <span className="text-[#55606D] dark:text-[#A0AEC0] text-[10px]">Kab. Sarolangun, Jambi</span>
              <a
                href={activeConfig.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0F3D2E] dark:text-[#C5A059] font-bold hover:underline inline-flex items-center gap-1"
              >
                <span>Buka Rute GPS</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}

        {/* Tombol Tampilkan Kembali Kartu Info jika sebelumnya ditutup */}
        {activeConfig.showFloatingCard && !showCard && (
          <button
            type="button"
            onClick={() => setShowCard(true)}
            className="absolute bottom-3 left-3 z-20 px-2.5 py-1.5 rounded-lg bg-white/90 dark:bg-[#141b18]/90 backdrop-blur-xs text-[#0F3D2E] dark:text-[#C5A059] text-[10px] font-bold shadow-md border border-[#C5A059]/40 flex items-center gap-1"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Tampilkan Info Kampus</span>
          </button>
        )}
      </div>

      {/* Footer Bawah: Tautan Alternatif Jika Pengunjung Butuh Bantuan Navigasi Langsung */}
      <div className="px-4 py-2.5 bg-[#FAF9F6] dark:bg-[#18221e] border-t border-[#E5E2DC] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#55606D] dark:text-[#CBD5E1]">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span>Navigasi langsung akurat dengan aplikasi Google Maps atau Waze pada perangkat seluler Anda.</span>
        </div>
        <a
          href={activeConfig.directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#0F3D2E] dark:text-[#C5A059] hover:underline shrink-0"
        >
          Buka di Google Maps &rarr;
        </a>
      </div>
    </div>
  );
}
