"use client";

import React, { useState } from "react";
import {
  Clock,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  MapPin,
} from "lucide-react";
import { DailyScheduleItem, AdminUser } from "@/lib/db";

interface ScheduleManagerProps {
  currentUser: AdminUser;
  schedules: DailyScheduleItem[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function ScheduleManager({
  currentUser,
  schedules,
  onReload,
  onNotify,
}: ScheduleManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<Partial<DailyScheduleItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [formTime, setFormTime] = useState("");
  const [formActivity, setFormActivity] = useState("");
  const [formCategory, setFormCategory] = useState<DailyScheduleItem["category"]>("Ibadah & Tahfidz");
  const [formLocation, setFormLocation] = useState("");
  const [formDescription, setFormDescription] = useState("");

  const openEditor = (item?: DailyScheduleItem) => {
    if (item) {
      setEditingItem(item);
      setFormTime(item.timeRange);
      setFormActivity(item.activity);
      setFormCategory(item.category);
      setFormLocation(item.location);
      setFormDescription(item.description);
    } else {
      setEditingItem({ id: "" });
      setFormTime("04:00 - 05:30");
      setFormActivity("Qiyamul Lail & Sholat Shubuh");
      setFormCategory("Ibadah & Tahfidz");
      setFormLocation("Masjid Jami'");
      setFormDescription("Tahajjud mandiri, adzan shubuh, sholat berjamaah, dan wirid pagi.");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formActivity.trim() || !formTime.trim()) {
      alert("Rentang waktu dan nama aktivitas wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        action: "save_item",
        section: "dailySchedules",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingItem?.id || `sch-${Date.now()}`,
          timeRange: formTime.trim(),
          activity: formActivity.trim(),
          category: formCategory,
          location: formLocation.trim(),
          description: formDescription.trim(),
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Jadwal '${formActivity}' berhasil disimpan.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan jadwal.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus jadwal '${name}'?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "dailySchedules",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Jadwal '${name}' berhasil dihapus.`);
        onReload();
      } else {
        alert(json.message || "Gagal menghapus data.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredSchedules = schedules.filter(
    (sc) =>
      sc.activity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sc.timeRange.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sc.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
            Kelola Jadwal Rutinitas 24 Jam Santri
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {schedules.length} mata kegiatan harian terdaftar pada sub-menu Kegiatan 24 Jam.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari aktivitas..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] transition-all min-h-[44px] shrink-0"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>Tambah Jadwal</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredSchedules.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#C5A059] transition-all"
          >
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC]">
                  {item.category}
                </span>
                <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {item.timeRange} WIB
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#0F3D2E]">
                {item.activity}
              </h3>
              <p className="text-xs text-[#55606D] leading-relaxed">
                {item.description}
              </p>
              <div className="flex items-center gap-1 text-[11px] text-[#55606D]">
                <MapPin className="w-3 h-3 text-[#C5A059]" />
                <span>Lokasi: {item.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openEditor(item)}
                className="px-3 py-1.5 text-xs font-semibold rounded bg-[#FAF9F6] text-[#0F3D2E] hover:bg-[#F3F1EC] border border-[#E5E2DC] min-h-[44px]"
              >
                Edit
              </button>
              <button
                type="button"
                disabled={deletingId === item.id}
                onClick={() => handleDelete(item.id, item.activity)}
                className="px-3 py-1.5 text-xs font-semibold rounded bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 min-h-[44px]"
              >
                {deletingId === item.id ? <Loader2 className="w-3 h-3 animate-spin" /> : "Hapus"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-[#E5E2DC] max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingItem.id ? "Edit Jadwal Rutinitas" : "Tambah Rutinitas Baru"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                className="text-[#55606D] hover:text-[#1E242B] p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Rentang Waktu *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    placeholder="04:00 - 05:30"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori Aktivitas *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  >
                    <option value="Ibadah & Tahfidz">Ibadah &amp; Tahfidz</option>
                    <option value="Akademik & Sains">Akademik &amp; Sains</option>
                    <option value="Bahasa & Turats">Bahasa &amp; Turats</option>
                    <option value="Istirahat & Mandiri">Istirahat &amp; Mandiri</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Nama Aktivitas / Kegiatan *
                </label>
                <input
                  type="text"
                  required
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="Halaqah Tahfidz Al-Qur'an Subuh"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Lokasi Kegiatan
                </label>
                <input
                  type="text"
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  placeholder="Masjid Jami' / Ruang Kelas / Asrama"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Deskripsi Singkat Aktivitas
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Penjelasan ringkas kegiatan..."
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                />
              </div>

              <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="px-4 py-2.5 rounded bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#FAF9F6] text-xs font-semibold min-h-[44px]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0F3D2E] text-white hover:bg-[#0A291E] text-xs font-bold min-h-[44px]"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />}
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Jadwal"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
