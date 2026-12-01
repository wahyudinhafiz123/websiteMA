"use client";

import React, { useState } from "react";
import MitraKerjasama from "@/components/MitraKerjasama";
import ScrollReveal from "@/components/ScrollReveal";
import { PartnerItem } from "@/lib/db";
import {
  ShieldCheck,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  CheckCircle2,
  MessageCircle,
  Clock,
  Compass,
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
  const [activeTab, setActiveTab] = useState<number>(0);

  const reasons = [
    {
      id: "moral-gadget",
      title: "Benteng Moral & Asrama Bebas Distraksi Gadget",
      subtitle: "Melindungi buah hati dari paparan negatif era digital",
      icon: ShieldCheck,
      color: "#0F3D2E",
      highlight: "100% Bebas Smartphone Liar",
      concern:
        "Orang tua cemas anak terpapar candu gawai, game online, pornografi, judi online, dan pergaulan menyimpang di luar rumah.",
      solution:
        "Di MA Ihya' As-Sunnah, santri hidup dalam ekosistem asrama yang steril dari gadget liar. Santri fokus menghafal, belajar, dan beribadah. Komunikasi berkala dengan orang tua tetap difasilitasi dengan tertib dan terjadwal.",
      features: [
        "Pengawasan musyrif asrama 24 jam penuh",
        "Komunikasi terjadwal via telepon pondok",
        "Lingkungan islami tanpa perundungan (bullying)",
      ],
    },
    {
      id: "tahfidz-sanad",
      title: "Tahfidz Al-Qur'an 30 Juz Bersanad Mutqin",
      subtitle: "Hadiah mahkota kemuliaan terbaik untuk ayah dan bunda di akhirat",
      icon: BookOpen,
      color: "#C5A059",
      highlight: "Sanad Riwayat Hafs 'an 'Ashim",
      concern:
        "Banyak program tahfidz hanya mengejar kuantitas tanpa memperhatikan mutu bacaan, tajwid, dan kelancaran mutqin.",
      solution:
        "Halaqah Al-Qur'an dibimbing langsung oleh muhaffidz pemegang sanad mutqin. Menggunakan metode tikrar terstruktur dan tasmi' akbar berkala, sehingga hafalan santri melekat kokoh dalam dada.",
      features: [
        "Rasio 1 pembimbing untuk 15-20 santri",
        "Setoran rutin bakda Shubuh dan Maghrib",
        "Ujian tasmi' 5, 10, hingga 30 juz bil ghoib",
      ],
    },
    {
      id: "akidah-adab",
      title: "Pondasi Akidah Shahihah & Pembiasaan Adab Salaf",
      subtitle: "Adab dan akhlak mulia ditanamkan mendalam sebelum ilmu",
      icon: HeartHandshake,
      color: "#0F3D2E",
      highlight: "Adab Sebelum Ilmu",
      concern:
        "Anak cerdas namun minim rasa hormat kepada orang tua, lalai sholat, dan tidak terbiasa mandiri.",
      solution:
        "Setiap santri dibiasakan sholat 5 waktu berjamaah di masjid jami' pada shaf awal, puasa sunnah, kajian kitab akhlak salaf, dan penanaman birrul walidain (berbakti kepada orang tua).",
      features: [
        "Pembiasaan sholat berjamaah tepat waktu",
        "Kemandirian mencuci, merapikan kamar, dan disiplin",
        "Kajian rutin akidah dan akhlakul karimah",
      ],
    },
    {
      id: "jalur-kuliah",
      title: "Pintu Masuk Timur Tengah & Tembus PTN Favorit",
      subtitle: "Keseimbangan ilmu syar'i dan bekal sains modern masa depan",
      icon: GraduationCap,
      color: "#C5A059",
      highlight: "Dwi-Ijazah Resmi",
      concern:
        "Khawatir masa depan santri terbatas atau ijazah tidak diakui untuk melanjutkan kuliah umum.",
      solution:
        "Santri memperoleh ijazah resmi Kementerian Agama (Akreditasi B) dan ijazah pesantren. Madrasah memiliki rekam jejak alumni yang lolos beasiswa Universitas Islam Madinah, Al-Azhar Kairo, serta jalur SNBP/SNBT ke UGM, UI, IPB, dan UIN.",
      features: [
        "Bimbingan muadalah & tes seleksi Timur Tengah",
        "Kelas intensif UTBK SNBT dan olimpiade sains",
        "Kombinasi kurikulum Kemenag dan kurikulum diniyyah",
      ],
    },
    {
      id: "pengasuhan-sehat",
      title: "Pola Asuh Penuh Kasih Sayang & Fasilitas Representatif",
      subtitle: "Kenyamanan dan kesehatan santri diperhatikan layaknya anak kandung",
      icon: Compass,
      color: "#0F3D2E",
      highlight: "Gizi & Fasilitas Lengkap",
      concern:
        "Kekhawatiran asrama kotor, gizi makanan buruk, serta penanganan saat santri sakit.",
      solution:
        "Menu makan 3 kali sehari disiapkan dengan standar gizi seimbang. Pos Kesehatan Pesantren (Poskestren) siap mendampingi, didukung asrama terpisah total putra dan putri serta sarana olahraga panahan sunnah.",
      features: [
        "Makan 3x sehari menu higienis & bergizi seimbang",
        "Layanan Poskestren dan rujukan medis cepat",
        "Asrama nyaman dengan pembagian rombel tertata",
      ],
    },
  ];

  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Panitia PPDB MA Ihya' As-Sunnah Singkut. Saya calon wali santri ingin berkonsultasi mengenai pendaftaran santri baru tahun ajaran ${academicYear}.`
  );

  return (
    <section id="wali-santri" className="pt-4 pb-6 sm:py-10 lg:py-16 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8 lg:space-y-12">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-editorial text-[#0F3D2E] leading-snug sm:leading-tight">
              5 Kepastian Utama untuk Masa Depan dan Keselamatan Akhlak Putra-Putri Anda
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-[#55606D] leading-snug sm:leading-relaxed">
              Kami memahami kegelisahan orang tua dalam memilih tempat terbaik untuk buah hati di era penuh fitnah ini. MA Ihya' As-Sunnah Singkut hadir memberikan solusi nyata:
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            {reasons.map((r, idx) => {
              const IconComp = r.icon;
              const isSelected = activeTab === idx;
              return (
                <ScrollReveal key={r.id} animation="fade-up" delay={Math.min(idx * 55, 220)}>
                <button
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-3 sm:p-4 rounded-lg border transition-all flex items-center gap-3 min-h-[44px] ${
                    isSelected
                      ? "bg-[#FAF9F6] border-[#0F3D2E] shadow-md ring-1 ring-[#0F3D2E]"
                      : "bg-white border-[#E5E2DC] hover:border-[#C5A059] hover:bg-[#FAF9F6]/50"
                  }`}
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#0F3D2E] text-[#C5A059]"
                        : "bg-[#F3F1EC] text-[#0F3D2E]"
                    }`}
                  >
                    <IconComp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#85641F] dark:text-[#C5A059]">
                        Alasan 0{idx + 1}
                      </span>
                      {isSelected && (
                        <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#0F3D2E] text-white">
                          Aktif
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#0F3D2E] font-editorial leading-snug mt-0.5 truncate">
                      {r.title}
                    </h3>
                  </div>
                </button>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal animation="fade-up" delay={120} className="md:col-span-7">
          <div className="bg-[#FAF9F6] rounded-xl border border-[#E5E2DC] p-4 sm:p-6 lg:p-8 space-y-6 shadow-sm">
            {(() => {
              const current = reasons[activeTab];
              const CurrentIcon = current.icon;
              return (
                <div className="space-y-6 animate-fade-up" key={current.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded bg-[#0F3D2E] text-[#C5A059] flex items-center justify-center shrink-0">
                        <CurrentIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#85641F] dark:text-[#C5A059]">
                          Keunggulan Utama
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold font-editorial text-[#0F3D2E]">
                          {current.title}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#0F3D2E] text-[#FAF9F6] text-xs font-bold">
                      {current.highlight}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-red-50/60 border border-red-200/80">
                      <p className="text-xs font-bold text-red-900 uppercase tracking-wide mb-1">
                        Kekhawatiran Umum Orang Tua:
                      </p>
                      <p className="text-xs sm:text-sm text-red-800 leading-relaxed">
                        {current.concern}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-[#0F3D2E]/5 border border-[#0F3D2E]/20">
                      <p className="text-xs font-bold text-[#0F3D2E] uppercase tracking-wide mb-1">
                        Jawaban &amp; Solusi MA Ihya' As-Sunnah:
                      </p>
                      <p className="text-xs sm:text-sm text-[#1E242B] leading-relaxed">
                        {current.solution}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#55606D]">
                      Fasilitas &amp; Penerapan Riil:
                    </p>
                    <ul className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-[#1E242B]">
                      {current.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#85641F] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E5E2DC] grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigate) onNavigate("ppdb");
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-[11px] sm:text-xs font-bold transition-all shadow-sm min-h-[44px]"
                    >
                      <span className="sm:hidden truncate">Syarat &amp; Biaya</span>
                      <span className="hidden sm:inline">Lihat Syarat &amp; Biaya Pendaftaran</span>
                    </button>

                    <a
                      href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 rounded bg-white hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] hover:border-[#C5A059] text-[11px] sm:text-xs font-bold transition-all min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#157A3D] dark:text-[#25D366] shrink-0" aria-hidden="true" />
                      <span className="sm:hidden truncate">Tanya Panitia</span>
                      <span className="hidden sm:inline">Tanya Panitia via WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })()}
          </div>
          </ScrollReveal>
        </div>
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
