"use client";

import React, { useState } from "react";
import { Users, Award, BookOpen, MapPin, Layers, GraduationCap, CheckCircle2, TrendingUp } from "lucide-react";
import { StudentStats } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface DataSiswaProps {
  stats: StudentStats;
}

export default function DataSiswa({ stats }: DataSiswaProps) {
  const [activeTab, setActiveTab] = useState<"classes" | "tahfidz" | "programs" | "regions">("classes");

  return (
    <section id="data-siswa" className="py-20 bg-white border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Section */}
        <ScrollReveal animation="fade-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E2DC]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase mb-1.5">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Data &amp; Statistik Santri</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Statistik Kependudukan Santri Madrasah
            </h2>
            <p className="mt-2 text-sm text-[#55606D] leading-relaxed">
              Rekapitulasi resmi populasi santri mukim, pembagian kelas putra dan putri, capaian target hafalan Al-Qur&apos;an bersanad, serta sebaran daerah asal di Pulau Sumatera.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Tab data santri">
            <button
              role="tab"
              aria-selected={activeTab === "classes"}
              onClick={() => setActiveTab("classes")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "classes"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-[#FAF9F6] text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Kelas &amp; Rombel</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "tahfidz"}
              onClick={() => setActiveTab("tahfidz")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "tahfidz"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-[#FAF9F6] text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Capaian Tahfidz</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "programs"}
              onClick={() => setActiveTab("programs")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "programs"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-[#FAF9F6] text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Peminatan Program</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "regions"}
              onClick={() => setActiveTab("regions")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "regions"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-[#FAF9F6] text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Asal Daerah</span>
            </button>
          </div>
        </div>
        </ScrollReveal>

        {/* 4 Kartu Metrik Utama */}
        <ScrollReveal animation="fade-up" delay={70}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#FAF9F6] p-5 rounded-lg border border-[#E5E2DC] shadow-xs space-y-2 card-lift">
            <span className="text-xs font-bold text-[#55606D] uppercase tracking-wider block">
              Total Santri Mukim
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-editorial text-[#0F3D2E] font-mono">
                {stats.totalStudents}
              </span>
              <span className="text-xs text-[#55606D]">Santri Aktif</span>
            </div>
            <p className="text-[11px] text-[#55606D] border-t border-[#E5E2DC] pt-2">
              100% tinggal di asrama pesantren (Boarding School).
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-5 rounded-lg border border-[#E5E2DC] shadow-xs space-y-2 card-lift">
            <span className="text-xs font-bold text-[#55606D] uppercase tracking-wider block">
              Komposisi Santri
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-editorial text-[#0F3D2E]">
                {stats.maleStudents} Putra
              </span>
              <span className="text-xs text-[#55606D]">•</span>
              <span className="text-xl font-bold font-editorial text-[#85641F] dark:text-[#C5A059]">
                {stats.femaleStudents} Putri
              </span>
            </div>
            <p className="text-[11px] text-[#55606D] border-t border-[#E5E2DC] pt-2">
              Gedung asrama &amp; kelas terpisah secara syar&apos;i.
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-5 rounded-lg border border-[#E5E2DC] shadow-xs space-y-2 card-lift">
            <span className="text-xs font-bold text-[#55606D] uppercase tracking-wider block">
              Rombongan Belajar
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-editorial text-[#0F3D2E] font-mono">
                {stats.totalClasses}
              </span>
              <span className="text-xs text-[#55606D]">Kelas Representatif</span>
            </div>
            <p className="text-[11px] text-[#55606D] border-t border-[#E5E2DC] pt-2">
              Rata-rata {stats.totalClasses > 0 ? Math.round(stats.totalStudents / stats.totalClasses) : 0} santri per kelas (kondusif &amp; fokus).
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-5 rounded-lg border border-[#E5E2DC] shadow-xs space-y-2 card-lift">
            <span className="text-xs font-bold text-[#55606D] uppercase tracking-wider block">
              Mutqin 30 Juz Bersanad
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-editorial text-[#0F3D2E] font-mono">
                {stats.tahfidzAchievements[0]?.count ?? 0}
              </span>
              <span className="text-xs text-[#85641F] dark:text-[#C5A059] font-bold">Santri Al-Hafizh</span>
            </div>
            <p className="text-[11px] text-[#55606D] border-t border-[#E5E2DC] pt-2">
              Tuntas tasmi&apos; 30 juz sekali duduk dan lulus sanad.
            </p>
          </div>
        </div>
        </ScrollReveal>

        {/* Tab Content Display */}
        <ScrollReveal animation="fade-up" delay={120}>
        <div className="bg-[#FAF9F6] rounded-xl border border-[#E5E2DC] p-6 sm:p-8 space-y-6 shadow-xs animate-fade-up">
          {activeTab === "classes" && (
            <div className="space-y-6">
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  Distribusi Santri per Jenjang Kelas (Tahun Ajaran 2026/2027)
                </h3>
                <p className="text-xs sm:text-sm text-[#55606D] mt-1">
                  Seluruh rombel dikelola dengan pembatasan rasio ideal demi memaksimalkan talaqqi tahfidz dan serapan materi kurikulum Kemenag.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-white border-b border-[#E5E2DC] text-[#0F3D2E] uppercase font-bold text-[11px]">
                      <th className="py-3 px-4">Tingkat Jenjang</th>
                      <th className="py-3 px-4">Santri Putra</th>
                      <th className="py-3 px-4">Santri Putri</th>
                      <th className="py-3 px-4">Jumlah Rombel</th>
                      <th className="py-3 px-4 text-right">Total Santri</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E2DC]">
                    {stats.classDistribution.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/80 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-[#0F3D2E]">{row.level}</td>
                        <td className="py-3.5 px-4 text-[#55606D] font-mono">{row.male} Santri</td>
                        <td className="py-3.5 px-4 text-[#55606D] font-mono">{row.female} Santri</td>
                        <td className="py-3.5 px-4 text-[#55606D]">{row.classes} Rombel</td>
                        <td className="py-3.5 px-4 text-right font-bold text-[#0F3D2E] font-mono">
                          {row.total} Santri
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-white font-bold text-[#0F3D2E] border-t-2 border-[#0F3D2E]">
                      <td className="py-3.5 px-4">Total Keseluruhan</td>
                      <td className="py-3.5 px-4 font-mono">{stats.maleStudents}</td>
                      <td className="py-3.5 px-4 font-mono">{stats.femaleStudents}</td>
                      <td className="py-3.5 px-4 font-mono">{stats.totalClasses} Rombel</td>
                      <td className="py-3.5 px-4 text-right font-mono text-base">{stats.totalStudents} Santri</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {activeTab === "tahfidz" && (
            <div className="space-y-6">
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  Progres Capaian Hafalan Al-Qur&apos;an Santri Aktif
                </h3>
                <p className="text-xs sm:text-sm text-[#55606D] mt-1">
                  Evaluasi berkala mutaba&apos;ah ziyadah dan muroja&apos;ah di bawah bimbingan musyrif bersanad riwayat Hafs &apos;an &apos;Ashim.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.tahfidzAchievements.map((item, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-lg border border-[#E5E2DC] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#0F3D2E]">{item.range}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0F3D2E] text-white font-mono">
                        {item.count} Santri ({item.percentage}%)
                      </span>
                    </div>

                    <div className="w-full bg-[#FAF9F6] h-2.5 rounded-full overflow-hidden border border-[#E5E2DC]">
                      <div
                        className="bg-[#C5A059] h-full rounded-full transition-all duration-700"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>

                    <p className="text-xs text-[#55606D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "programs" && (
            <div className="space-y-6">
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  Distribusi Peminatan Program Akademik
                </h3>
                <p className="text-xs sm:text-sm text-[#55606D] mt-1">
                  Santri diarahkan sesuai bakat dan rencana studi lanjut ke universitas dalam negeri maupun luar negeri.
                </p>
              </div>

              <div className="space-y-4">
                {stats.programDistribution.map((prog, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-lg border border-[#E5E2DC] space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-[#0F3D2E]">{prog.program}</span>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-[#55606D]">{prog.count} Santri</span>
                        <span className="text-[#0F3D2E] font-bold">({prog.percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-[#FAF9F6] h-3 rounded-full overflow-hidden border border-[#E5E2DC]">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          idx === 0 ? "bg-[#0F3D2E]" : idx === 1 ? "bg-[#C5A059]" : "bg-[#1E5642]"
                        }`}
                        style={{ width: `${prog.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "regions" && (
            <div className="space-y-6">
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  Sebaran Geografis Asal Santri di Pulau Sumatera
                </h3>
                <p className="text-xs sm:text-sm text-[#55606D] mt-1">
                  MA Ihya&apos; As-Sunnah Singkut menerima dan mendidik santri dari seluruh penjuru Sumatera dan wilayah nusantara.
                </p>
              </div>

              <div className="space-y-3.5">
                {stats.regionalDistribution.map((reg, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg border border-[#E5E2DC] space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm font-semibold">
                      <span className="text-[#0F3D2E]">{reg.region}</span>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-[#55606D]">{reg.count} Santri</span>
                        <span className="text-[#0F3D2E] font-bold">({reg.percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-[#FAF9F6] h-2.5 rounded-full overflow-hidden border border-[#E5E2DC]">
                      <div
                        className="bg-[#0F3D2E] h-full rounded-full transition-all duration-700"
                        style={{ width: `${reg.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
        </ScrollReveal>

        {/* Note Callout */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div className="bg-[#0F3D2E] text-white p-6 rounded-lg border border-[#C5A059]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold font-editorial text-[#FAF9F6]">
              Pendaftaran Santri Baru Terbuka untuk Seluruh Indonesia
            </h4>
            <p className="text-xs text-[#E5E2DC]">
              Tersedia fasilitas asrama putra dan putri mandiri dengan pengawasan asatidz musyrif 24 jam.
            </p>
          </div>

          <a
            href="#ppdb"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold shrink-0 min-h-[44px]"
          >
            <span>Daftar Seleksi PPDB TA 2026/2027</span>
          </a>
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
