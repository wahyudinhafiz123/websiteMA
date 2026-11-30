"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  X,
  Loader2,
  ArrowUp,
  ArrowDown,
  Check,
} from "lucide-react";
import type { EducationPillar, AdminUser } from "@/lib/db";
import ImageUploader from "./ImageUploader";

interface PillarManagerProps {
  currentUser: AdminUser;
  pillars: EducationPillar[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

const ICON_OPTIONS: { value: NonNullable<EducationPillar["iconName"]>; label: string }[] = [
  { value: "book", label: "Al-Qur'an / Kitab" },
  { value: "languages", label: "Bahasa Arab & Inggris" },
  { value: "scroll", label: "Adab & Kajian Turats" },
  { value: "atom", label: "Sains & Olimpiade" },
  { value: "award", label: "Prestasi & Beasiswa" },
  { value: "graduation", label: "Akademik & Lulusan" },
];

export default function PillarManager({
  currentUser,
  pillars,
  onReload,
  onNotify,
}: PillarManagerProps) {
  const [editingItem, setEditingItem] = useState<Partial<EducationPillar> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [formNum, setFormNum] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formSubtitle, setFormSubtitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPointsText, setFormPointsText] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formIconName, setFormIconName] =
    useState<NonNullable<EducationPillar["iconName"]>>("book");

  const openEditor = (item?: EducationPillar) => {
    if (item) {
      setEditingItem(item);
      setFormNum(item.num || "");
      setFormTitle(item.title || "");
      setFormSubtitle(item.subtitle || "");
      setFormDescription(item.description || "");
      setFormPointsText((item.points || []).join("\n"));
      setFormImageUrl(item.imageUrl || "/images/hero-santri-halaqah.jpg");
      setFormIconName(item.iconName || "book");
    } else {
      const nextNum = String(pillars.length + 1).padStart(2, "0");
      setEditingItem({ id: "" });
      setFormNum(nextNum);
      setFormTitle("");
      setFormSubtitle("");
      setFormDescription("");
      setFormPointsText("");
      setFormImageUrl("/images/hero-santri-halaqah.jpg");
      setFormIconName("book");
    }
  };

  const closeEditor = () => {
    if (saving) return;
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) {
      alert("Judul dan deskripsi pilar wajib diisi.");
      return;
    }

    const points = formPointsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      const payload = {
        action: "save_item",
        section: "educationPillars",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingItem?.id || `pilar-${Date.now()}`,
          num: formNum.trim() || String(pillars.length + 1).padStart(2, "0"),
          title: formTitle.trim(),
          subtitle: formSubtitle.trim(),
          description: formDescription.trim(),
          points,
          imageUrl: formImageUrl.trim() || "/images/hero-santri-halaqah.jpg",
          iconName: formIconName,
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Pilar "${formTitle}" berhasil disimpan dan tampil di halaman Profil.`);
        setEditingItem(null);
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan pilar pendidikan.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan saat menyimpan pilar.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    setConfirmDeleteId(null);
    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "educationPillars",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });
      const json = await res.json();
      if (json.success) {
        onNotify(`Pilar "${title}" berhasil dihapus.`);
        onReload();
      } else {
        alert(json.message || "Gagal menghapus pilar.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan saat menghapus pilar.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= pillars.length) return;
    const reordered = [...pillars];
    const tmp = reordered[index];
    reordered[index] = reordered[target];
    reordered[target] = tmp;

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_section",
          section: "educationPillars",
          items: reordered,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });
      const json = await res.json();
      if (json.success) {
        onNotify("Urutan pilar pendidikan berhasil diperbarui.");
        onReload();
      }
    } catch {
      alert("Gagal mengubah urutan pilar.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
            Kelola Pilar Pendidikan Madrasah
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {pillars.length} pilar kurikulum &amp; pembinaan yang tampil pada menu Profil &amp; Akademik.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openEditor()}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] transition-all min-h-[44px] shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C5A059]" />
          <span>Tambah Pilar Baru</span>
        </button>
      </div>

      {pillars.length === 0 ? (
        <div className="bg-white p-10 rounded-lg border border-[#E5E2DC] text-center space-y-3">
          <BookOpen className="w-10 h-10 text-[#C5A059] mx-auto opacity-75" />
          <h3 className="text-sm font-bold text-[#0F3D2E]">Belum Ada Pilar Pendidikan</h3>
          <p className="text-xs text-[#55606D]">
            Tambahkan pilar kurikulum atau program unggulan madrasah untuk ditampilkan di website.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="bg-white rounded-lg border border-[#E5E2DC] p-4 space-y-3 hover:border-[#C5A059] transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="relative w-28 aspect-[16/10] rounded overflow-hidden bg-[#F3F1EC] border border-[#E5E2DC] shrink-0">
                  <Image
                    src={pillar.imageUrl || "/images/hero-santri-halaqah.jpg"}
                    alt={pillar.title}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#0F3D2E] text-[#C5A059] text-[10px] font-bold">
                      Pilar {pillar.num}
                    </span>
                    <span className="text-[11px] text-[#55606D]">
                      {(pillar.points || []).length} keunggulan
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0F3D2E] leading-snug">
                    {pillar.title}
                  </h3>
                  {pillar.subtitle && (
                    <p className="text-[11px] font-medium text-[#85641F] dark:text-[#C5A059]">
                      {pillar.subtitle}
                    </p>
                  )}
                  <p className="text-xs text-[#55606D] line-clamp-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>

              {pillar.points && pillar.points.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-[#E5E2DC]">
                  {pillar.points.slice(0, 4).map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-1.5 text-[11px] text-[#1E242B]">
                      <Check className="w-3 h-3 text-[#C5A059] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{pt}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5E2DC]">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    disabled={idx === 0}
                    title="Geser ke atas"
                    className="p-1.5 rounded border border-[#E5E2DC] bg-[#FAF9F6] text-[#55606D] hover:text-[#0F3D2E] disabled:opacity-35"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    disabled={idx === pillars.length - 1}
                    title="Geser ke bawah"
                    className="p-1.5 rounded border border-[#E5E2DC] bg-[#FAF9F6] text-[#55606D] hover:text-[#0F3D2E] disabled:opacity-35"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditor(pillar)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#0F3D2E] hover:bg-[#F3F1EC] text-xs font-semibold min-h-[36px]"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  {confirmDeleteId === pillar.id ? (
                    <>
                      <button
                        type="button"
                        disabled={deletingId === pillar.id}
                        onClick={() => handleDelete(pillar.id, pillar.title)}
                        className="px-3 py-1.5 rounded bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold min-h-[36px]"
                      >
                        {deletingId === pillar.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          "Yakin Hapus?"
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1.5 rounded bg-white border border-[#E5E2DC] text-[#55606D] text-xs font-semibold min-h-[36px]"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(pillar.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-semibold min-h-[36px]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
        >
          <div className="bg-white rounded-xl border border-[#E5E2DC] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-6 space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingItem.id ? "Edit Pilar Pendidikan" : "Tambah Pilar Pendidikan Baru"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                className="p-2 text-[#55606D] hover:text-[#1E242B] rounded-lg hover:bg-[#FAF9F6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Nomor Pilar *
                  </label>
                  <input
                    type="text"
                    required
                    value={formNum}
                    onChange={(e) => setFormNum(e.target.value)}
                    placeholder="01"
                    className="w-full px-3 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none min-h-[42px]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Judul Pilar *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Contoh: Tahfidz Al-Qur'an 30 Juz dan Qira'at"
                    className="w-full px-3 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none font-semibold min-h-[42px]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Ikon Pilar
                  </label>
                  <select
                    value={formIconName}
                    onChange={(e) =>
                      setFormIconName(e.target.value as NonNullable<EducationPillar["iconName"]>)
                    }
                    className="w-full px-3 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none min-h-[42px]"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Subjudul / Fokus Program
                </label>
                <input
                  type="text"
                  value={formSubtitle}
                  onChange={(e) => setFormSubtitle(e.target.value)}
                  placeholder="Contoh: Sanad Riwayat Mutqin & Tasmi' Akbar"
                  className="w-full px-3 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none min-h-[42px]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Deskripsi Program *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Jelaskan pendekatan pembinaan, metode, dan capaian program..."
                  className="w-full px-3 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Poin Keunggulan Program (1 poin per baris)
                </label>
                <textarea
                  rows={4}
                  value={formPointsText}
                  onChange={(e) => setFormPointsText(e.target.value)}
                  placeholder={"Metode Talaqqi bersanad\nTarget lulusan 30 juz\nUjian Tasmi' terbuka"}
                  className="w-full px-3 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none leading-relaxed"
                />
              </div>

              <ImageUploader
                value={formImageUrl}
                onChange={setFormImageUrl}
                label="Foto Ilustrasi Pilar"
                recommendedAspect="16:9 Landscape"
                recommendedResolution="1200 x 675 piksel"
                maxSizeMb={5}
                aspectClass="aspect-[16/9] max-w-sm"
                description="Gunakan foto dokumentasi santri atau kegiatan yang sesuai dengan pilar pendidikan ini."
              />

              <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="px-4 py-2.5 rounded bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#FAF9F6] font-semibold min-h-[44px]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0F3D2E] text-white hover:bg-[#0A291E] font-bold min-h-[44px]"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />}
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Pilar"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
