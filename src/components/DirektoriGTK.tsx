"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { Staff } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface DirektoriGTKProps {
  staffList: Staff[];
}

export default function DirektoriGTK({ staffList }: DirektoriGTKProps) {
  const [selectedDept, setSelectedDept] = useState<string>("Semua");

  const departments = ["Semua", "Pimpinan", "Dewan Asatidz", "Staf Kependidikan"];

  const filteredStaff = staffList.filter((s) => {
    if (selectedDept === "Semua") return true;
    return s.department === selectedDept;
  });

  return (
    <section id="gtk" className="py-10 sm:py-20 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E2DC]">
            <div>
              <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider block mb-1">
                Sumber Daya Manusia & Pendidik
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
                Direktori Guru dan Tenaga Kependidikan (GTK)
              </h2>
              <p className="mt-2 text-sm text-[#55606D] max-w-2xl">
                Didukung oleh asatidz alumni perguruan tinggi terkemuka dalam dan luar negeri yang kompeten, beradab, serta berdedikasi membina santri.
              </p>
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Filter kategori asatidz">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    selectedDept === dept
                      ? "bg-[#0F3D2E] text-white shadow-sm"
                      : "bg-[#FAF9F6] text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {filteredStaff.length === 0 ? (
          <div className="p-8 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-center text-sm text-[#55606D]">
            Belum ada data pendidik pada kategori ini.
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredStaff.map((person, idx) => (
            <ScrollReveal key={person.id} animation="fade-up" delay={Math.min(idx * 55, 220)} className="h-full">
            <div
              className="h-full bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg overflow-hidden shadow-sm hover:border-[#C5A059] transition-all flex flex-row sm:flex-col justify-between group card-lift"
            >
              {/* Photo Frame */}
              <div className="relative w-24 min-h-[112px] shrink-0 sm:w-full sm:min-h-0 sm:aspect-[4/5] bg-[#0A291E] overflow-hidden">
                <Image
                  src={person.photoUrl || "/images/kepala-madrasah.jpg"}
                  alt={person.fullName}
                  fill
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top img-zoom"
                />
                <div className="hidden sm:block absolute top-2 left-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#0F3D2E] text-[#FAF9F6] border border-[#C5A059]/40">
                    {person.department}
                  </span>
                </div>
              </div>

              {/* Information */}
              <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2 flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <span className="sm:hidden inline-block mb-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#0F3D2E] text-[#FAF9F6] border border-[#C5A059]/40">
                    {person.department}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold font-editorial text-[#0F3D2E] leading-snug line-clamp-2">
                    {person.fullName}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-semibold text-[#85641F] dark:text-[#C5A059] mt-0.5 truncate">
                    {person.position}
                  </p>
                </div>

                <div className="pt-1.5 sm:pt-2 border-t border-[#E5E2DC] space-y-1 text-[11px] sm:text-xs text-[#55606D]">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#85641F] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                    <span className="truncate">{person.subjectTaught}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#85641F] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                    <span className="truncate">{person.education}</span>
                  </div>
                  <div className="text-[10px] text-[#55606D] font-mono pt-0.5 sm:pt-1 truncate">
                    NIP/NUPTK: {person.nipNuptk}
                  </div>
                </div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
        )}

      </div>
    </section>
  );
}
