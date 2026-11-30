"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Award,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  GraduationCap,
} from "lucide-react";
import { AlumniRecord, AdminUser } from "@/lib/db";
import ImageUploader from "./ImageUploader";

interface AlumniManagerProps {
  currentUser: AdminUser;
  alumniList: AlumniRecord[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function AlumniManager({
  currentUser,
  alumniList,
  onReload,
  onNotify,
}: AlumniManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<Partial<AlumniRecord> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState<"Timur Tengah" | "Perguruan Tinggi Negeri">("Timur Tengah");
  const [formDestination, setFormDestination] = useState("");
  const [formFaculty, setFormFaculty] = useState("");
  const [formMemorization, setFormMemorization] = useState("");
  const [formYear, setFormYear] = useState("2026");
  const [formCity, setFormCity] = useState("Sarolangun, Jambi");
  const [formPhotoUrl, setFormPhotoUrl] = useState("");

  const openEditor = (item?: AlumniRecord) => {
    if (item) {
      setEditingItem(item);
      setFormName(item.name || "");
      setFormCategory(item.category || "Timur Tengah");
      setFormDestination(item.destination || "");
      setFormFaculty(item.faculty || "");
      setFormMemorization(item.memorization || "");
      setFormYear(item.graduationYear || "2026");
      setFormCity(item.originCity || "Sarolangun, Jambi");
      setFormPhotoUrl(item.photoUrl || "/images/prestasi-madinah.jpg");
    } else {
      setEditingItem({ id: "" });
      setFormName("");
      setFormCategory("Timur Tengah");
      setFormDestination("Universitas Islam Madinah, KSA");
      setFormFaculty("Fakultas Syari'ah (Beasiswa Penuh)");
      setFormMemorization("30 Juz Bersanad");
      setFormYear("2026");
      setFormCity("Sarolangun, Jambi");
      setFormPhotoUrl("/images/prestasi-madinah.jpg");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert("Nama alumni wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        action: "save_item",
        section: "alumniRecords",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingItem?.id || `alumni-${Date.now()}`,
          name: formName.trim(),
          category: formCategory,
          destination: formDestination.trim(),
          faculty: formFaculty.trim(),
          memorization: formMemorization.trim(),
          graduationYear: formYear.trim(),
          originCity: formCity.trim(),
          photoUrl: formPhotoUrl.trim() || "/images/prestasi-madinah.jpg",
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Data alumni '${formName}' berhasil disimpan.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan alumni.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    setConfirmDeleteId(null);
    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "alumniRecords",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Data alumni '${name}' berhasil dihapus.`);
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

  const filteredAlumni = alumniList.filter(
    (al) =>
      al.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      al.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      al.faculty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
            Kelola Prestasi Santri &amp; Jejak Alumni
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {alumniList.length} rekam kelulusan beasiswa dan perguruan tinggi yang tampil di sub-menu Prestasi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau kampus..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] transition-all min-h-[44px] shrink-0"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>Tambah Alumni</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAlumni.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-lg border border-[#E5E2DC] flex items-start gap-4 hover:border-[#C5A059] transition-all"
          >
            <div className="relative w-16 h-20 rounded bg-[#0A291E] shrink-0 overflow-hidden border border-[#E5E2DC]">
              <Image
                src={item.photoUrl}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] inline-block">
                {item.category} • {item.graduationYear}
              </span>
              <h3 className="text-sm font-bold text-[#0F3D2E] truncate">
                {item.name}
              </h3>
              <p className="text-xs text-[#1E242B] font-semibold truncate">
                {item.destination}
              </p>
              <p className="text-[11px] text-[#55606D] truncate">
                {item.faculty}
              </p>
              <p className="text-[10px] text-[#85641F] dark:text-[#C5A059] font-bold truncate">
                Hafalan: {item.memorization}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={() => openEditor(item)}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#FAF9F6] text-[#0F3D2E] hover:bg-[#F3F1EC] border border-[#E5E2DC] min-h-[36px]"
                >
                  Edit
                </button>
                {confirmDeleteId === item.id ? (
                  <>
                    <button
                      type="button"
                      disabled={deletingId === item.id}
                      onClick={() => handleDelete(item.id, item.name)}
                      className="px-2.5 py-1 text-[11px] font-bold rounded bg-rose-600 text-white hover:bg-rose-700 min-h-[36px]"
                    >
                      {deletingId === item.id ? <Loader2 className="w-3 h-3 animate-spin" /> : "Yakin Hapus?"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-1 text-[11px] font-semibold rounded bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#FAF9F6] min-h-[36px]"
                    >
                      Batal
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={deletingId === item.id}
                    onClick={() => setConfirmDeleteId(item.id)}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 min-h-[36px]"
                  >
                    {deletingId === item.id ? <Loader2 className="w-3 h-3 animate-spin" /> : "Hapus"}
                  </button>
                )}
              </div>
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
                <Award className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingItem.id ? "Edit Data Alumni" : "Tambah Prestasi Alumni Baru"}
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
                  Nama Santri / Alumni *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: Muhammad Farhan Al-Fatih"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori Kelulusan *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  >
                    <option value="Timur Tengah">Timur Tengah</option>
                    <option value="Perguruan Tinggi Negeri">Perguruan Tinggi Negeri</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Tahun Kelulusan *
                  </label>
                  <input
                    type="text"
                    required
                    value={formYear}
                    onChange={(e) => setFormYear(e.target.value)}
                    placeholder="2026"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Universitas / Lembaga Tujuan *
                </label>
                <input
                  type="text"
                  required
                  value={formDestination}
                  onChange={(e) => setFormDestination(e.target.value)}
                  placeholder="Universitas Islam Madinah, KSA / Universitas Indonesia"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Fakultas / Program Studi *
                </label>
                <input
                  type="text"
                  required
                  value={formFaculty}
                  onChange={(e) => setFormFaculty(e.target.value)}
                  placeholder="Fakultas Syari'ah (Beasiswa Penuh) / Kedokteran"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Capaian Hafalan Tahfidz
                  </label>
                  <input
                    type="text"
                    value={formMemorization}
                    onChange={(e) => setFormMemorization(e.target.value)}
                    placeholder="30 Juz Bersanad"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kota Asal Santri
                  </label>
                  <input
                    type="text"
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    placeholder="Sarolangun, Jambi"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>
              </div>

              <ImageUploader
                value={formPhotoUrl}
                onChange={setFormPhotoUrl}
                label="Pasfoto Alumni / Santri Berprestasi"
                recommendedAspect="3:4 Portrait (Pasfoto)"
                recommendedResolution="600 x 800 piksel (Minimal 400 x 500 px)"
                maxSizeMb={5}
                aspectClass="aspect-[3/4] max-w-[200px] mx-auto"
                description="Foto resmi atau pasfoto santri untuk etalase prestasi dan sebaran alumni."
              />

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
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Alumni"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
