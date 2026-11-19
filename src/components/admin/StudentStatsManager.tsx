"use client";

import React, { useState } from "react";
import {
  GraduationCap,
  Save,
  CheckCircle2,
  Loader2,
  Users,
  Award,
  BookOpen,
} from "lucide-react";
import { StudentStats, AdminUser } from "@/lib/db";

interface StudentStatsManagerProps {
  currentUser: AdminUser;
  stats: StudentStats;
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function StudentStatsManager({
  currentUser,
  stats,
  onReload,
  onNotify,
}: StudentStatsManagerProps) {
  const [totalStudents, setTotalStudents] = useState(stats.totalStudents || 486);
  const [maleStudents, setMaleStudents] = useState(stats.maleStudents || 274);
  const [femaleStudents, setFemaleStudents] = useState(stats.femaleStudents || 212);
  const [totalClasses, setTotalClasses] = useState(stats.totalClasses || 17);

  // Tahfidz counts
  const [tahfidzList, setTahfidzList] = useState(stats.tahfidzAchievements || []);
  const [classList, setClassList] = useState(stats.classDistribution || []);

  const [saving, setSaving] = useState(false);

  const handleTahfidzCountChange = (idx: number, newCount: number) => {
    setTahfidzList((prev) => {
      const copy = [...prev];
      const count = Math.max(0, newCount);
      const total = totalStudents || 1;
      const pct = Math.round((count / total) * 100);
      copy[idx] = { ...copy[idx], count, percentage: pct };
      return copy;
    });
  };

  const handleClassMaleChange = (idx: number, val: number) => {
    setClassList((prev) => {
      const copy = [...prev];
      const male = Math.max(0, val);
      const female = copy[idx].female;
      copy[idx] = { ...copy[idx], male, total: male + female };
      return copy;
    });
  };

  const handleClassFemaleChange = (idx: number, val: number) => {
    setClassList((prev) => {
      const copy = [...prev];
      const female = Math.max(0, val);
      const male = copy[idx].male;
      copy[idx] = { ...copy[idx], female, total: male + female };
      return copy;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const updatedStats: StudentStats = {
        ...stats,
        totalStudents: Number(totalStudents),
        maleStudents: Number(maleStudents),
        femaleStudents: Number(femaleStudents),
        totalClasses: Number(totalClasses),
        tahfidzAchievements: tahfidzList,
        classDistribution: classList,
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_section",
          section: "studentStats",
          data: updatedStats,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify("Statistik data santri berhasil diperbarui dan diterapkan ke landing page.");
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan statistik.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#153E75]">
            Kelola Data Santri &amp; Statistik Kependudukan
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Ubah agregat jumlah santri, rombongan belajar, dan sebaran capaian tahfidz yang tampil pada sub-menu Data Siswa.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#153E75] text-white text-xs font-bold hover:bg-[#0D274C] transition-all min-h-[44px] shrink-0"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
          ) : (
            <Save className="w-4 h-4 text-[#D4AF37]" />
          )}
          <span>Simpan Seluruh Statistik</span>
        </button>
      </div>

      {/* Ringkasan Angka Utama */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-[#E5E2DC] space-y-1">
          <label className="text-xs font-bold text-[#55606D] uppercase block">
            Total Seluruh Santri
          </label>
          <input
            type="number"
            min="0"
            value={totalStudents}
            onChange={(e) => setTotalStudents(Number(e.target.value))}
            className="w-full px-3 py-2 text-xl font-bold font-sans text-[#153E75] rounded bg-[#FAF9F6] border border-[#E5E2DC] min-h-[44px]"
          />
          <span className="text-[10px] text-[#55606D]">Santri mukim putra &amp; putri</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E2DC] space-y-1">
          <label className="text-xs font-bold text-[#55606D] uppercase block">
            Santri Putra (Ikhwan)
          </label>
          <input
            type="number"
            min="0"
            value={maleStudents}
            onChange={(e) => setMaleStudents(Number(e.target.value))}
            className="w-full px-3 py-2 text-xl font-bold font-sans text-[#153E75] rounded bg-[#FAF9F6] border border-[#E5E2DC] min-h-[44px]"
          />
          <span className="text-[10px] text-[#55606D]">Asrama mukim putra</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E2DC] space-y-1">
          <label className="text-xs font-bold text-[#55606D] uppercase block">
            Santri Putri (Akhwat)
          </label>
          <input
            type="number"
            min="0"
            value={femaleStudents}
            onChange={(e) => setFemaleStudents(Number(e.target.value))}
            className="w-full px-3 py-2 text-xl font-bold font-sans text-[#153E75] rounded bg-[#FAF9F6] border border-[#E5E2DC] min-h-[44px]"
          />
          <span className="text-[10px] text-[#55606D]">Asrama mukim putri terpisah</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-[#E5E2DC] space-y-1">
          <label className="text-xs font-bold text-[#55606D] uppercase block">
            Jumlah Rombel / Kelas
          </label>
          <input
            type="number"
            min="1"
            value={totalClasses}
            onChange={(e) => setTotalClasses(Number(e.target.value))}
            className="w-full px-3 py-2 text-xl font-bold font-sans text-[#153E75] rounded bg-[#FAF9F6] border border-[#E5E2DC] min-h-[44px]"
          />
          <span className="text-[10px] text-[#55606D]">Total ruang kelas aktif</span>
        </div>
      </div>

      {/* Capaian Tahfidz Santri */}
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#E5E2DC]">
          <Award className="w-5 h-5 text-[#D4AF37]" />
          <h3 className="text-base font-bold font-sans text-[#153E75]">
            Sebaran Capaian Hafalan Tahfidz Al-Qur&apos;an
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tahfidzList.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#153E75]">{item.range}</span>
                <span className="text-[11px] font-bold text-[#D4AF37]">
                  {item.percentage}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-[10px] font-semibold text-[#55606D] block mb-1">
                    Jumlah Santri:
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={item.count}
                    onChange={(e) => handleTahfidzCountChange(idx, Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded bg-white border border-[#E5E2DC] font-bold text-[#153E75] min-h-[44px]"
                  />
                </div>
              </div>
              <p className="text-[10px] text-[#55606D]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Distribusi Kelas X, XI, XII */}
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#E5E2DC]">
          <BookOpen className="w-5 h-5 text-[#D4AF37]" />
          <h3 className="text-base font-bold font-sans text-[#153E75]">
            Distribusi Santri Per Jenjang Tingkat Kelas
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {classList.map((cls, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-3"
            >
              <span className="text-xs font-bold text-[#153E75] block">{cls.level}</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[10px] text-[#55606D] block mb-0.5">Putra</label>
                  <input
                    type="number"
                    min="0"
                    value={cls.male}
                    onChange={(e) => handleClassMaleChange(idx, Number(e.target.value))}
                    className="w-full px-2 py-1.5 rounded bg-white border border-[#E5E2DC] min-h-[44px]"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#55606D] block mb-0.5">Putri</label>
                  <input
                    type="number"
                    min="0"
                    value={cls.female}
                    onChange={(e) => handleClassFemaleChange(idx, Number(e.target.value))}
                    className="w-full px-2 py-1.5 rounded bg-white border border-[#E5E2DC] min-h-[44px]"
                  />
                </div>
              </div>
              <div className="text-[11px] font-bold text-[#153E75] pt-2 border-t border-[#E5E2DC] flex justify-between">
                <span>Total Jenjang:</span>
                <span>{cls.total} Santri</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
