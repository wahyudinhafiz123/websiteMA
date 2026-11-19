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
    <section id="akademik" className="py-20 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F3F1EC] text-xs font-semibold text-[#0F3D2E] tracking-wider uppercase mb-3 border border-[#E5E2DC]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
            <span>Pilar Pendidikan MA Ihya&apos; As-Sunnah</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E] leading-tight">
            Integrasi Kokoh Antara Khazanah Diniyah dan Sains Modern
          </h2>
          <p className="mt-4 text-base text-[#55606D] leading-relaxed">
            Pendidikan madrasah diarahkan pada terwujudnya pribadi santri yang mendalam ilmu agamanya, lurus manhajnya, serta kompeten menghadapi perkembangan ilmu pengetahuan kontemporer.
          </p>
        </div>

        {/* Tab & Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tab Button List (5 Cols) */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Pilihan pilar pendidikan">
            {pillars.map((pillar) => {
              const isActive = pillar.id === activeTab;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${pillar.id}`}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-lg border transition-all flex items-start gap-4 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    isActive
                      ? "bg-[#0F3D2E] text-white border-[#0F3D2E] shadow-sm"
                      : "bg-[#FAF9F6] text-[#1E242B] border-[#E5E2DC] hover:bg-[#F3F1EC]"
                  }`}
                >
                  <span
                    className={`font-editorial text-xl font-bold pt-0.5 ${
                      isActive ? "text-[#C5A059]" : "text-[#55606D]"
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <div className="flex-1">
                    <h3 className={`text-base font-bold font-editorial leading-snug ${isActive ? "text-white" : "text-[#0F3D2E]"}`}>
                      {pillar.title}
                    </h3>
                    <p className={`text-xs mt-1 ${isActive ? "text-[#E5E2DC]" : "text-[#55606D]"}`}>
                      {pillar.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 mt-1 transition-transform ${
                      isActive ? "text-[#C5A059] translate-x-1" : "text-transparent"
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
            className="lg:col-span-7 bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg p-6 sm:p-8 space-y-6 shadow-sm animate-fade-up"
          >
            {/* Header of Active Tab */}
            <div className="flex items-center gap-3 pb-4 border-b border-[#E5E2DC]">
              <div className="w-10 h-10 rounded bg-[#0F3D2E] text-[#C5A059] flex items-center justify-center shrink-0">
                <IconComponent className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider block">
                  Pilar {selectedPillar.num}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E]">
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
            <p className="text-sm sm:text-base text-[#1E242B] leading-relaxed">
              {selectedPillar.description}
            </p>

            {/* Bullet Highlights */}
            <div className="space-y-2.5 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#55606D]">
                Keunggulan Program:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#1E242B]">
                {selectedPillar.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded border border-[#E5E2DC]">
                    <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#ppdb"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F3D2E] hover:text-[#C5A059] transition-colors py-2"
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
