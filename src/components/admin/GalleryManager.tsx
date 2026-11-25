"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ImageIcon,
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Loader2,
  Calendar,
} from "lucide-react";
import { GalleryItem, AdminUser } from "@/lib/db";
import ImageUploader from "./ImageUploader";

interface GalleryManagerProps {
  currentUser: AdminUser;
  items: GalleryItem[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function GalleryManager({
  currentUser,
  items,
  onReload,
  onNotify,
}: GalleryManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<Partial<GalleryItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState<GalleryItem["category"]>("Halaqah & Ibadah");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formCaption, setFormCaption] = useState("");
  const [formDate, setFormDate] = useState("November 2026");

  const openEditor = (item?: GalleryItem) => {
    if (item) {
      setEditingItem(item);
      setFormTitle(item.title);
      setFormCategory(item.category);
      setFormImageUrl(item.imageUrl);
      setFormCaption(item.caption);
      setFormDate(item.date || "November 2026");
    } else {
      setEditingItem({ id: "" });
      setFormTitle("");
      setFormCategory("Halaqah & Ibadah");
      setFormImageUrl("/images/hero-santri.jpg");
      setFormCaption("Dokumentasi kegiatan santri di lingkungan kampus.");
      setFormDate("November 2026");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formImageUrl.trim()) {
      alert("Judul dan URL foto wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        action: "save_item",
        section: "gallery",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingItem?.id || `gal-${Date.now()}`,
          title: formTitle.trim(),
          category: formCategory,
          imageUrl: formImageUrl.trim(),
          caption: formCaption.trim(),
          date: formDate.trim(),
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Foto galeri '${formTitle}' berhasil disimpan.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan foto galeri.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Hapus foto galeri '${title}'?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "gallery",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Foto galeri '${title}' berhasil dihapus.`);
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
      it.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      it.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      it.caption.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
            Kelola Galeri Dokumentasi Santri
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {items.length} foto dokumentasi terpublikasi pada menu Galeri di landing page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari foto..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] transition-all min-h-[44px] shrink-0"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>Tambah Foto Galeri</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-[#E5E2DC] overflow-hidden flex flex-col justify-between hover:border-[#C5A059] transition-all shadow-xs"
          >
            <div>
              <div className="relative aspect-[16/10] w-full bg-[#0A291E]">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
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
                  {item.title}
                </h3>
                <p className="text-xs text-[#55606D] line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
                <div className="pt-2 border-t border-[#E5E2DC] flex items-center gap-1 text-[11px] text-[#55606D]">
                  <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{item.date}</span>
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
                <span>Edit Foto</span>
              </button>

              <button
                type="button"
                disabled={deletingId === item.id}
                onClick={() => handleDelete(item.id, item.title)}
                className="px-3 py-2 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold min-h-[44px]"
                title="Hapus Foto"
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
                <ImageIcon className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingItem.id ? "Edit Foto Galeri" : "Tambah Foto Dokumentasi Baru"}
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
                  Judul Foto Dokumentasi *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Halaqah Tahfidz Subuh di Masjid Jami'"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori Galeri *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  >
                    <option value="Halaqah & Ibadah">Halaqah &amp; Ibadah</option>
                    <option value="Akademik & Sains">Akademik &amp; Sains</option>
                    <option value="Ekstrakurikuler">Ekstrakurikuler</option>
                    <option value="Fasilitas Kampus">Fasilitas Kampus</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Waktu / Tanggal Dokumentasi
                  </label>
                  <input
                    type="text"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    placeholder="November 2026"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>
              </div>

              <ImageUploader
                value={formImageUrl}
                onChange={setFormImageUrl}
                label="Foto Dokumentasi Kegiatan Santri"
                recommendedAspect="16:10 atau 4:3 Landscape"
                recommendedResolution="1200 x 800 piksel (Minimal 800 x 600 px)"
                maxSizeMb={3}
                aspectClass="aspect-[16/10]"
                description="Foto dokumentasi kegiatan, pembelajaran, ibadah, atau perlombaan santri di madrasah."
              />

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Keterangan Foto (Caption) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formCaption}
                  onChange={(e) => setFormCaption(e.target.value)}
                  placeholder="Penjelasan suasana dan kegiatan yang terekam..."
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
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Foto"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
