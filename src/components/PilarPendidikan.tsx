"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Languages,
  Scroll,
  Atom,
  Award,
  GraduationCap,
  ChevronRight,
  Check,
} from "lucide-react";
import type { EducationPillar } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface PilarPendidikanProps {
  pillars?: EducationPillar[];
}

const ICON_MAP: Record<string, React.ElementType> = {
  book: BookOpen,
  languages: Languages,
  scroll: Scroll,
  atom: Atom,
  award: Award,
  graduation: GraduationCap,
};

export default function PilarPendidikan({ pillars = [] }: PilarPendidikanProps) {
  const [activeTab, setActiveTab] = useState<string>(pillars[0]?.id || "");
  const selectedPillar = pillars.find((p) => p.id === activeTab) || pillars[0];

  if (!selectedPillar) {
    return null;
  }

  const IconComponent = ICON_MAP[selectedPillar.iconName || "book"] || BookOpen;

  return (
    <section id="akademik" className="py-6 sm:py-10 lg:py-16 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 lg:space-y-10">
        <ScrollReveal animation="fade-up">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase block mb-1.5">
              Pilar Pendidikan MA Ihya&apos; As-Sunnah
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-editorial text-[#0F3D2E] leading-snug sm:leading-tight">
              Integrasi Kokoh Antara Khazanah Diniyah dan Sains Modern
            </h2>
            <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm md:text-base text-[#55606D] leading-snug sm:leading-relaxed">
              Pendidikan madrasah diarahkan pada terwujudnya pribadi santri yang mendalam ilmu agamanya, lurus manhajnya, serta kompeten menghadapi perkembangan ilmu pengetahuan kontemporer.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-start">
          <div className="md:col-span-5 space-y-1.5 sm:space-y-2.5" role="tablist" aria-label="Pilihan pilar pendidikan">
            {pillars.map((pillar, idx) => {
              const isActive = pillar.id === selectedPillar.id;
              return (
                <ScrollReveal key={pillar.id} animation="fade-up" delay={Math.min(idx * 55, 220)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${pillar.id}`}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`w-full text-left px-3 py-2.5 sm:px-4 sm:py-2.5 rounded-lg border transition-all flex items-center justify-between gap-2.5 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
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
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive ? "text-[#C5A059] translate-x-0.5" : "text-[#55606D]/50"
                    }`}
                    aria-hidden="true"
                  />
                </button>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal animation="fade-up" delay={100} className="md:col-span-7">
          <div
            key={selectedPillar.id}
            id={`panel-${selectedPillar.id}`}
            role="tabpanel"
            className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg p-3.5 sm:p-6 lg:p-8 space-y-3 sm:space-y-5 shadow-2xs animate-fade-up"
          >
            <div className="flex items-center gap-2.5 pb-2.5 sm:pb-3 border-b border-[#E5E2DC]">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-[#0F3D2E] text-[#C5A059] flex items-center justify-center shrink-0">
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] sm:text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider block">
                  Pilar {selectedPillar.num}
                </span>
                <h3 className="text-base sm:text-xl lg:text-2xl font-bold font-editorial text-[#0F3D2E] truncate">
                  {selectedPillar.title}
                </h3>
              </div>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded border border-[#E5E2DC] bg-[#0A291E] group">
              <Image
                src={selectedPillar.imageUrl || "/images/hero-santri-halaqah.jpg"}
                alt={selectedPillar.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover img-zoom"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/hero-santri-halaqah.jpg";
                }}
              />
            </div>

            <p className="text-xs sm:text-sm md:text-base text-[#1E242B] leading-snug sm:leading-relaxed">
              {selectedPillar.description}
            </p>

            {selectedPillar.points && selectedPillar.points.length > 0 && (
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
            )}

            <div className="pt-1">
              <a
                href="/ppdb"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D2E] hover:text-[#85641F] dark:hover:text-[#C5A059] underline underline-offset-4 transition-colors py-2 min-h-[44px]"
              >
                <span>Daftar santri baru untuk program ini</span>
              </a>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
