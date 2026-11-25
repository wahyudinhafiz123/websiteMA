"use client";

import React from "react";
import {
  Users,
  Award,
  BookOpen,
  MapPin,
  GraduationCap,
  ChevronRight,
  School,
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
  onNavigateTab,
}: DashboardAnalyticsProps) {
  const safeStats: StudentStats = stats || {
    totalStudents: 0,
    maleStudents: 0,
    femaleStudents: 0,
    totalClasses: 0,
    classDistribution: [],
    tahfidzAchievements: [],
    programDistribution: [],
    regionalDistribution: [],
  };

  const maleSantri = safeStats.maleStudents || 0;
  const femaleSantri = safeStats.femaleStudents || 0;
  const genderSum = maleSantri + femaleSantri;
  const totalSantri = safeStats.totalStudents || genderSum;

  const malePercent = genderSum > 0 ? Math.round((maleSantri / genderSum) * 100) : 0;
  const femalePercent = genderSum > 0 ? 100 - malePercent : 0;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  const getDonutSegments = (segments: { value: number; color: string }[]) => {
    const total = segments.reduce((sum, s) => sum + s.value, 0);
    if (total === 0) return [];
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

  const genderSegments = getDonutSegments([
    { value: maleSantri, color: "#0F3D2E" },
    { value: femaleSantri, color: "#B38E46" },
  ]);

  const programData = safeStats.programDistribution || [];
  const programTotal = programData.reduce((sum, p) => sum + (p.count || 0), 0);
  const programColors = ["#0F3D2E", "#1E5642", "#B38E46"];
  const programSegments = getDonutSegments(
    programData.map((p, idx) => ({
      value: p.count,
      color: programColors[idx % programColors.length],
    }))
  );

  const ppdbStatusCounts = {
    verified: ppdbList.filter((p) => p.status === "verified").length,
    accepted: ppdbList.filter((p) => p.status === "accepted").length,
    pending: ppdbList.filter((p) => p.status === "pending").length,
    revision_needed: ppdbList.filter((p) => p.status === "revision_needed").length,
  };

  const ppdbSegments = getDonutSegments([
    { value: ppdbStatusCounts.accepted, color: "#0F3D2E" },
    { value: ppdbStatusCounts.verified, color: "#1E5642" },
    { value: ppdbStatusCounts.pending, color: "#B45309" },
    { value: ppdbStatusCounts.revision_needed, color: "#BE123C" },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E2DC] pb-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold font-sans text-[#0F3D2E]">
            Analitik &amp; Ringkasan Data Santri
          </h3>
          <p className="text-xs text-[#55606D] mt-0.5">
            Distribusi santri mukim, capaian tahfidz, serta status seleksi berkas PPDB dari database.
          </p>
        </div>
        <span className="text-[11px] font-semibold text-[#85641F] dark:text-[#C5A059] bg-[#FAF9F6] px-3 py-1 rounded-full border border-[#C5A059]/50 self-start sm:self-auto">
          Tahun Ajaran 2026/2027
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0F3D2E]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                Komposisi Gender Santri
              </h4>
            </div>
            <span className="text-[11px] font-bold text-[#55606D]">
              {totalSantri} Santri
            </span>
          </div>

          <div className="my-5 relative flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90" aria-hidden="true">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#F3F1EC"
                strokeWidth="20"
                fill="transparent"
              />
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
                />
              ))}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#0F3D2E]">
                {totalSantri}
              </span>
              <span className="text-[10px] font-semibold text-[#55606D] uppercase tracking-wider">
                Santri Aktif
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#E5E2DC]">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#0F3D2E] shrink-0" />
                <span className="font-semibold text-[#1E242B]">Santri Putra (Banin)</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="font-bold text-[#0F3D2E]">{maleSantri}</span>
                <span className="text-[10px] text-[#55606D] bg-[#F3F1EC] px-1.5 py-0.5 rounded">
                  {malePercent}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#B38E46] shrink-0" />
                <span className="font-semibold text-[#1E242B]">Santri Putri (Banat)</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="font-bold text-[#85641F] dark:text-[#C5A059]">{femaleSantri}</span>
                <span className="text-[10px] text-[#55606D] bg-[#F3F1EC] px-1.5 py-0.5 rounded">
                  {femalePercent}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0F3D2E]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                Peminatan Akademik
              </h4>
            </div>
            <span className="text-[11px] font-bold text-[#85641F] dark:text-[#C5A059]">
              {programData.length} Program
            </span>
          </div>

          <div className="my-5 relative flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90" aria-hidden="true">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#F3F1EC"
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
                />
              ))}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#0F3D2E]">
                {programTotal}
              </span>
              <span className="text-[10px] font-semibold text-[#55606D] uppercase tracking-wider">
                Total Peminat
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#E5E2DC]">
            {programData.length === 0 ? (
              <p className="text-xs text-[#55606D]">Data sebaran peminatan belum diisi.</p>
            ) : (
              programData.map((item, idx) => {
                const segColor = programColors[idx % programColors.length];
                return (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0 pr-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: segColor }}
                      />
                      <span className="font-semibold text-[#1E242B] truncate">
                        {item.program}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono shrink-0">
                      <span className="font-bold text-[#0F3D2E]">{item.count}</span>
                      <span className="text-[10px] text-[#55606D] bg-[#F3F1EC] px-1.5 py-0.5 rounded">
                        {item.percentage}%
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#0F3D2E]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                Status Seleksi PPDB
              </h4>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("ppdb")}
              className="text-[11px] font-semibold text-[#0F3D2E] hover:text-[#85641F] flex items-center gap-0.5 cursor-pointer"
            >
              <span>Detail</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="my-5 relative flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90" aria-hidden="true">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#F3F1EC"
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
                />
              ))}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#0F3D2E]">
                {ppdbList.length}
              </span>
              <span className="text-[10px] font-semibold text-[#55606D] uppercase tracking-wider">
                Pendaftar
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5E2DC] text-xs">
            <div className="flex items-center justify-between p-1.5 rounded bg-emerald-50/70 border border-emerald-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0F3D2E]" />
                <span className="text-[11px] font-semibold text-emerald-950">Diterima</span>
              </div>
              <span className="font-mono font-bold text-emerald-900">{ppdbStatusCounts.accepted}</span>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-[#FAF9F6] border border-[#E5E2DC]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1E5642]" />
                <span className="text-[11px] font-semibold text-[#1E242B]">Verifikasi</span>
              </div>
              <span className="font-mono font-bold text-[#0F3D2E]">{ppdbStatusCounts.verified}</span>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-amber-50/70 border border-amber-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-700" />
                <span className="text-[11px] font-semibold text-amber-950">Pending</span>
              </div>
              <span className="font-mono font-bold text-amber-900">{ppdbStatusCounts.pending}</span>
            </div>

            <div className="flex items-center justify-between p-1.5 rounded bg-rose-50/70 border border-rose-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-700" />
                <span className="text-[11px] font-semibold text-rose-950">Revisi</span>
              </div>
              <span className="font-mono font-bold text-rose-900">{ppdbStatusCounts.revision_needed}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#85641F] dark:text-[#C5A059]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                Capaian Tahfidz Al-Qur&apos;an Santri (Mutqin)
              </h4>
            </div>
            <span className="text-[11px] font-semibold text-[#85641F] dark:text-[#C5A059] bg-[#FAF9F6] border border-[#C5A059]/40 px-2.5 py-0.5 rounded-full">
              Halaqah 30 Juz
            </span>
          </div>

          <p className="text-xs text-[#55606D] leading-relaxed">
            Distribusi perolehan juz hafalan santri yang telah melalui proses tasmi&apos; dan mutaba&apos;ah harian asatidz pengampu tahfidz.
          </p>

          <div className="space-y-3.5 pt-1">
            {safeStats.tahfidzAchievements && safeStats.tahfidzAchievements.length > 0 ? (
              safeStats.tahfidzAchievements.map((item, idx) => {
                const barColors = [
                  "bg-[#85641F]",
                  "bg-[#0F3D2E]",
                  "bg-[#1E5642]",
                  "bg-[#55606D]",
                ];
                const barColor = barColors[idx % barColors.length];

                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#1E242B]">{item.range}</span>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="font-bold text-[#0F3D2E]">{item.count} Santri</span>
                        <span className="text-[10px] text-[#55606D] bg-[#F3F1EC] px-1.5 py-0.5 rounded font-semibold">
                          {item.percentage}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2.5 bg-[#F3F1EC] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor}`}
                        style={{ width: `${Math.min(100, Math.max(0, item.percentage))}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#55606D]">{item.description}</p>
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-[#55606D]">Data capaian tahfidz belum diisi.</p>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0F3D2E]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                  Demografi Asal Daerah Santri
                </h4>
              </div>
              <span className="text-[11px] font-bold text-[#55606D]">
                {safeStats.regionalDistribution?.length || 0} Wilayah
              </span>
            </div>

            <p className="text-xs text-[#55606D] mt-3 leading-relaxed">
              Sebaran daerah asal santri MA Ihya&apos; As-Sunnah Singkut berdasarkan data wilayah asal.
            </p>

            <div className="space-y-3 pt-3">
              {safeStats.regionalDistribution && safeStats.regionalDistribution.length > 0 ? (
                safeStats.regionalDistribution.map((reg, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#1E242B] truncate pr-2">
                        {reg.region.split("(")[0]}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono shrink-0">
                        <span className="font-bold text-[#0F3D2E]">{reg.count}</span>
                        <span className="text-[10px] text-[#55606D] bg-[#F3F1EC] px-1.5 py-0.5 rounded font-semibold">
                          {reg.percentage}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-[#F3F1EC] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0F3D2E] rounded-full"
                        style={{ width: `${Math.min(100, Math.max(0, reg.percentage))}%` }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#55606D]">Data wilayah asal belum diisi.</p>
              )}
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-xs text-[#55606D] flex items-center gap-3">
            <School className="w-5 h-5 text-[#85641F] dark:text-[#C5A059] shrink-0" />
            <span className="leading-relaxed">
              Total santri tercatat saat ini <strong className="text-[#1E242B]">{totalSantri} santri</strong> pada{" "}
              <strong className="text-[#1E242B]">{safeStats.totalClasses} rombel</strong> aktif di kampus MA Ihya&apos; As-Sunnah.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
