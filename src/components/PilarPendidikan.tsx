"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BookOpen, Languages, Scroll, Atom, ArrowRight, Check } from "lucide-react";

interface Pillar {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  imageUrl: string;
  icon: React.ElementType;
}

export default function PilarPendidikan() {
  const pillars: Pillar[] = [
    {
      id: "tahfidz",
      num: "01",
      title: "Tahfidz Al-Qur'an 30 Juz dan Qira'at",
      subtitle: "Sanad Riwayat Mutqin & Tasmi' Akbar",
      description:
        "Program takhassus dan reguler dengan bimbingan musyrif bersanad. Santri dibimbing menghafal, menjaga mutaba'ah harian, serta diuji dalam tasmi' akbar sekali duduk setiap semester.",
      points: [
        "Metode Talaqqi bersanad riwayat Hafs 'an Ashim",
        "Target lulusan minimal 5 juz (reguler) hingga 30 juz (takhassus)",
        "Ujian Tasmi' terbuka di hadapan wali santri dan asatidz",
        "Pemberian sanad qira'at bagi santri yang mutqin dan teruji",
      ],
      imageUrl: "/images/hero-santri-halaqah.jpg",
      icon: BookOpen,
    },
    {
      id: "bahasa",
      num: "02",
      title: "Bahasa Arab dan Inggris Aktif",
      subtitle: "Komunikasi Sehari-hari di Lingkungan Asrama",
      description:
        "Penerapan bilingual system di asrama dan madrasah. Santri dilatih percakapan bahasa Arab fush-ha dan bahasa Inggris praktis untuk menunjang studi literatur internasional dan dakwah global.",
      points: [
        "Pekan disiplin bahasa resmi asrama (Yaumul Lughah)",
        "Kajian qawa'id nahwu dan sharaf secara aplikatif",
        "Latihan pidato (muhadharah) tiga bahasa: Arab, Inggris, Indonesia",
        "Persiapan tes kemampuan bahasa TOAFL dan TOEFL",
      ],
      imageUrl: "/images/prestasi-madinah.jpg",
      icon: Languages,
    },
    {
      id: "turats",
      num: "03",
      title: "Kajian Kitab Turats dan Penempaan Adab",
      subtitle: "Aqidah Salaf, Fiqh, dan Tazkiyatun Nafs",
      description:
        "Santri mendalami warisan keilmuan ulama klasik melalui kajian kitab mu'tabarah. Pembelajaran menekankan adab penuntut ilmu, keikhlasan niat, dan akhlak mulia dalam muamalah sosial.",
      points: [
        "Kajian Kitab Tauhid, Aqidah Wasithiyyah, dan Ushul Tsalatsah",
        "Pendalaman Fiqh Ibadah dan Muamalah berlandaskan dalil shahih",
        "Kitab Adab Ta'lim wa Muta'allim dan Riyadhus Shalihin",
        "Halaqah tarbiyah ruhiyyah dan sholat berjama'ah tepat waktu",
      ],
      imageUrl: "/images/kajian-adab.jpg",
      icon: Scroll,
    },
    {
      id: "sains",
      num: "04",
      title: "Olimpiade Sains dan Persiapan PTN / Luar Negeri",
      subtitle: "Integrasi Kurikulum Kemenag & Riset Terpadu",
      description:
        "Pembinaan bakat akademik modern santri pada bidang Matematika, Fisika, Biologi, Kimia, Ekonomi, dan Geografi. Dilengkapi laboratorium representatif untuk riset sains terintegrasi keislaman.",
      points: [
        "Klub Sains dan Pembinaan Khusus Kompetisi Sains Madrasah (KSM)",
        "Laboratorium Terpadu Komputer (CBT) dan IPA",
        "Bimbingan intensif persiapan SNBT, UTBK, dan tes perguruan tinggi kedinasan",
        "Program khusus persiapan muqabalah beasiswa Universitas Islam Madinah dan Mesir",
      ],
      imageUrl: "/images/gallery/lab-sains.jpg",
      icon: Atom,
    },
  ];

  const [activeTab, setActiveTab] = useState<string>("tahfidz");
  const selectedPillar = pillars.find((p) => p.id === activeTab) || pillars[0];
  const IconComponent = selectedPillar.icon;

  return (
    <section id="akademik" className="py-6 sm:py-10 lg:py-16 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 lg:space-y-10">
        
        {/* Section Header: Jarak Atas Bawah Rapat & Font Sesuai */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded bg-[#F3F1EC] text-[10px] sm:text-xs font-semibold text-[#0F3D2E] tracking-wider uppercase mb-1.5 sm:mb-2.5 border border-[#E5E2DC]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
            <span>Pilar Pendidikan MA Ihya&apos; As-Sunnah</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-editorial text-[#0F3D2E] leading-snug sm:leading-tight">
            Integrasi Kokoh Antara Khazanah Diniyah dan Sains Modern
          </h2>
          <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm md:text-base text-[#55606D] leading-snug sm:leading-relaxed">
            Pendidikan madrasah diarahkan pada terwujudnya pribadi santri yang mendalam ilmu agamanya, lurus manhajnya, serta kompeten menghadapi perkembangan ilmu pengetahuan kontemporer.
          </p>
        </div>

        {/* Tab & Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-start">
          
          {/* Tab Button List (5 Cols) - Setiap Nomor Hanya 1 Baris Ringkas */}
          <div className="lg:col-span-5 space-y-1.5 sm:space-y-2.5" role="tablist" aria-label="Pilihan pilar pendidikan">
            {pillars.map((pillar) => {
              const isActive = pillar.id === activeTab;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${pillar.id}`}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`w-full text-left px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border transition-all flex items-center justify-between gap-2.5 min-h-[38px] sm:min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    isActive
                      ? "bg-[#0F3D2E] text-white border-[#0F3D2E] shadow-xs"
                      : "bg-[#FAF9F6] text-[#1E242B] border-[#E5E2DC] hover:bg-[#F3F1EC]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <span
                      className={`font-editorial text-sm sm:text-base font-bold shrink-0 ${
                        isActive ? "text-[#C5A059]" : "text-[#55606D]"
                      }`}
                    >
                      {pillar.num}
                    </span>
                    <h3
                      className={`text-xs sm:text-sm md:text-base font-bold font-editorial truncate leading-none ${
                        isActive ? "text-white" : "text-[#0F3D2E]"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isActive ? "text-[#C5A059] translate-x-0.5" : "text-[#55606D]/40"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active Panel Content (7 Cols) */}
          <div
            key={selectedPillar.id}
            id={`panel-${selectedPillar.id}`}
            role="tabpanel"
            className="lg:col-span-7 bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg p-3.5 sm:p-6 lg:p-8 space-y-3 sm:space-y-5 shadow-2xs animate-fade-up"
          >
            {/* Header of Active Tab */}
            <div className="flex items-center gap-2.5 pb-2.5 sm:pb-3 border-b border-[#E5E2DC]">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-[#0F3D2E] text-[#C5A059] flex items-center justify-center shrink-0">
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] sm:text-xs font-bold text-[#C5A059] uppercase tracking-wider block">
                  Pilar {selectedPillar.num}
                </span>
                <h3 className="text-base sm:text-xl lg:text-2xl font-bold font-editorial text-[#0F3D2E] truncate">
                  {selectedPillar.title}
                </h3>
              </div>
            </div>

            {/* Image Illustration */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded border border-[#E5E2DC] bg-[#0A291E] group">
              <Image
                src={selectedPillar.imageUrl}
                alt={selectedPillar.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover img-zoom"
                onError={(e) => {
                  (e.target as any).src = "/images/hero-santri-halaqah.jpg";
                }}
              />
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-base text-[#1E242B] leading-snug sm:leading-relaxed">
              {selectedPillar.description}
            </p>

            {/* Bullet Highlights */}
            <div className="space-y-1.5 pt-1">
              <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#55606D]">
                Keunggulan Program:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-[11px] sm:text-xs md:text-sm text-[#1E242B]">
                {selectedPillar.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 bg-white p-2 rounded border border-[#E5E2DC]">
                    <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <a
                href="#ppdb"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D2E] hover:text-[#C5A059] transition-colors py-1.5"
              >
                <span>Daftar santri baru untuk program ini</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
