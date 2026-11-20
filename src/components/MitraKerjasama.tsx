"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PartnerItem } from "@/lib/db";

const defaultPartners: PartnerItem[] = [
  {
    id: "uim",
    name: "Univ. Islam Madinah",
    fullName: "Islamic University of Madinah",
    location: "Madinah Al-Munawwarah, Arab Saudi",
    category: "Timur Tengah",
    badge: "Beasiswa Penuh S1",
    description: "Jalur beasiswa resmi muqabalah jenjang sarjana ilmu syariah dan hadits nabawi.",
    accentColor: "#0A7A44",
    bgColor: "#E8F5E9",
    emblemText: "UIM",
    emblemType: "madinah",
  },
  {
    id: "azhar",
    name: "Universitas Al-Azhar",
    fullName: "Al-Azhar University Cairo",
    location: "Kairo, Mesir",
    category: "Timur Tengah",
    badge: "Rekomendasi Muadalah",
    description: "Afiliasi kurikulum turots dan rujukan beasiswa keislaman tertua di dunia.",
    accentColor: "#154E82",
    bgColor: "#EBF3FB",
    emblemText: "AZHAR",
    emblemType: "azhar",
  },
  {
    id: "ui",
    name: "Universitas Indonesia",
    fullName: "Universitas Indonesia (UI)",
    location: "Depok, Jawa Barat",
    category: "PTN Unggulan",
    badge: "Jalur Prestasi SNBP",
    description: "Persiapan tembus jurusan sains modern, kedokteran, dan ilmu sosial terapan.",
    accentColor: "#EAB308",
    bgColor: "#FEF9E7",
    emblemText: "UI",
    emblemType: "ui",
  },
  {
    id: "itb",
    name: "Institut Teknologi Bandung",
    fullName: "Institut Teknologi Bandung (ITB)",
    location: "Bandung, Jawa Barat",
    category: "PTN Unggulan",
    badge: "Jalur Sains & Olimpiade",
    description: "Bimbingan riset sains, olimpiade matematika, dan komputasi terpadu santri.",
    accentColor: "#0284C7",
    bgColor: "#E6F0FA",
    emblemText: "ITB",
    emblemType: "itb",
  },
  {
    id: "ugm",
    name: "Universitas Gadjah Mada",
    fullName: "Universitas Gadjah Mada (UGM)",
    location: "Yogyakarta, D.I. Yogyakarta",
    category: "PTN Unggulan",
    badge: "Bibit Unggul Tahfidz",
    description: "Peluang penelusuran bibit unggul berprestasi dan santri hafizh Al-Qur'an.",
    accentColor: "#1D4ED8",
    bgColor: "#EBF1F8",
    emblemText: "UGM",
    emblemType: "ugm",
  },
  {
    id: "lipia",
    name: "LIPIA Jakarta",
    fullName: "Lembaga Ilmu Pengetahuan Islam & Arab",
    location: "Jakarta Selatan, DKI Jakarta",
    category: "Timur Tengah",
    badge: "Cabang Univ. Riyadh",
    description: "Perkuliahan beasiswa bahasa Arab fush-ha dan syariah standar Timur Tengah.",
    accentColor: "#0F766E",
    bgColor: "#E8F3EE",
    emblemText: "LIPIA",
    emblemType: "lipia",
  },
  {
    id: "kemenag",
    name: "Kementerian Agama RI",
    fullName: "Kementerian Agama Republik Indonesia",
    location: "Jakarta & Kanwil Jambi",
    category: "Lembaga & Kedinasan",
    badge: "Pembina Kurikulum",
    description: "Penyelenggara kurikulum madrasah nasional terakreditasi dan evaluasi resmi.",
    accentColor: "#059669",
    bgColor: "#E6F4EC",
    emblemText: "KEMENAG",
    emblemType: "kemenag",
  },
  {
    id: "uin-jambi",
    name: "UIN STS Jambi",
    fullName: "UIN Sulthan Thaha Saifuddin Jambi",
    location: "Muaro Jambi, Jambi",
    category: "PTN Unggulan",
    badge: "Mitra Kampus Regional",
    description: "Kerjasama penguatan moderasi beragama, PPL kependidikan, dan riset madrasah.",
    accentColor: "#0D9488",
    bgColor: "#E7F3F6",
    emblemText: "UIN-J",
    emblemType: "uin",
  },
  {
    id: "uin-jkt",
    name: "UIN Syarif Hidayatullah",
    fullName: "UIN Syarif Hidayatullah Jakarta",
    location: "Ciputat, Tangerang Selatan",
    category: "PTN Unggulan",
    badge: "Integrasi Ilmu & Agama",
    description: "Kelanjutan studi dirasah islamiyah, sains teknologi, kedokteran, dan psikologi.",
    accentColor: "#15803D",
    bgColor: "#EAF2EF",
    emblemText: "UIN-JKT",
    emblemType: "uin",
  },
  {
    id: "undip",
    name: "Universitas Diponegoro",
    fullName: "Universitas Diponegoro (UNDIP)",
    location: "Semarang, Jawa Tengah",
    category: "PTN Unggulan",
    badge: "Jalur Hafizh Al-Qur'an",
    description: "Jalur khusus penerimaan santri hafizh Al-Qur'an 30 juz berprestasi nasional.",
    accentColor: "#0369A1",
    bgColor: "#E6EDF2",
    emblemText: "UNDIP",
    emblemType: "undip",
  },
  {
    id: "unpad",
    name: "Universitas Padjadjaran",
    fullName: "Universitas Padjadjaran (UNPAD)",
    location: "Jatinangor, Jawa Barat",
    category: "PTN Unggulan",
    badge: "Seleksi Mandiri Prestasi",
    description: "Pilihan utama alumni MA untuk fakultas kedokteran, sains, dan humaniora.",
    accentColor: "#B91C1C",
    bgColor: "#F9ECEC",
    emblemText: "UNPAD",
    emblemType: "unpad",
  },
  {
    id: "pesantren-mitra",
    name: "Jejaring Pesantren Salaf",
    fullName: "Jejaring Mudir & Asatidz Salafiyah",
    location: "Sumatera & Pulau Jawa",
    category: "Pesantren Mitra",
    badge: "Talaqqi Sanad Mutqin",
    description: "Kolaborasi muadalah kutubus sittah dan pengujian tasmi' akbar sanad tahfidz.",
    accentColor: "#047857",
    bgColor: "#F4F1EA",
    emblemText: "SANAD",
    emblemType: "pesantren",
  },
];

// Vector SVG Badge Component dengan kontras tinggi untuk tema Putih Biru
function PartnerEmblem({ item }: { item: PartnerItem }) {
  switch (item.emblemType) {
    case "madinah":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#0A7A44" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M24 9c0 4.5-2.5 8-7 9 4.5 0 7 3.5 7 8 0-4.5 2.5-8 7-8-4.5-1-7-4.5-7-9z" fill="#F5D061" />
          <path d="M15 33l18-9M33 33L15 24" stroke="#F5D061" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="28" r="2" fill="#FFFFFF" />
        </svg>
      );
    case "azhar":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#154E82" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M24 8l3.5 7h-7L24 8z" fill="#F5D061" />
          <rect x="21.5" y="15" width="5" height="13" fill="#F5D061" rx="1" />
          <path d="M13 34c3.5-2.5 7.5-2.5 11 0 3.5-2.5 7.5-2.5 11 0v-4.5c-3.5-2.5-7.5-2.5-11 0-3.5-2.5-7.5-2.5-11 0v4.5z" fill="#FFFFFF" />
        </svg>
      );
    case "ui":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#FACC15" stroke="#1E242B" strokeWidth="2" />
          <path d="M24 10c-6.5 4.5-7.5 12-3.5 18 2.5 3.5 5.5 5.5 7.5 5.5s5-2 7.5-5.5c4-6 3-13.5-3.5-18l-4 3.5-4-3.5z" fill="#1E242B" />
          <circle cx="24" cy="23" r="3.5" fill="#FACC15" />
        </svg>
      );
    case "itb":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M24 11c-4.5 0-8 3.5-8 8 0 5.5 4.5 9 8 14 3.5-5 8-8.5 8-14 0-4.5-3.5-8-8-8z" fill="#FFFFFF" />
          <circle cx="24" cy="19" r="3" fill="#F5D061" />
          <path d="M18 34h12" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "ugm":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#1D4ED8" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="7" fill="#FACC15" />
          <path d="M24 9v4.5M24 34.5v4.5M9 24h4.5M34.5 24H39M13.5 13.5l3.5 3.5M31 31l3.5 3.5M13.5 34.5l3.5-3.5M31 17l3.5-3.5" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "kemenag":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#059669" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M24 9l3.5 7.5h8l-6.5 5 2.5 8-7.5-5-7.5 5 2.5-8-6.5-5h8z" fill="#F5D061" />
          <circle cx="24" cy="24" r="3" fill="#FFFFFF" />
        </svg>
      );
    case "lipia":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#0F766E" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M15 29c3.5-7 9-11 18-11M15 18c7 0 12.5 4.5 18 13" stroke="#F5D061" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="13.5" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "undip":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#0369A1" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M24 10l9 6.5v13.5l-9 7-9-7V16.5l9-6.5z" fill="#38BDF8" />
          <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
        </svg>
      );
    case "unpad":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#B91C1C" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M17 15h14v11c0 4.5-3.5 8-7 8s-7-3.5-7-8V15z" fill="#F5D061" />
          <circle cx="24" cy="21" r="3" fill="#B91C1C" />
        </svg>
      );
    case "pesantren":
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#047857" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M24 11l9 8h-4.5v14h-9V19H15l9-8z" fill="#F5D061" />
          <circle cx="24" cy="25" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 drop-shadow-xs" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#0D9488" stroke="#F5D061" strokeWidth="2.5" />
          <path d="M14 31l10-15 10 15H14z" fill="#F5D061" />
          <circle cx="24" cy="23" r="3.5" fill="#FFFFFF" />
        </svg>
      );
  }
}

export default function MitraKerjasama({ partners: customPartners = [] }: { partners?: PartnerItem[] }) {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<PartnerItem | null>(null);

  const effectivePartners = customPartners && customPartners.length > 0 ? customPartners : defaultPartners;
  // Duplikat array agar running marquee tersambung mulus tanpa celah kosong
  const duplicatedPartners = [...effectivePartners, ...effectivePartners];

  return (
    <div className="w-full pt-3 pb-2 sm:pt-4 border-t border-[#E5E2DC] space-y-1.5 sm:space-y-2">
      {/* Header Informasi: Jarak Atas Bawah Rapat & Font Sesuai */}
      <div className="text-center max-w-3xl mx-auto px-4 space-y-0.5 sm:space-y-1">
        <h3 className="text-base sm:text-xl md:text-2xl font-bold font-editorial text-[#0F3D2E] dark:text-white leading-tight text-center">
          Mitra Kerjasama Perguruan Tinggi &amp; Lembaga
        </h3>

        <p className="text-[11px] sm:text-xs text-[#55606D] dark:text-slate-300 leading-snug text-center max-w-xl mx-auto font-normal">
          Afiliasi dan bimbingan tembus perguruan tinggi Islam Timur Tengah, PTN favorit, dan jejaring sanad tahfidz nasional.
        </p>
      </div>

      {/* Running Marquee Container (Otomatis Berjalan Halus Tanpa Tombol Berlebihan) */}
      <div
        className="relative w-full overflow-hidden py-2 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => {
          setTimeout(() => setIsPaused(false), 2000);
        }}
        role="region"
        aria-label="Daftar logo mitra pendidikan bergulir"
      >
        {/* Soft Left & Right Masking Overlays */}
        <div className="marquee-mask-left absolute left-0 top-0 bottom-0 w-8 sm:w-20 z-10 pointer-events-none" />
        <div className="marquee-mask-right absolute right-0 top-0 bottom-0 w-8 sm:w-20 z-10 pointer-events-none" />

        {/* Marquee Track: Berjalan Pelan dan Lembut */}
        <div
          className={`flex gap-2.5 sm:gap-3.5 w-max ${isPaused ? "animate-none" : "animate-marquee-slow"}`}
          style={{
            willChange: "transform",
          }}
        >
          {duplicatedPartners.map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              onClick={() => setSelectedPartner(partner)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setSelectedPartner(partner);
                }
              }}
              className="group relative flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-white dark:bg-[#0D274C] border border-[#E5E2DC] hover:border-[#C5A059] shadow-2xs hover:shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer shrink-0 w-[180px] sm:w-[210px]"
            >
              {/* Emblem Logo Ringkas & Proporsional */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#FAF9F6] border border-[#E5E2DC] group-hover:border-[#C5A059] transition-all shrink-0 flex items-center justify-center p-0.5 overflow-hidden [&>svg]:w-full [&>svg]:h-full">
                {partner.logoUrl ? (
                  <div className="w-full h-full relative rounded overflow-hidden bg-white shrink-0 flex items-center justify-center">
                    <Image
                      src={partner.logoUrl}
                      alt={partner.name}
                      fill
                      sizes="36px"
                      className="object-contain p-0.5"
                    />
                  </div>
                ) : (
                  <PartnerEmblem item={partner} />
                )}
              </div>

              {/* Teks Identitas Logo Simpel & Rapi */}
              <div className="min-w-0 flex-1 text-left">
                <h4 className="text-xs sm:text-sm font-bold font-editorial text-[#0F3D2E] dark:text-white group-hover:text-[#B38E46] transition-colors leading-snug truncate">
                  {partner.name}
                </h4>
                <p className="text-[10px] text-[#55606D] truncate leading-tight mt-0.5 font-medium">
                  {partner.badge || partner.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail Informasi Mitra Saat Diklik (Tema Putih Biru) */}
      {selectedPartner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setSelectedPartner(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedPartner(null);
          }}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-[#0D274C] rounded-2xl border border-blue-200 dark:border-blue-700/80 shadow-2xl p-6 space-y-5 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50/80 dark:bg-[#153E75]/50 border border-blue-100 dark:border-blue-700/60 flex items-center justify-center shadow-sm overflow-hidden">
              {selectedPartner.logoUrl ? (
                <div className="w-14 h-14 relative rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <Image
                    src={selectedPartner.logoUrl}
                    alt={selectedPartner.name}
                    fill
                    sizes="56px"
                    className="object-contain p-1"
                  />
                </div>
              ) : (
                <PartnerEmblem item={selectedPartner} />
              )}
            </div>

            <div className="space-y-1 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-700 text-[#153E75] dark:text-sky-300 inline-block">
                {selectedPartner.category}
              </span>
              <h4 id="partner-modal-title" className="text-lg sm:text-xl font-bold font-editorial text-[#153E75] dark:text-white">
                {selectedPartner.fullName}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                {selectedPartner.location}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-[#153E75]/30 border border-blue-100 dark:border-blue-800 text-xs text-slate-800 dark:text-slate-100 text-center leading-relaxed">
              {selectedPartner.description}
            </div>

            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-bold text-[#153E75] dark:text-white bg-blue-100 dark:bg-blue-900/80 px-3 py-1.5 rounded-lg border border-blue-300/60 dark:border-blue-700/60">
                Fasilitas: {selectedPartner.badge}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#153E75] hover:bg-[#0D274C] dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm min-h-[44px]"
              >
                Tutup Informasi Mitra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
