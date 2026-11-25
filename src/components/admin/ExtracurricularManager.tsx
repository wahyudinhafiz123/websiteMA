"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  Trophy,
} from "lucide-react";
import { ExtracurricularItem, AdminUser } from "@/lib/db";
import ImageUploader from "./ImageUploader";

interface ExtracurricularManagerProps {
  currentUser: AdminUser;
  items: ExtracurricularItem[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function ExtracurricularManager({
  currentUser,
  items,
  onReload,
  onNotify,
}: ExtracurricularManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<Partial<ExtracurricularItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState<ExtracurricularItem["category"]>("Olahraga Sunnah");
  const [formSchedule, setFormSchedule] = useState("");
  const [formCoach, setFormCoach] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formAchievements, setFormAchievements] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");

  const openEditor = (item?: ExtracurricularItem) => {
    if (item) {
      setEditingItem(item);
      setFormName(item.name || "");
      setFormCategory(item.category || "Olahraga Sunnah");
      setFormSchedule(item.schedule || "");
      setFormCoach(item.coach || "");
      setFormDescription(item.description || "");
      setFormAchievements(Array.isArray(item.achievements) ? item.achievements.join("\n") : "");
      setFormImageUrl(item.imageUrl || "");
    } else {
      setEditingItem({ id: "" });
      setFormName("");
      setFormCategory("Olahraga Sunnah");
      setFormSchedule("Setiap Sabtu & Ahad Sore");
      setFormCoach("Pelatih Bersertifikasi");
      setFormDescription("Melatih ketangkasan fisik, fokus, dan adab olahraga sunnah.");
      setFormAchievements("Juara 1 Tingkat Kabupaten\nPartisipasi Kejurda Provinsi");
      setFormImageUrl("/images/kajian-adab.jpg");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert("Nama ekstrakurikuler wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const achArray = formAchievements
        .split("\n")
        .map((a) => a.trim())
        .filter((a) => a.length > 0);

      const payload = {
        action: "save_item",
        section: "extracurriculars",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingItem?.id || `ekskul-${Date.now()}`,
          name: formName.trim(),
          category: formCategory,
          schedule: formSchedule.trim(),
          coach: formCoach.trim(),
          description: formDescription.trim(),
          achievements: achArray,
          imageUrl: formImageUrl.trim(),
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Ekstrakurikuler '${formName}' berhasil disimpan.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan data.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus ekstrakurikuler '${name}'?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "extracurriculars",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Ekstrakurikuler '${name}' berhasil dihapus.`);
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

  const filteredItems = items.filter(
    (it) =>
      it.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      it.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      it.coach.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
            Kelola Kegiatan Ekstrakurikuler Santri
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {items.length} cabang ekstrakurikuler yang tampil pada sub-menu Ekstrakurikuler.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ekstrakurikuler..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] transition-all min-h-[44px] shrink-0"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>Tambah Ekstrakurikuler</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-[#E5E2DC] overflow-hidden flex flex-col justify-between hover:border-[#C5A059] transition-all shadow-xs"
          >
            <div>
              <div className="relative aspect-[16/10] w-full bg-[#0A291E]">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#0F3D2E] text-[10px] font-bold text-white uppercase border border-white/20">
                  {item.category}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {item.name}
                </h3>
                <p className="text-xs text-[#55606D] line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-2 border-t border-[#E5E2DC] text-[11px] text-[#1E242B] space-y-1">
                  <p><strong>Jadwal:</strong> {item.schedule}</p>
                  <p><strong>Pembina:</strong> {item.coach}</p>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 border-t border-[#E5E2DC] mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => openEditor(item)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#FAF9F6] hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] text-xs font-semibold min-h-[44px]"
              >
                <Edit className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Edit Data</span>
              </button>

              <button
                type="button"
                disabled={deletingId === item.id}
                onClick={() => handleDelete(item.id, item.name)}
                className="px-3 py-2 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold min-h-[44px]"
                title="Hapus Ekstrakurikuler"
              >
                {deletingId === item.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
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
          <div className="bg-white rounded-lg border border-[#E5E2DC] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingItem.id ? "Edit Ekstrakurikuler" : "Tambah Ekstrakurikuler Baru"}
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
              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Nama Ekstrakurikuler *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: Panahan Tradisional Sunnah (Archery Club)"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  >
                    <option value="Olahraga Sunnah">Olahraga Sunnah</option>
                    <option value="Akademik & Riset">Akademik &amp; Riset</option>
                    <option value="Bahasa & Dakwah">Bahasa &amp; Dakwah</option>
                    <option value="Seni & Keterampilan">Seni &amp; Keterampilan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Jadwal Latihan
                  </label>
                  <input
                    type="text"
                    value={formSchedule}
                    onChange={(e) => setFormSchedule(e.target.value)}
                    placeholder="Setiap Sabtu & Ahad Sore"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Pelatih / Pembina Ekstrakurikuler
                </label>
                <input
                  type="text"
                  value={formCoach}
                  onChange={(e) => setFormCoach(e.target.value)}
                  placeholder="Ust. Burhanuddin, S.Pd.I."
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <ImageUploader
                value={formImageUrl}
                onChange={setFormImageUrl}
                label="Foto Dokumentasi Ekstrakurikuler"
                recommendedAspect="16:10 Landscape"
                recommendedResolution="1200 x 750 piksel (Minimal 800 x 500 px)"
                maxSizeMb={2}
                aspectClass="aspect-[16/10]"
                description="Foto dokumentasi latihan, kompetisi, atau perlengkapan santri dalam kegiatan ekskul."
              />

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Deskripsi Kegiatan *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Penjelasan kegiatan ekskul..."
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Prestasi / Capaian (Satu baris per prestasi)
                </label>
                <textarea
                  rows={3}
                  value={formAchievements}
                  onChange={(e) => setFormAchievements(e.target.value)}
                  placeholder="Juara 1 Panahan Tingkat Kabupaten&#10;Juara Umum KSM Fisika"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] font-mono"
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
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Ekstrakurikuler"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
