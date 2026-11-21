"use client";

import React, { useState, useEffect, useRef } from "react";
import MitraKerjasama from "@/components/MitraKerjasama";
import { PartnerItem } from "@/lib/db";
import {
  ShieldCheck,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Sparkles,
  PhoneCall,
  Clock,
  Compass,
  FileCheck,
  Quote,
  ChevronRight,
  ChevronLeft,
  FileText,
  Users,
  Award,
  Home,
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

  const testimonials = [
    {
      name: "H. Bambang Suherman",
      role: "Wali Santri asal Kota Jambi",
      child: "Orang Tua dari Muhammad Faris (Kelas XI IPA)",
      quote:
        "Alhamdulillah keputusan terbaik keluarga kami. Dahulu anak kami sulit lepas dari game di ponsel. Sejak mondok di MA Ihya' As-Sunnah, setiap pulang liburan langsung menjadi imam sholat di rumah dan adabnya luar biasa santun.",
    },
    {
      name: "dr. Hj. Siti Rahmawati",
      role: "Wali Santriwati asal Palembang",
      child: "Orang Tua dari Aisyah Humaira (Kelas X Keagamaan)",
      quote:
        "Sebagai ibu, awalnya sangat cemas melepas anak ke asrama. Namun melihat ketelatenan ustadzah dan lingkungan putri yang terjaga rapi, hati kami sangat tenang. Hafalan Qur'an putri kami sudah bertambah 8 juz mutqin dalam satu semester.",
    },
    {
      name: "Ustadz Ahmad Fauzan, S.Pd.I",
      role: "Wali Santri Alumni asal Riau",
      child: "Orang Tua dari Hafizh Al-Ghifari (Alumni 2024, Mahasiswa UIM Madinah)",
      quote:
        "Bimbingan para asatidz di MA Ihya' As-Sunnah tidak hanya mengajarkan materi, tetapi mencurahkan ruh tarbiyah. Putra kami alhamdulillah lolos beasiswa penuh di Universitas Islam Madinah atas izin Allah.",
    },
  ];

  // Auto-play slide testimoni wali santri
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState<boolean>(false);
  const testimonialTouchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isTestimonialPaused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isTestimonialPaused, testimonials.length]);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handleTestimonialTouchStart = (e: React.TouchEvent) => {
    testimonialTouchStartX.current = e.touches[0].clientX;
  };

  const handleTestimonialTouchEnd = (e: React.TouchEvent) => {
    if (testimonialTouchStartX.current === null) return;
    const diff = testimonialTouchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNextTestimonial();
      else handlePrevTestimonial();
    }
    testimonialTouchStartX.current = null;
  };

  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Panitia PPDB MA Ihya' As-Sunnah Singkut. Saya calon wali santri ingin berkonsultasi mengenai pendaftaran santri baru tahun ajaran ${academicYear}.`
  );

  return (
    <section id="wali-santri" className="pt-4 pb-6 sm:py-10 lg:py-16 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8 lg:space-y-12">
        
        {/* Editorial Section Header: Jarak Atas Bawah Rapat */}
        <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-editorial text-[#0F3D2E] leading-snug sm:leading-tight">
            5 Kepastian Utama untuk Masa Depan dan Keselamatan Akhlak Putra-Putri Anda
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#55606D] leading-snug sm:leading-relaxed">
            Kami memahami kegelisahan orang tua dalam memilih tempat terbaik untuk buah hati di era penuh fitnah ini. MA Ihya' As-Sunnah Singkut hadir memberikan solusi nyata:
          </p>
        </div>

        {/* 5 Reasons Interactive Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Navigation Pill List (Left 5 Cols) */}
          <div className="md:col-span-5 space-y-3">
            {reasons.map((r, idx) => {
              const IconComp = r.icon;
              const isSelected = activeTab === idx;
              return (
                <button
                  key={r.id}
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
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#C5A059]">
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
              );
            })}
          </div>

          {/* Detailed Content Panel (Right 7 Cols) */}
          <div className="md:col-span-7 bg-[#FAF9F6] rounded-xl border border-[#E5E2DC] p-4 sm:p-6 lg:p-8 space-y-6 shadow-sm">
            {(() => {
              const current = reasons[activeTab];
              const CurrentIcon = current.icon;
              return (
                <div className="space-y-6 animate-fade-up" key={current.id}>
                  {/* Top Badge & Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded bg-[#0F3D2E] text-[#C5A059] flex items-center justify-center shrink-0">
                        <CurrentIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A059]">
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

                  {/* Concern vs Solution Comparison Cards */}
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

                  {/* Bullet Points */}
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#55606D]">
                      Fasilitas &amp; Penerapan Riil:
                    </p>
                    <ul className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-[#1E242B]">
                      {current.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Footer in Detail Card - 1 Baris di Mobile dan Desktop */}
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
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 rounded bg-white hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] hover:border-[#C5A059] text-[11px] sm:text-xs font-bold transition-all min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                      <span className="sm:hidden truncate">Tanya Panitia</span>
                      <span className="hidden sm:inline">Tanya Panitia via WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* INFOGRAFIS ALUR PENDAFTARAN RESMI PPDB (3 LANGKAH MUDAH) */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#07241A] via-[#0F3D2E] to-[#07241A] text-white p-5 sm:p-8 lg:p-10 border border-[#C5A059]/40 shadow-2xl space-y-6 sm:space-y-8">
          
          {/* Subtle Ambient Glowing Orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Infographic Header Section */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-5 sm:pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#C5A059] text-[11px] sm:text-xs font-bold tracking-wider uppercase shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Infografis Alur Pendaftaran PPDB</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-editorial text-[#FAF9F6] tracking-tight">
                3 Langkah Masuk MA Ihya&apos; As-Sunnah Singkut
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/80 leading-relaxed">
                Panduan praktis pendaftaran santri baru yang transparan, berbasis online, dan mudah diikuti langsung dari rumah.
              </p>
            </div>

            {/* Quick Infographic Meta Tags */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-[#FAF9F6] bg-white/10 px-3 py-1.5 rounded-full border border-white/15 backdrop-blur-xs shadow-xs">
                <Clock className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                <span className="font-medium">~5 Menit Pengisian</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#FAF9F6] bg-white/10 px-3 py-1.5 rounded-full border border-white/15 backdrop-blur-xs shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                <span className="font-medium">100% Terverifikasi</span>
              </div>
            </div>
          </div>

          {/* Infographic Visual Steps Track */}
          <div className="relative z-10">
            {/* Desktop Connector Line Behind the Cards */}
            <div className="hidden md:block absolute top-10 left-12 right-12 h-0.5 border-t-2 border-dashed border-[#C5A059]/35 z-0" aria-hidden="true" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 relative z-10">
              
              {/* INFOGRAPHIC STEP 01 */}
              <div className="group relative rounded-xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/15 hover:border-[#C5A059] p-5 sm:p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
                {/* Background Watermark Number */}
                <span className="absolute -top-3 -right-2 text-7xl font-bold font-editorial text-white/[0.04] pointer-events-none select-none">
                  01
                </span>

                <div className="space-y-4">
                  {/* Step Milestone Node & Stage Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C5A059] to-[#99732B] text-[#0A291E] flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
                      <FileText className="w-5 h-5 text-[#0A291E]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-bold tracking-wider uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
                      Tahap 01
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-bold font-editorial text-white group-hover:text-[#F7F3E9] transition-colors">
                      Daftar Online &amp; Kirim Berkas
                    </h4>
                    <p className="text-xs text-[#FAF9F6]/80 leading-relaxed">
                      Isi formulir biodata via website atau kirim foto dokumen santri langsung melalui WhatsApp panitia.
                    </p>
                  </div>

                  {/* Checklist Infografis */}
                  <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Formulir ringkas 5 menit</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Unggah KK, Akta &amp; NISN</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Terbit Nomor Registrasi unik</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Step Indicator Badge */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-[#C5A059]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Proses: ~5 Menit</span>
                  </span>
                  <span className="hidden md:inline-flex items-center gap-0.5 text-white/50 text-[10px] group-hover:text-[#C5A059] transition-colors">
                    Lanjut <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* INFOGRAPHIC STEP 02 */}
              <div className="group relative rounded-xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/15 hover:border-[#C5A059] p-5 sm:p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
                {/* Background Watermark Number */}
                <span className="absolute -top-3 -right-2 text-7xl font-bold font-editorial text-white/[0.04] pointer-events-none select-none">
                  02
                </span>

                <div className="space-y-4">
                  {/* Step Milestone Node & Stage Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C5A059] to-[#99732B] text-[#0A291E] flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
                      <BookOpen className="w-5 h-5 text-[#0A291E]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-bold tracking-wider uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
                      Tahap 02
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-bold font-editorial text-white group-hover:text-[#F7F3E9] transition-colors">
                      Tes Tilawah &amp; Wawancara
                    </h4>
                    <p className="text-xs text-[#FAF9F6]/80 leading-relaxed">
                      Observasi kelancaran tilawah Al-Qur&apos;an dan wawancara kesiapan santri serta komitmen orang tua.
                    </p>
                  </div>

                  {/* Checklist Infografis */}
                  <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Uji baca Al-Qur&apos;an dasar &amp; tartil</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Wawancara santri &amp; wali santri</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Fleksibel: Daring (VC) atau Tatap Muka</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Step Indicator Badge */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-[#C5A059]">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Jadwal Fleksibel</span>
                  </span>
                  <span className="hidden md:inline-flex items-center gap-0.5 text-white/50 text-[10px] group-hover:text-[#C5A059] transition-colors">
                    Lanjut <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* INFOGRAPHIC STEP 03 */}
              <div className="group relative rounded-xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/15 hover:border-[#C5A059] p-5 sm:p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
                {/* Background Watermark Number */}
                <span className="absolute -top-3 -right-2 text-7xl font-bold font-editorial text-white/[0.04] pointer-events-none select-none">
                  03
                </span>

                <div className="space-y-4">
                  {/* Step Milestone Node & Stage Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C5A059] to-[#99732B] text-[#0A291E] flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
                      <Award className="w-5 h-5 text-[#0A291E]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-bold tracking-wider uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
                      Tahap 03
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-bold font-editorial text-white group-hover:text-[#F7F3E9] transition-colors">
                      Pengumuman &amp; Masuk Asrama
                    </h4>
                    <p className="text-xs text-[#FAF9F6]/80 leading-relaxed">
                      Pengumuman kelulusan berkas secara langsung, daftar ulang administrasi, dan penyambutan hangat di kampus asrama.
                    </p>
                  </div>

                  {/* Checklist Infografis */}
                  <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Pengumuman status kelulusan instan</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Pengambilan seragam &amp; kitab panduan</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#FAF9F6]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>Khutbah Ta&apos;aruf &amp; serah terima asrama</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Step Indicator Badge */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-[#C5A059]">
                  <span className="flex items-center gap-1">
                    <Home className="w-3.5 h-3.5" />
                    <span>Resmi Santri Mukim</span>
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[#C5A059] text-[10px] font-bold">
                    Selesai ✓
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Infographic KPI Stats Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-white block truncate">1 Hari Kerja</span>
                <span className="text-[10px] text-[#FAF9F6]/70 block truncate">Verifikasi Berkas Cepat</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-white block truncate">Maks. 15 Santri</span>
                <span className="text-[10px] text-[#FAF9F6]/70 block truncate">Per Halaqah Bimbingan</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-white block truncate">Bantuan Ramah WA</span>
                <span className="text-[10px] text-[#FAF9F6]/70 block truncate">Pendampingan Panitia 24 Jam</span>
              </div>
            </div>
          </div>

          {/* Quota Notice & Urgent Callout Action */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#07241A] border border-[#C5A059]/40 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3 text-left">
              <span className="relative flex h-3 w-3 shrink-0 mt-0.5 sm:mt-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C5A059]"></span>
              </span>
              <p className="text-xs text-[#FAF9F6] leading-relaxed">
                <strong className="text-[#C5A059]">Pemberitahuan Kuota Terbatas:</strong> Demi menjaga kualitas bimbingan tahfidz maksimal 15 santri per halaqah, penerimaan tahun ajaran {academicYear} hanya dibuka untuk <strong>3 rombel putra</strong> dan <strong>2 rombel putri</strong>.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) onNavigate("ppdb");
                }}
                className="flex-1 md:flex-none px-5 py-2.5 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold transition-all shadow-sm min-h-[44px] flex items-center justify-center gap-2 group"
              >
                <span>Daftar Sekarang</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href="https://wa.me/6285384780910?text=Assalamu%27alaikum%20Panitia%20PPDB%20MA%20Ihya%20As-Sunnah%2C%20saya%20ingin%20konsultasi%20pendaftaran"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none px-4 py-2.5 rounded bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-semibold transition-all min-h-[44px] flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="hidden sm:inline">Tanya Panitia</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Testimoni Orang Tua (Social Proof) - Auto Slide & Proporsional */}
        <div className="space-y-4 sm:space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1 sm:space-y-1.5 px-4">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Suara Hati Orang Tua Santri
            </span>
            <h3 className="text-lg sm:text-2xl font-bold font-editorial text-[#0F3D2E] leading-snug">
              Apa Kata Para Wali Santri yang Telah Mempercayakan Anaknya?
            </h3>
          </div>

          <div
            className="relative max-w-2xl mx-auto px-1 sm:px-0"
            onMouseEnter={() => setIsTestimonialPaused(true)}
            onMouseLeave={() => setIsTestimonialPaused(false)}
            onTouchStart={handleTestimonialTouchStart}
            onTouchEnd={handleTestimonialTouchEnd}
          >
            <div className="p-4 sm:p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] shadow-xs relative overflow-hidden transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3">
                <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#C5A059]/70 shrink-0" aria-hidden="true" />
                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-[#55606D] bg-white px-2 py-0.5 rounded-full border border-[#E5E2DC]">
                  <span>{activeTestimonial + 1}</span>
                  <span>/</span>
                  <span>{testimonials.length}</span>
                </div>
              </div>

              {/* Quote text: Dibuat tidak terlalu besar dan proporsional */}
              <div className="min-h-[72px] sm:min-h-[80px] flex items-center">
                <p className="text-xs sm:text-[13px] text-[#1E242B] italic leading-relaxed font-sans">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>
              </div>

              {/* Author Info & Navigasi */}
              <div className="border-t border-[#E5E2DC] mt-3.5 pt-3 flex items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold font-editorial text-[#0F3D2E] truncate">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-[#C5A059] truncate">
                    {testimonials[activeTestimonial].role}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#55606D] truncate">
                    {testimonials[activeTestimonial].child}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#E5E2DC] bg-white hover:bg-[#0F3D2E] hover:text-white text-[#0F3D2E] flex items-center justify-center transition-colors shadow-2xs"
                    aria-label="Testimoni sebelumnya"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#E5E2DC] bg-white hover:bg-[#0F3D2E] hover:text-white text-[#0F3D2E] flex items-center justify-center transition-colors shadow-2xs"
                    aria-label="Testimoni berikutnya"
                  >
                    <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center items-center gap-1.5 mt-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Buka testimoni ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeTestimonial === idx
                      ? "w-6 bg-[#C5A059]"
                      : "w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Consultation Strip: Padding & Jarak Rapat */}
        <div className="p-4 sm:p-6 lg:p-8 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1 max-w-xl">
            <h4 className="text-base sm:text-lg font-bold font-editorial text-[#0F3D2E]">
              Masih Ada Pertanyaan Mengenai Program, Biaya, atau Kehidupan Asrama?
            </h4>
            <p className="text-xs sm:text-sm text-[#55606D] leading-snug">
              Tim panitia PPDB kami siap melayani konsultasi dan silaturahmi dengan ramah dan cepat melalui sambungan WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href={`https://wa.me/6285384780910?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold transition-all shadow-md min-h-[40px] sm:min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" aria-hidden="true" />
              <span>Hubungi Panitia PPDB via WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Informasi Mitra & Jejaring Kerjasama Pendidikan */}
        <MitraKerjasama partners={partners} />

      </div>
    </section>
  );
}
