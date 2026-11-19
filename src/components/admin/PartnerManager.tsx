"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Handshake,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  ExternalLink,
  ShieldCheck,
  Building,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { PartnerItem, AdminUser } from "@/lib/db";
import ImageUploader from "@/components/admin/ImageUploader";

interface PartnerManagerProps {
  currentUser: AdminUser;
  partners: PartnerItem[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

const CATEGORY_OPTIONS = [
  "Timur Tengah",
  "PTN Unggulan",
  "Lembaga & Kedinasan",
  "Pesantren Mitra",
  "Perguruan Tinggi Swasta",
  "Lainnya",
];

const EMBLEM_PRESETS = [
  { type: "madinah", label: "Univ. Islam Madinah (Hijau Emas)" },
  { type: "azhar", label: "Al-Azhar Kairo (Biru Emas)" },
  { type: "ui", label: "Universitas Indonesia (Kuning Hitam)" },
  { type: "itb", label: "ITB Bandung (Biru Putih)" },
  { type: "ugm", label: "UGM Yogyakarta (Biru Emas)" },
  { type: "lipia", label: "LIPIA Jakarta (Teal Emas)" },
  { type: "kemenag", label: "Kemenag RI (Hijau Bintang)" },
  { type: "uin", label: "UIN / PTKIN (Toska Emas)" },
  { type: "undip", label: "UNDIP Semarang (Sky Blue)" },
  { type: "unpad", label: "UNPAD (Merah Emas)" },
  { type: "pesantren", label: "Jejaring Pesantren (Kubah Hijau)" },
  { type: "custom", label: "Preset Lambang Umum" },
];

export default function PartnerManager({
  currentUser,
  partners = [],
  onReload,
  onNotify,
}: PartnerManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [editingItem, setEditingItem] = useState<Partial<PartnerItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState("");
  const [formFullName, setFormFullName] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formCategory, setFormCategory] = useState("PTN Unggulan");
  const [formBadge, setFormBadge] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formLogoUrl, setFormLogoUrl] = useState("");
  const [formEmblemText, setFormEmblemText] = useState("");
  const [formEmblemType, setFormEmblemType] = useState<PartnerItem["emblemType"]>("custom");

  const safePartners = useMemo(() => {
    return Array.isArray(partners) ? partners : [];
  }, [partners]);

  const categories = useMemo(() => {
    const set = new Set(safePartners.map((p) => p.category).filter(Boolean));
    return ["Semua", ...Array.from(set)];
  }, [safePartners]);

  const filteredPartners = useMemo(() => {
    return safePartners.filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchCat = selectedCategory === "Semua" || p.category === selectedCategory;
      const matchQuery =
        q === "" ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.fullName || "").toLowerCase().includes(q) ||
        (p.location || "").toLowerCase().includes(q) ||
        (p.badge || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [safePartners, searchQuery, selectedCategory]);

  const openEditor = (item?: PartnerItem) => {
    if (item) {
      setEditingItem(item);
      setFormName(item.name || "");
      setFormFullName(item.fullName || "");
      setFormLocation(item.location || "");
      setFormCategory(item.category || "PTN Unggulan");
      setFormBadge(item.badge || "");
      setFormDescription(item.description || "");
      setFormLogoUrl(item.logoUrl || "");
      setFormEmblemText(item.emblemText || "");
      setFormEmblemType(item.emblemType || "custom");
    } else {
      setEditingItem({ id: "" });
      setFormName("");
      setFormFullName("");
      setFormLocation("");
      setFormCategory("PTN Unggulan");
      setFormBadge("Jalur Masuk / Beasiswa");
      setFormDescription("");
      setFormLogoUrl("");
      setFormEmblemText("");
      setFormEmblemType("custom");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert("Nama universitas atau lembaga mitra wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        action: "save_item",
        section: "partners",
        userEmail: currentUser?.email || "admin@maihya.sch.id",
        userRole: currentUser?.role || "super_admin",
        item: {
          id: editingItem?.id || `partner-${Date.now()}`,
          name: formName.trim(),
          fullName: formFullName.trim() || formName.trim(),
          location: formLocation.trim() || "Indonesia",
          category: formCategory.trim() || "PTN Unggulan",
          badge: formBadge.trim() || "Kerjasama Akademik",
          description: formDescription.trim(),
          logoUrl: formLogoUrl.trim() || undefined,
          emblemText: formEmblemText.trim() || formName.trim().slice(0, 5).toUpperCase(),
          emblemType: formEmblemType || "custom",
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(editingItem?.id ? "Data mitra kerjasama berhasil diperbarui." : "Mitra kerjasama baru berhasil ditambahkan.");
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan data mitra.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat menyimpan data mitra.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus mitra kerjasama "${name}"?`)) {
      return;
    }

    setDeletingId(id);
    try {
      const payload = {
        action: "delete_item",
        section: "partners",
        id: id,
        itemId: id,
        userEmail: currentUser?.email || "admin@maihya.sch.id",
        userRole: currentUser?.role || "super_admin",
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Mitra "${name}" berhasil dihapus.`);
        onReload();
      } else {
        alert(json.message || "Gagal menghapus data mitra.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat menghapus data mitra.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="p-6 rounded-xl bg-white border border-[#E5E2DC] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-[#153E75]">
              <Handshake className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold font-sans text-[#153E75]">
              Kelola Mitra Kerjasama Perguruan Tinggi &amp; Lembaga
            </h2>
          </div>
          <p className="text-xs text-[#55606D] max-w-2xl leading-relaxed">
            Kelola universitas dalam/luar negeri, pesantren mitra, dan instansi pembina yang tampil pada carousel berjalan (running banner) di halaman utama website.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openEditor()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-bold transition-all shadow-xs shrink-0 min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Mitra Baru</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama kampus, lokasi, atau jalur beasiswa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E5E2DC] text-xs focus:outline-none focus:ring-2 focus:ring-[#153E75] bg-white min-h-[40px]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors min-h-[36px] ${
                selectedCategory === cat
                  ? "bg-[#153E75] text-white"
                  : "bg-slate-100 text-[#55606D] hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Partner Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPartners.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-xl bg-white border border-[#E5E2DC] hover:border-blue-300 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Logo or Emblem Display */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50/80 border border-blue-200 flex items-center justify-center relative overflow-hidden shrink-0 shadow-xs">
                    {item.logoUrl ? (
                      <Image
                        src={item.logoUrl}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-contain p-1"
                      />
                    ) : (
                      <span className="text-xs font-bold text-[#153E75]">
                        {item.emblemText || "MITRA"}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block truncate">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold font-sans text-[#153E75] leading-tight truncate">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#55606D] truncate">{item.location}</p>
                  </div>
                </div>

                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#153E75] border border-blue-200 shrink-0">
                  {item.badge}
                </span>
              </div>

              {item.fullName && item.fullName !== item.name && (
                <p className="text-[11px] font-medium text-slate-700 italic line-clamp-1">
                  {item.fullName}
                </p>
              )}

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {item.description || "Tidak ada keterangan tambahan."}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => openEditor(item)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#153E75] text-xs font-semibold transition-colors min-h-[36px]"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Sunting</span>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(item.id, item.name)}
                disabled={deletingId === item.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors min-h-[36px]"
              >
                {deletingId === item.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
                <span>Hapus</span>
              </button>
            </div>
          </div>
        ))}

        {filteredPartners.length === 0 && (
          <div className="col-span-full py-12 text-center bg-white rounded-xl border border-dashed border-[#E5E2DC] space-y-3">
            <Handshake className="w-10 h-10 text-slate-400 mx-auto" />
            <h4 className="text-sm font-bold text-slate-700">Tidak Ada Mitra yang Ditemukan</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Tidak ada data mitra kerjasama yang sesuai dengan kata kunci atau filter kategori Anda.
            </p>
            <button
              type="button"
              onClick={() => openEditor()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#153E75] text-white text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Mitra Sekarang</span>
            </button>
          </div>
        )}
      </div>

      {/* Modal Editor Form */}
      {editingItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
          onClick={closeEditor}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-5 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#153E75] flex items-center justify-center font-bold">
                  <Handshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#153E75]">
                    {editingItem.id ? "Sunting Mitra Kerjasama" : "Tambah Mitra Kerjasama Baru"}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Lengkapi profil perguruan tinggi atau institusi mitra madrasah
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nama Populer Kampus / Mitra *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Contoh: Univ. Islam Madinah"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Kategori Kerjasama *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none bg-white"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nama Resmi Lengkap Institusi
                </label>
                <input
                  type="text"
                  value={formFullName}
                  onChange={(e) => setFormFullName(e.target.value)}
                  placeholder="Contoh: Islamic University of Madinah"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Lokasi / Negara *
                  </label>
                  <input
                    type="text"
                    required
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="Contoh: Madinah Al-Munawwarah, Arab Saudi"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Label Jalur / Fasilitas (Badge) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="Contoh: Beasiswa Penuh S1"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Keterangan &amp; Rincian Kerjasama
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Jelaskan rincian jalur beasiswa, kurikulum muadalah, atau bimbingan tembus perguruan tinggi ini..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none"
                />
              </div>

              {/* Logo Settings */}
              <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 space-y-4">
                <span className="text-xs font-bold text-[#153E75] block">
                  Pengaturan Logo / Lambang Mitra
                </span>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Opsi 1: Unggah Logo Gambar Resmi (Disarankan)
                  </label>
                  <ImageUploader
                    value={formLogoUrl}
                    onChange={(url) => setFormLogoUrl(url)}
                    label="Unggah File Logo Mitra"
                    recommendedAspect="1:1 Persegi"
                    recommendedResolution="500 x 500 piksel"
                    aspectClass="aspect-square max-w-[180px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-blue-100">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Opsi 2: Preset Lambang Vektor
                    </label>
                    <select
                      value={formEmblemType}
                      onChange={(e) => setFormEmblemType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none bg-white"
                    >
                      {EMBLEM_PRESETS.map((p) => (
                        <option key={p.type} value={p.type}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Teks Singkatan Logo
                    </label>
                    <input
                      type="text"
                      value={formEmblemText}
                      onChange={(e) => setFormEmblemText(e.target.value)}
                      placeholder="Contoh: UIM / UI / AZHAR"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#153E75] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold min-h-[40px]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-bold transition-all min-h-[40px]"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Mitra"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
