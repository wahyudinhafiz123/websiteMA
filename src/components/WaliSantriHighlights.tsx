"use client";

import React from "react";
import MitraKerjasama from "@/components/MitraKerjasama";
import ScrollReveal from "@/components/ScrollReveal";
import { PartnerItem } from "@/lib/db";
import {
  BookOpen,
  MessageCircle,
  Clock,
  FileText,
  Award,
  ArrowRight,
} from "lucide-react";

interface WaliSantriHighlightsProps {
  academicYear: string;
  partners?: PartnerItem[];
  onNavigate?: (sectionId: string) => void;
}

export default function WaliSantriHighlights({
  academicYear,
  partners = [],
  onNavigate,
}: WaliSantriHighlightsProps) {
  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Panitia PPDB MA Ihya' As-Sunnah Singkut. Saya calon wali santri ingin berkonsultasi mengenai pendaftaran santri baru tahun ajaran ${academicYear}.`
  );

  return (
    <section id="wali-santri" className="py-6 sm:py-10 lg:py-16 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8 lg:space-y-12">
        <ScrollReveal animation="fade-up" delay={80}>
        <div className="rounded-2xl bg-[#FAF9F6] text-[#1E242B] p-5 sm:p-8 border border-[#E5E2DC] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E2DC] pb-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#85641F] dark:text-[#C5A059] block">
                Alur Pendaftaran PPDB TA {academicYear}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] tracking-tight">
                3 Langkah Daftar Santri Baru
              </h3>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#55606D] shrink-0">
              <Clock className="w-4 h-4 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
              <span>Verifikasi berkas maks. 1 hari kerja</span>
            </div>
          </div>

          <div className="relative">
            <div
              className="hidden md:block absolute top-8 left-16 right-16 border-t border-dashed border-[#E5E2DC] pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 relative z-10">
              {[
                {
                  num: "01",
                  icon: FileText,
                  title: "Daftar Online",
                  summary: "Isi formulir & unggah KK, Akta, serta NISN (~5 menit).",
                  note: "Terbit No. Registrasi",
                },
                {
                  num: "02",
                  icon: BookOpen,
                  title: "Tes & Wawancara",
                  summary: "Uji tilawah Al-Qur'an dan wawancara komitmen.",
                  note: "Daring (VC) / Tatap Muka",
                },
                {
                  num: "03",
                  icon: Award,
                  title: "Lulus & Masuk Asrama",
                  summary: "Cek pengumuman online, daftar ulang, lalu ta'aruf.",
                  note: "Resmi Santri Mukim",
                },
              ].map((step, sIdx) => {
                const StepIcon = step.icon;
                return (
                  <ScrollReveal key={step.num} animation="fade-up" delay={sIdx * 80} className="h-full">
                  <div
                    className="h-full rounded-xl bg-white border border-[#E5E2DC] hover:border-[#C5A059] transition-colors p-5 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-10 h-10 rounded-lg bg-[#0F3D2E] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                          {step.num}
                        </div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase">
                          <StepIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tahap {step.num}</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-base sm:text-lg font-bold font-editorial text-[#0F3D2E]">
                          {step.title}
                        </h4>
                        <p className="text-xs text-[#55606D] leading-relaxed">
                          {step.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[#E5E2DC] text-[11px] font-semibold text-[#85641F] dark:text-[#C5A059]">
                      {step.note}
                    </div>
                  </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E2DC] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-bold text-[#0F3D2E]">
                Segera Daftarkan Putra-Putri Anda Hari Ini
              </p>
              <p className="text-xs text-[#55606D] leading-relaxed">
                Lengkapi formulir online dari rumah agar jadwal tes tilawah dapat segera diatur oleh panitia (Senin - Sabtu, 07.30 - 15.30 WIB).
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) onNavigate("ppdb");
                }}
                className="flex-1 md:flex-none px-5 py-2.5 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold transition-all shadow-sm min-h-[44px] inline-flex items-center justify-center gap-1.5"
              >
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <a
                href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none px-4 py-2.5 rounded-lg bg-white hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] hover:border-[#C5A059] text-xs font-semibold transition-all min-h-[44px] inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#157A3D] dark:text-[#25D366]" aria-hidden="true" />
                <span>Tanya Panitia</span>
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={100}>
        <div className="p-4 sm:p-6 lg:p-8 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1 max-w-xl">
            <h4 className="text-base sm:text-lg font-bold font-editorial text-[#0F3D2E]">
              Masih Ada Pertanyaan Mengenai Program, Biaya, atau Kehidupan Asrama?
            </h4>
            <p className="text-xs sm:text-sm text-[#55606D] leading-snug">
              Tim panitia PPDB kami siap melayani konsultasi dan silaturahmi melalui sambungan WhatsApp resmi madrasah.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs sm:text-sm font-bold transition-all shadow-sm min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Hubungi Panitia PPDB via WhatsApp</span>
            </a>
          </div>
        </div>
        </ScrollReveal>

        <MitraKerjasama partners={partners} />

      </div>
    </section>
  );
}
