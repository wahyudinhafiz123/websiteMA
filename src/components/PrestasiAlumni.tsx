"use client";

import React, { useState } from "react";
import { GraduationCap, Award, BookOpen, Globe, TrendingUp, Building2 } from "lucide-react";
import { AlumniRecord } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface PrestasiAlumniProps {
  alumni: AlumniRecord[];
}

export default function PrestasiAlumni({ alumni }: PrestasiAlumniProps) {
  const [activeTab, setActiveTab] = useState<"all" | "middle_east" | "ptn" | "demography">("all");

  const filterAlumni = () => {
    if (activeTab === "middle_east") {
      return alumni.filter((a) => a.category === "Timur Tengah");
    }
    if (activeTab === "ptn") {
      return alumni.filter((a) => a.category === "Perguruan Tinggi Negeri");
    }
    return alumni;
  };

  const displayedAlumni = filterAlumni();

  // Data demografi asal daerah santri
  const demographyData = [
    { province: "Provinsi Jambi (Tuan Rumah)", percentage: 42, count: "202 Santri", color: "bg-[#0F3D2E]" },
    { province: "Provinsi Sumatera Selatan", percentage: 26, count: "125 Santri", color: "bg-[#1E5642]" },
    { province: "Provinsi Riau", percentage: 14, count: "67 Santri", color: "bg-[#C5A059]" },
    { province: "Provinsi Sumatera Barat", percentage: 11, count: "53 Santri", color: "bg-[#B38E46]" },
    { province: "Provinsi Bengkulu & Lainnya", percentage: 7, count: "33 Santri", color: "bg-[#55606D]" },
  ];

  return (
    <section id="prestasi" className="py-10 sm:py-20 bg-[#FAF9F6] border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        
        {/* Header Section */}
        <ScrollReveal animation="fade-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E2DC]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#85641F] dark:text-[#C5A059] tracking-wider uppercase mb-1.5">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bimbingan Studi Lanjut &amp; Prestasi Alumni</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Jejak Langkah Alumni ke Perguruan Tinggi Impian
            </h2>
            <p className="mt-2 text-sm text-[#55606D] leading-relaxed">
              Bukti nyata keterpaduan kurikulum kepesantrenan dan sains modern: santri MA Ihya&apos; As-Sunnah Singkut berhasil menembus universitas bergengsi di Timur Tengah dan Perguruan Tinggi Negeri ternama.
            </p>
          </div>

          {/* Navigation Filter Buttons (Desktop & Tablet saja) */}
          <div className="hidden md:flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter prestasi dan alumni">
            <button
              role="tab"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "all"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Semua Alumni</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "middle_east"}
              onClick={() => setActiveTab("middle_east")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "middle_east"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Timur Tengah</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "ptn"}
              onClick={() => setActiveTab("ptn")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "ptn"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>PTN Favorit</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "demography"}
              onClick={() => setActiveTab("demography")}
              className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "demography"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Demografi Santri</span>
            </button>
          </div>
        </div>
        </ScrollReveal>

        {/* 3 Keunggulan Capaian Utama */}
        <ScrollReveal animation="fade-up" delay={70}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex items-start gap-3.5 shadow-xs card-lift">
            <div className="w-10 h-10 rounded bg-[#0F3D2E]/10 flex items-center justify-center text-[#0F3D2E] shrink-0">
              <Globe className="w-5 h-5 text-[#0F3D2E]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0F3D2E]">Beasiswa Timur Tengah</h3>
              <p className="text-xs text-[#55606D] mt-1">
                Lulusan lolos seleksi beasiswa Universitas Islam Madinah (KSA) dan Al-Azhar Kairo setiap tahunnya.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex items-start gap-3.5 shadow-xs card-lift">
            <div className="w-10 h-10 rounded bg-[#0F3D2E]/10 flex items-center justify-center text-[#85641F] dark:text-[#C5A059] shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0F3D2E]">Jalur SNBP &amp; Mandiri PTN</h3>
              <p className="text-xs text-[#55606D] mt-1">
                Santri peminatan sains lolos ke kampus negeri ternama seperti UGM, UI, dan UIN melalui jalur prestasi.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex items-start gap-3.5 shadow-xs card-lift">
            <div className="w-10 h-10 rounded bg-[#0F3D2E]/10 flex items-center justify-center text-[#0F3D2E] shrink-0">
              <BookOpen className="w-5 h-5 text-[#0F3D2E]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0F3D2E]">Tahfidz 30 Juz Bersanad</h3>
              <p className="text-xs text-[#55606D] mt-1">
                Sertifikasi hafalan mutqin bersanad memudahkan santri mendaftar jalur beasiswa tahfidz di berbagai universitas.
              </p>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Dynamic Content: Alumni Table or Demography Section */}
        {activeTab !== "demography" ? (
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="bg-white rounded-xl border border-[#E5E2DC] p-4 sm:p-6 shadow-xs space-y-4">
              {displayedAlumni.length === 0 ? (
                <div className="p-8 text-center text-xs sm:text-sm text-[#55606D]">
                  Belum ada data alumni pada kategori ini.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#FAF9F6] border-b border-[#E5E2DC] text-[#0F3D2E] uppercase font-bold text-[10px] sm:text-[11px]">
                        <th className="py-3 px-3 sm:px-4 w-10 text-center">No</th>
                        <th className="py-3 px-3 sm:px-4">Nama Alumni</th>
                        <th className="py-3 px-3 sm:px-4">Angkatan</th>
                        <th className="py-3 px-3 sm:px-4">Perguruan Tinggi &amp; Jurusan</th>
                        <th className="py-3 px-3 sm:px-4">Hafalan</th>
                        <th className="py-3 px-3 sm:px-4 text-right">Kategori</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E2DC]">
                      {displayedAlumni.map((alum, idx) => (
                        <tr key={alum.id} className="hover:bg-[#FAF9F6]/80 transition-colors">
                          <td className="py-3 px-3 sm:px-4 text-center font-mono text-[#55606D]">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-3 sm:px-4">
                            <span className="font-bold text-[#0F3D2E] block leading-snug">
                              {alum.name}
                            </span>
                            {alum.originCity && (
                              <span className="text-[11px] text-[#55606D] block mt-0.5">
                                {alum.originCity}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 sm:px-4 font-mono text-[#55606D] whitespace-nowrap">
                            {alum.graduationYear}
                          </td>
                          <td className="py-3 px-3 sm:px-4">
                            <span className="font-semibold text-[#0F3D2E] block leading-snug">
                              {alum.destination}
                            </span>
                            {alum.faculty && (
                              <span className="text-[11px] text-[#55606D] block mt-0.5">
                                {alum.faculty}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 sm:px-4 font-mono text-[#0F3D2E] whitespace-nowrap">
                            {alum.memorization}
                          </td>
                          <td className="py-3 px-3 sm:px-4 text-right whitespace-nowrap">
                            <span className="font-semibold text-[#85641F] dark:text-[#C5A059] text-xs">
                              {alum.category}
                            </span>
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-[#FAF9F6] font-bold text-[#0F3D2E] border-t-2 border-[#0F3D2E]">
                        <td colSpan={4} className="py-3 px-3 sm:px-4">
                          Total Alumni Terdata
                        </td>
                        <td colSpan={2} className="py-3 px-3 sm:px-4 text-right font-mono text-sm sm:text-base">
                          {displayedAlumni.length} Alumni
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </ScrollReveal>
        ) : (
          /* Demografi Santri Breakdown */
          <ScrollReveal animation="fade-up">
          <div className="bg-white rounded-lg border border-[#E5E2DC] p-6 sm:p-8 space-y-8 shadow-xs">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-xl font-bold font-editorial text-[#0F3D2E]">
                Sebaran Geografis Asal Santri di Pulau Sumatera
              </h3>
              <p className="text-xs sm:text-sm text-[#55606D] leading-relaxed">
                MA Ihya&apos; As-Sunnah Singkut dipercaya oleh para orang tua dari berbagai provinsi di Sumatera sebagai pusat pendidikan Islam dan sains yang beradab dan berprestasi.
              </p>
            </div>

            <div className="space-y-5">
              {demographyData.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs sm:text-sm font-semibold">
                    <span className="text-[#0F3D2E]">{item.province}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#55606D] font-normal">{item.count}</span>
                      <span className="text-[#0F3D2E] font-bold font-mono">{item.percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#FAF9F6] h-3 rounded-full overflow-hidden border border-[#E5E2DC]">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#55606D] space-y-0.5 text-center sm:text-left">
                <span className="font-bold text-[#0F3D2E] block">Keterbukaan untuk Santri Seluruh Indonesia</span>
                Kami menerima calon santri putra dan putri dari seluruh kabupaten, kota, dan provinsi di Indonesia.
              </div>
              <a
                href="#ppdb"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#0F3D2E] hover:bg-[#1E5642] text-white text-xs font-bold shrink-0 min-h-[44px]"
              >
                <span>Daftar Seleksi PPDB Sekarang</span>
              </a>
            </div>
          </div>
          </ScrollReveal>
        )}

      </div>
    </section>
  );
}
