"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  GraduationCap,
} from "lucide-react";
import { Staff, AdminUser } from "@/lib/db";
import ImageUploader from "./ImageUploader";

interface StaffManagerProps {
  currentUser: AdminUser;
  staffList: Staff[];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function StaffManager({
  currentUser,
  staffList,
  onReload,
  onNotify,
}: StaffManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<Partial<Staff> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [formName, setFormName] = useState("");
  const [formNip, setFormNip] = useState("");
  const [formPosition, setFormPosition] = useState("");
  const [formDept, setFormDept] = useState<"Pimpinan" | "Dewan Asatidz" | "Staf Kependidikan">("Dewan Asatidz");
  const [formSubject, setFormSubject] = useState("");
  const [formEducation, setFormEducation] = useState("");
  const [formPhotoUrl, setFormPhotoUrl] = useState("");

  const openEditor = (item?: Staff) => {
    if (item) {
      setEditingItem(item);
      setFormName(item.fullName || "");
      setFormNip(item.nipNuptk || "-");
      setFormPosition(item.position || "");
      setFormDept(item.department || "Dewan Asatidz");
      setFormSubject(item.subjectTaught || "");
      setFormEducation(item.education || "");
      setFormPhotoUrl(item.photoUrl || "/images/kepala-madrasah.jpg");
    } else {
      setEditingItem({ id: "" });
      setFormName("");
      setFormNip("-");
      setFormPosition("Guru Pengampu");
      setFormDept("Dewan Asatidz");
      setFormSubject("Pendidikan Agama Islam");
      setFormEducation("S1 Pendidikan Agama Islam");
      setFormPhotoUrl("/images/hero-santri-halaqah.jpg");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert("Nama lengkap guru wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        action: "save_item",
        section: "staff",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingItem?.id || `staff-${Date.now()}`,
          fullName: formName.trim(),
          nipNuptk: formNip.trim(),
          position: formPosition.trim(),
          department: formDept,
          subjectTaught: formSubject.trim(),
          education: formEducation.trim(),
          photoUrl: formPhotoUrl.trim() || "/images/kepala-madrasah.jpg",
          sortOrder: editingItem?.sortOrder || staffList.length + 1,
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Data guru '${formName}' berhasil disimpan.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan data guru.");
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
          section: "staff",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Data pendidik '${name}' berhasil dihapus.`);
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

  const filteredStaff = staffList.filter(
    (st) =>
      st.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.subjectTaught.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
            Kelola Guru &amp; Tenaga Kependidikan (GTK)
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {staffList.length} asatidz dan staf terdaftar. Ditampilkan pada sub-menu Data Guru.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau mapel..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] transition-all min-h-[44px] shrink-0"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>Tambah Guru / Staf</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map((staff) => (
          <div
            key={staff.id}
            className="bg-white p-4 rounded-lg border border-[#E5E2DC] flex items-start gap-4 hover:border-[#C5A059] transition-all"
          >
            <div className="relative w-16 h-20 rounded bg-[#0A291E] shrink-0 overflow-hidden border border-[#E5E2DC]">
              <Image
                src={staff.photoUrl}
                alt={staff.fullName}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] inline-block">
                {staff.department}
              </span>
              <h3 className="text-sm font-bold text-[#0F3D2E] truncate">
                {staff.fullName}
              </h3>
              <p className="text-xs text-[#1E242B] font-medium truncate">
                {staff.position}
              </p>
              <p className="text-[11px] text-[#55606D] truncate">
                Mapel: {staff.subjectTaught}
              </p>
              <p className="text-[10px] text-[#55606D] truncate">
                {staff.education}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={() => openEditor(staff)}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#FAF9F6] text-[#0F3D2E] hover:bg-[#F3F1EC] border border-[#E5E2DC] min-h-[36px]"
                >
                  Edit
                </button>
                {confirmDeleteId === staff.id ? (
                  <>
                    <button
                      type="button"
                      disabled={deletingId === staff.id}
                      onClick={() => handleDelete(staff.id, staff.fullName)}
                      className="px-2.5 py-1 text-[11px] font-bold rounded bg-rose-600 text-white hover:bg-rose-700 min-h-[36px]"
                    >
                      {deletingId === staff.id ? <Loader2 className="w-3 h-3 animate-spin" /> : "Yakin Hapus?"}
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
                    disabled={deletingId === staff.id}
                    onClick={() => setConfirmDeleteId(staff.id)}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 min-h-[36px]"
                  >
                    {deletingId === staff.id ? <Loader2 className="w-3 h-3 animate-spin" /> : "Hapus"}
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
                <Users className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingItem.id ? "Edit Data Pendidik" : "Tambah Pendidik Baru"}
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
                  Nama Lengkap &amp; Gelar *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: Ustadz Ahmad Fauzi, M.Ag."
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    NIP / NUPTK
                  </label>
                  <input
                    type="text"
                    value={formNip}
                    onChange={(e) => setFormNip(e.target.value)}
                    placeholder="198405..."
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori Departemen *
                  </label>
                  <select
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  >
                    <option value="Pimpinan">Pimpinan</option>
                    <option value="Dewan Asatidz">Dewan Asatidz</option>
                    <option value="Staf Kependidikan">Staf Kependidikan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Jabatan Struktural
                  </label>
                  <input
                    type="text"
                    value={formPosition}
                    onChange={(e) => setFormPosition(e.target.value)}
                    placeholder="Kepala Madrasah / Waka Kurikulum"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Bidang Studi / Mapel *
                  </label>
                  <input
                    type="text"
                    required
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder="Bahasa Arab / Fiqih / Fisika"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Pendidikan Terakhir &amp; Almamater
                </label>
                <input
                  type="text"
                  value={formEducation}
                  onChange={(e) => setFormEducation(e.target.value)}
                  placeholder="S1 Universitas Islam Madinah / S2 UIN"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
              </div>

              <ImageUploader
                value={formPhotoUrl}
                onChange={setFormPhotoUrl}
                label="Pasfoto Resmi Guru / Staf"
                recommendedAspect="3:4 Portrait (Pasfoto)"
                recommendedResolution="600 x 800 piksel (Minimal 400 x 500 px)"
                maxSizeMb={5}
                aspectClass="aspect-[3/4] max-w-[200px] mx-auto"
                description="Foto resmi berpakaian rapi dan bersahaja untuk profil dewan guru dan tenaga kependidikan."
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
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Pendidik"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
