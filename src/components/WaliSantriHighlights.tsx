"use client";

import React, { useState } from "react";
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

  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Panitia PPDB MA Ihya' As-Sunnah Singkut. Saya calon wali santri ingin berkonsultasi mengenai pendaftaran santri baru tahun ajaran ${academicYear}.`
  );

  return (
    <section id="wali-santri" className="py-16 sm:py-20 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E5E2DC] text-xs font-semibold text-[#0F3D2E] tracking-wider uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
            <span>Panduan Khusus Calon Wali Santri</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-editorial text-[#0F3D2E] leading-tight">
            5 Kepastian Utama untuk Masa Depan dan Keselamatan Akhlak Putra-Putri Anda
          </h2>

          <p className="text-sm sm:text-base text-[#55606D] leading-relaxed">
            Kami memahami kegelisahan orang tua dalam memilih tempat terbaik untuk buah hati di era penuh fitnah ini. MA Ihya' As-Sunnah Singkut hadir memberikan solusi nyata:
          </p>
        </div>

        {/* 5 Reasons Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Pill List (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {reasons.map((r, idx) => {
              const IconComp = r.icon;
              const isSelected = activeTab === idx;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-lg border transition-all flex items-start gap-3.5 min-h-[44px] ${
                    isSelected
                      ? "bg-[#FAF9F6] border-[#0F3D2E] shadow-md ring-1 ring-[#0F3D2E]"
                      : "bg-white border-[#E5E2DC] hover:border-[#C5A059] hover:bg-[#FAF9F6]/50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#0F3D2E] text-[#C5A059]"
                        : "bg-[#F3F1EC] text-[#0F3D2E]"
                    }`}
                  >
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                        Alasan 0{idx + 1}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#0F3D2E] text-white">
                          Aktif
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F3D2E] font-editorial leading-snug mt-1">
                      {r.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Content Panel (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-[#FAF9F6] rounded-xl border border-[#E5E2DC] p-6 sm:p-8 space-y-6 shadow-sm">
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

                  {/* CTA Footer in Detail Card */}
                  <div className="pt-4 border-t border-[#E5E2DC] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigate) onNavigate("ppdb");
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold transition-all shadow-sm min-h-[44px]"
                    >
                      <span>Lihat Syarat &amp; Biaya Pendaftaran</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    </button>

                    <a
                      href={`https://wa.me/6282281934988?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-white hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] hover:border-[#C5A059] text-xs font-bold transition-all min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                      <span>Tanya Panitia via WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* 3 Langkah Mudah Pendaftaran (Alur Ringkas PPDB) */}
        <div className="p-6 sm:p-10 rounded-2xl bg-[#0F3D2E] text-white space-y-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                Alur Pendaftaran Mudah &amp; Cepat
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-editorial text-[#FAF9F6]">
                3 Langkah Masuk MA Ihya' As-Sunnah Singkut
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#FAF9F6]/90 bg-white/10 px-3.5 py-2 rounded-full border border-white/20">
              <Clock className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Proses Seleksi Transparan &amp; Cepat</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-[#C5A059] text-[#0F3D2E] font-bold text-sm flex items-center justify-center">
                  1
                </span>
                <span className="text-[11px] text-[#C5A059] uppercase font-bold tracking-wider">
                  Tahap 1
                </span>
              </div>
              <h4 className="text-base font-bold font-editorial text-white">
                Daftar Online (5 Menit)
              </h4>
              <p className="text-xs text-[#FAF9F6]/80 leading-relaxed">
                Isi formulir online melalui website atau kirim data berkas via WhatsApp resmi panitia PPDB.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-[#C5A059] text-[#0F3D2E] font-bold text-sm flex items-center justify-center">
                  2
                </span>
                <span className="text-[11px] text-[#C5A059] uppercase font-bold tracking-wider">
                  Tahap 2
                </span>
              </div>
              <h4 className="text-base font-bold font-editorial text-white">
                Tes Baca Qur'an &amp; Wawancara
              </h4>
              <p className="text-xs text-[#FAF9F6]/80 leading-relaxed">
                Observasi kelancaran tilawah Al-Qur'an dan wawancara kesiapan santri serta orang tua (dapat dilakukan daring atau tatap muka).
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-[#C5A059] text-[#0F3D2E] font-bold text-sm flex items-center justify-center">
                  3
                </span>
                <span className="text-[11px] text-[#C5A059] uppercase font-bold tracking-wider">
                  Tahap 3
                </span>
              </div>
              <h4 className="text-base font-bold font-editorial text-white">
                Pengumuman &amp; Masuk Asrama
              </h4>
              <p className="text-xs text-[#FAF9F6]/80 leading-relaxed">
                Pengumuman kelulusan berkas secara langsung, daftar ulang administrasi, dan penyambutan hangat santri baru di kampus asrama.
              </p>
            </div>
          </div>

          {/* Quota Notice & Urgent Callout */}
          <div className="p-4 rounded-xl bg-[#0A291E] border border-[#C5A059]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C5A059]"></span>
              </span>
              <p className="text-xs text-[#FAF9F6] leading-relaxed">
                <strong className="text-[#C5A059]">Pemberitahuan Kuota Terbatas:</strong> Demi menjaga kualitas bimbingan tahfidz maksimal 15 santri per halaqah, penerimaan tahun ajaran {academicYear} hanya dibuka untuk <strong>3 rombel putra</strong> dan <strong>2 rombel putri</strong>.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) onNavigate("ppdb");
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold transition-all shadow-sm min-h-[44px] flex items-center justify-center gap-2"
              >
                <span>Daftar Sekarang</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Testimoni Orang Tua (Social Proof) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Suara Hati Orang Tua Santri
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-editorial text-[#0F3D2E]">
              Apa Kata Para Wali Santri yang Telah Mempercayakan Anaknya?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between space-y-4 hover:border-[#C5A059] transition-all card-lift shadow-xs"
              >
                <div className="space-y-3">
                  <Quote className="w-8 h-8 text-[#C5A059]/50" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-[#1E242B] italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div className="border-t border-[#E5E2DC] pt-4 space-y-0.5">
                  <h4 className="text-sm font-bold font-editorial text-[#0F3D2E]">
                    {t.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-[#C5A059]">
                    {t.role}
                  </p>
                  <p className="text-[10px] text-[#55606D]">
                    {t.child}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Consultation Strip */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1 max-w-xl">
            <h4 className="text-lg font-bold font-editorial text-[#0F3D2E]">
              Masih Ada Pertanyaan Mengenai Program, Biaya, atau Kehidupan Asrama?
            </h4>
            <p className="text-xs sm:text-sm text-[#55606D]">
              Tim panitia PPDB kami siap melayani konsultasi dan silaturahmi dengan ramah dan cepat melalui sambungan WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/6282281934988?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold transition-all shadow-md min-h-[44px]"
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
