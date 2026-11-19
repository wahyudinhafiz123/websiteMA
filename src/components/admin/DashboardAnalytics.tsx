"use client";

import React from "react";
import {
  Users,
  Award,
  BookOpen,
  MapPin,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  GraduationCap,
  Sparkles,
  ChevronRight,
  School,
  Building,
} from "lucide-react";
import { StudentStats, PPDBApplication, FeedbackMessage } from "@/lib/db";

interface DashboardAnalyticsProps {
  stats: StudentStats | null;
  ppdbList: PPDBApplication[];
  feedbackList: FeedbackMessage[];
  onNavigateTab: (tab: any) => void;
}

export default function DashboardAnalytics({
  stats,
  ppdbList,
  feedbackList,
  onNavigateTab,
}: DashboardAnalyticsProps) {
  // If stats is missing, provide safe fallback
  const safeStats = stats || {
    totalStudents: 486,
    maleStudents: 274,
    femaleStudents: 212,
    totalClasses: 17,
    classDistribution: [],
    tahfidzAchievements: [],
    programDistribution: [],
    regionalDistribution: [],
  };

  const totalSantri = safeStats.totalStudents || 486;
  const maleSantri = safeStats.maleStudents || 274;
  const femaleSantri = safeStats.femaleStudents || 212;

  const malePercent = Math.round((maleSantri / totalSantri) * 100);
  const femalePercent = 100 - malePercent;

  // SVG Donut Calculations
  const radius = 54;
  const circumference = 2 * Math.PI * radius; // ~339.29

  // Helper for generating SVG Donut segments
  const getDonutSegments = (segments: { value: number; color: string }[]) => {
    const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
    let accumulatedOffset = 0;

    return segments.map((seg) => {
      const fraction = seg.value / total;
      const dashLength = fraction * circumference;
      const strokeDasharray = `${dashLength} ${circumference - dashLength}`;
      const strokeDashoffset = -accumulatedOffset;
      accumulatedOffset += dashLength;

      return {
        ...seg,
        percentage: Math.round(fraction * 100),
        strokeDasharray,
        strokeDashoffset,
      };
    });
  };

  // 1. Gender Segments
  const genderSegments = getDonutSegments([
    { value: maleSantri, color: "#153E75" }, // Navy
    { value: femaleSantri, color: "#D4AF37" }, // Gold
  ]);

  // 2. Program Segments
  const programData = safeStats.programDistribution && safeStats.programDistribution.length > 0
    ? safeStats.programDistribution
    : [
        { program: "Takhassus Tahfidz Al-Qur'an 30 Juz", count: 194, percentage: 40 },
        { program: "Reguler IPA Sains & Riset KSM", count: 170, percentage: 35 },
        { program: "Reguler IPS Keagamaan & Turats", count: 122, percentage: 25 },
      ];

  const programColors = ["#153E75", "#0284C7", "#D4AF37"];
  const programSegments = getDonutSegments(
    programData.map((p, idx) => ({
      value: p.count,
      color: programColors[idx % programColors.length],
    }))
  );

  // 3. PPDB Status Segments
  const ppdbStatusCounts = {
    verified: ppdbList.filter((p) => p.status === "verified").length,
    accepted: ppdbList.filter((p) => p.status === "accepted").length,
    pending: ppdbList.filter((p) => p.status === "pending").length,
    revision_needed: ppdbList.filter((p) => p.status === "revision_needed").length,
  };

  const ppdbSegments = getDonutSegments([
    { value: ppdbStatusCounts.accepted, color: "#10B981" }, // Emerald
    { value: ppdbStatusCounts.verified, color: "#0284C7" }, // Sky
    { value: ppdbStatusCounts.pending, color: "#F59E0B" }, // Amber
    { value: ppdbStatusCounts.revision_needed, color: "#EF4444" }, // Rose
  ]);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#153E75]" />
            <h3 className="text-base sm:text-lg font-bold font-sans text-[#153E75]">
              Analitik Visual &amp; Statistik Terpadu
            </h3>
          </div>
          <p className="text-xs text-[#475569] mt-0.5">
            Visualisasi data real-time santri mukim, capaian tahfidz bersanad, serta seleksi berkas PPDB.
          </p>
        </div>
        <span className="text-[11px] font-semibold text-[#D4AF37] bg-[#153E75]/5 px-3 py-1 rounded-full border border-[#D4AF37]/30 self-start sm:self-auto">
          Tahun Ajaran 2026/2027
        </span>
      </div>

      {/* Grid 3 Donut Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* CHART 1: Komposisi Gender Santri */}
        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col justify-between card-lift">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#153E75]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#153E75]">
                Komposisi Gender Santri
              </h4>
            </div>
            <span className="text-[11px] font-bold text-[#475569]">
              {totalSantri} Santri
            </span>
          </div>

          {/* SVG Donut */}
          <div className="my-5 relative flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90">
              {/* Background Track */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#F1F5F9"
                strokeWidth="20"
                fill="transparent"
              />
              {/* Data Segments */}
              {genderSegments.map((seg, idx) => (
                <circle
                  key={idx}
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke={seg.color}
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  strokeLinecap="butt"
                  className="transition-all duration-700 ease-out"
                />
              ))}
            </svg>

            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#153E75]">
                {totalSantri}
              </span>
              <span className="text-[10px] font-semibold text-[#475569] uppercase tracking-wider">
                Santri Mukim
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#153E75] shrink-0" />
                <span className="font-semibold text-[#0F172A]">Santri Putra (Banin)</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="font-bold text-[#153E75]">{maleSantri}</span>
                <span className="text-[10px] text-[#475569] bg-[#F1F5F9] px-1.5 py-0.5 rounded">
                  {malePercent}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#D4AF37] shrink-0" />
                <span className="font-semibold text-[#0F172A]">Santri Putri (Banat)</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="font-bold text-[#D4AF37]">{femaleSantri}</span>
                <span className="text-[10px] text-[#475569] bg-[#F1F5F9] px-1.5 py-0.5 rounded">
                  {femalePercent}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CHART 2: Sebaran Peminatan Akademik */}
        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col justify-between card-lift">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#153E75]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#153E75]">
                Peminatan Akademik
              </h4>
            </div>
            <span className="text-[11px] font-bold text-[#0284C7]">
              3 Program
            </span>
          </div>

          {/* SVG Donut */}
          <div className="my-5 relative flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#F1F5F9"
                strokeWidth="20"
                fill="transparent"
              />
              {programSegments.map((seg, idx) => (
                <circle
                  key={idx}
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke={seg.color}
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  strokeLinecap="butt"
                  className="transition-all duration-700 ease-out"
                />
              ))}
            </svg>

            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#153E75]">
                100%
              </span>
              <span className="text-[10px] font-semibold text-[#475569] uppercase tracking-wider">
                Terakreditasi
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
            {programData.map((item, idx) => {
              const segColor = programColors[idx % programColors.length];
              return (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: segColor }}
                    />
                    <span className="font-semibold text-[#0F172A] truncate">
                      {item.program.split(" ")[0]} {item.program.split(" ")[1]}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono shrink-0">
                    <span className="font-bold text-[#153E75]">{item.count}</span>
                    <span className="text-[10px] text-[#475569] bg-[#F1F5F9] px-1.5 py-0.5 rounded">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CHART 3: Status Berkas PPDB Online */}
        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col justify-between card-lift">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#153E75]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#153E75]">
                Status Seleksi PPDB
              </h4>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("ppdb")}
              className="text-[11px] font-semibold text-[#153E75] hover:text-[#D4AF37] flex items-center gap-0.5"
            >
              <span>Detail</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {/* SVG Donut */}
          <div className="my-5 relative flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#F1F5F9"
                strokeWidth="20"
                fill="transparent"
              />
              {ppdbSegments.map((seg, idx) => (
                <circle
                  key={idx}
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke={seg.color}
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  strokeLinecap="butt"
                  className="transition-all duration-700 ease-out"
                />
              ))}
            </svg>

            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#153E75]">
                {ppdbList.length}
              </span>
              <span className="text-[10px] font-semibold text-[#475569] uppercase tracking-wider">
                Pendaftar
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F1F5F9] text-xs">
            <div className="flex items-center justify-between p-1.5 rounded bg-emerald-50/70 border border-emerald-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <span className="text-[11px] font-semibold text-emerald-950">Diterima</span>
              </div>
              <span className="font-mono font-bold text-emerald-900">{ppdbStatusCounts.accepted}</span>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-sky-50/70 border border-sky-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
                <span className="text-[11px] font-semibold text-sky-950">Verifikasi</span>
              </div>
              <span className="font-mono font-bold text-sky-900">{ppdbStatusCounts.verified}</span>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-amber-50/70 border border-amber-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
                <span className="text-[11px] font-semibold text-amber-950">Pending</span>
              </div>
              <span className="font-mono font-bold text-amber-900">{ppdbStatusCounts.pending}</span>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-rose-50/70 border border-rose-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
                <span className="text-[11px] font-semibold text-rose-950">Revisi</span>
              </div>
              <span className="font-mono font-bold text-rose-900">{ppdbStatusCounts.revision_needed}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Row 2: Capaian Tahfidz & Sebaran Daerah (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Capaian Tahfidz Al-Qur'an (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-xl border border-[#E2E8F0] shadow-xs space-y-4 card-lift">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#153E75]">
                Capaian Tahfidz Al-Qur&apos;an Santri (Mutqin)
              </h4>
            </div>
            <span className="text-[11px] font-semibold text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded-full">
              Halaqah 30 Juz
            </span>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Distribusi perolehan juz hafalan santri yang telah melalui proses tasmi&apos; dan mutaba&apos;ah harian asatidz pengampu tahfidz.
          </p>

          {/* Progress Bars */}
          <div className="space-y-3.5 pt-1">
            {safeStats.tahfidzAchievements && safeStats.tahfidzAchievements.map((item, idx) => {
              const barColors = [
                "bg-gradient-to-r from-[#D4AF37] to-[#B38E46]",
                "bg-gradient-to-r from-[#153E75] to-[#1E569C]",
                "bg-gradient-to-r from-[#0284C7] to-[#38BDF8]",
                "bg-gradient-to-r from-[#64748B] to-[#94A3B8]",
              ];
              const barColor = barColors[idx % barColors.length];

              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0F172A]">{item.range}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="font-bold text-[#153E75]">{item.count} Santri</span>
                      <span className="text-[10px] text-[#475569] bg-[#F1F5F9] px-1.5 py-0.2 rounded font-semibold">
                        {item.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
                      style={{ width: `${Math.min(100, item.percentage * 2)}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[#64748B] italic">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sebaran Wilayah Asal Santri (5 Cols) */}
        <div className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-xl border border-[#E2E8F0] shadow-xs space-y-4 card-lift flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#153E75]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#153E75]">
                  Demografi Asal Daerah Santri
                </h4>
              </div>
              <span className="text-[11px] font-bold text-[#475569]">
                5 Wilayah
              </span>
            </div>

            <p className="text-xs text-[#475569] mt-3 leading-relaxed">
              Santri MA Ihya&apos; As-Sunnah Singkut berasal dari berbagai kabupaten dan provinsi di Pulau Sumatera dan sekitarnya.
            </p>

            <div className="space-y-3 pt-3">
              {safeStats.regionalDistribution && safeStats.regionalDistribution.map((reg, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0F172A] truncate pr-2">
                      {reg.region.split("(")[0]}
                    </span>
                    <div className="flex items-center gap-1.5 font-mono shrink-0">
                      <span className="font-bold text-[#153E75]">{reg.count}</span>
                      <span className="text-[10px] text-[#475569] bg-[#F1F5F9] px-1.5 py-0.2 rounded font-semibold">
                        {reg.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#153E75] rounded-full transition-all duration-1000"
                      style={{ width: `${reg.percentage * 2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="mt-4 p-3 rounded-lg bg-[#FAF9F6] border border-[#E2E8F0] text-xs text-[#475569] flex items-center gap-3">
            <School className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <span className="leading-relaxed">
              MA Ihya&apos; As-Sunnah beroperasi di atas lahan kampus seluas 2.4 hektar dengan kapasitas asrama 480 santri.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
