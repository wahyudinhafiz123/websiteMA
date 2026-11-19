"use client";

import React, { useState } from "react";
import {
  FileText,
  Plus,
  ArrowUp,
  ArrowDown,
  Edit,
  Trash2,
  CheckCircle2,
  Save,
  HelpCircle,
  FileCheck,
  UploadCloud,
  FileBox,
  Image as ImageIcon,
  Palette,
  Eye,
  Sliders,
  X,
  Loader2,
  Check,
  AlertCircle,
} from "lucide-react";
import { PPDBFormField, PPDBFormDesign, SiteSettings, AdminUser } from "@/lib/db";

interface PPDBFormManagerProps {
  settings: SiteSettings;
  currentUser: AdminUser;
  onRefresh: () => void;
  onSuccessMessage?: (msg: string) => void;
}

export default function PPDBFormManager({
  settings,
  currentUser,
  onRefresh,
  onSuccessMessage,
}: PPDBFormManagerProps) {
  const isSuper = currentUser.role === "super_admin";

  // Sub tabs: Form Builder (Kolom) vs Tampilan & Desain
  const [subTab, setSubTab] = useState<"fields" | "design" | "preview">("fields");

  // Local state for fields
  const [fields, setFields] = useState<PPDBFormField[]>(
    settings.ppdb?.formFields || [
      {
        id: "field_kk",
        label: "Upload Scan / Foto Kartu Keluarga (KK)",
        type: "file",
        helperText: "Format PDF atau Foto JPG/PNG, ukuran maksimal 5 MB",
        required: true,
        allowedFileTypes: "both",
        maxFileSizeMb: 5,
        order: 1,
      },
      {
        id: "field_ijazah",
        label: "Upload Scan / Foto Ijazah atau Surat Keterangan Lulus (SKL)",
        type: "file",
        helperText: "Format PDF atau Foto JPG/PNG, ukuran maksimal 5 MB",
        required: false,
        allowedFileTypes: "both",
        maxFileSizeMb: 5,
        order: 2,
      },
      {
        id: "field_ukuran_seragam",
        label: "Ukuran Seragam Santri",
        type: "select",
        required: true,
        options: ["S", "M", "L", "XL", "XXL"],
        helperText: "Pilih ukuran seragam harian dan jubah santri",
        order: 3,
      },
      {
        id: "field_riwayat_tahfidz",
        label: "Riwayat Hafalan Al-Qur'an Sebelumnya",
        type: "radio",
        required: true,
        options: [
          "Belum Ada / Masih Juz Amma",
          "1 - 2 Juz Mutqin",
          "3 - 5 Juz Mutqin",
          "Lebih dari 5 Juz",
        ],
        order: 4,
      },
      {
        id: "field_catatan_kesehatan",
        label: "Riwayat Penyakit Khusus / Catatan Tambahan Santri",
        type: "textarea",
        placeholder: "Tuliskan alergi makanan atau catatan kesehatan...",
        required: false,
        order: 5,
      },
    ]
  );

  // Local state for form design
  const [formDesign, setFormDesign] = useState<PPDBFormDesign>(
    settings.ppdb?.formDesign || {
      formTitle: "Formulir Pendaftaran Calon Santri Baru",
      formSubtitle:
        "Silakan lengkapi biodata, pilihan program peminatan, dan unggah berkas persyaratan resmi calon santri.",
      backgroundColor: "#FAF9F6",
      cardBorderColor: "#E5E2DC",
      textColorTheme: "auto",
      submitButtonText: "Kirim Formulir Pendaftaran Santri Baru",
      submitButtonColor: "#153E75",
      noticeText:
        "Pastikan nomor WhatsApp orang tua/wali aktif untuk menerima konfirmasi jadwal tes wawancara dan tes baca Al-Qur'an.",
    }
  );

  // Field Editor Modal State
  const [editingField, setEditingField] = useState<Partial<PPDBFormField> | null>(null);
  const [newOptionInput, setNewOptionInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Preset background colors
  const bgPresets = [
    { label: "Netral Ivory (Default)", hex: "#FAF9F6" },
    { label: "Putih Bersih", hex: "#FFFFFF" },
    { label: "Emerald Lembut", hex: "#F0FDF4" },
    { label: "Krem Klasik", hex: "#F7F3E9" },
    { label: "Abu-Abu Elegan", hex: "#F8FAFC" },
    { label: "Hijau Tua Madrasah", hex: "#0D274C" },
  ];

  // Reorder Field Up
  const moveFieldUp = (index: number) => {
    if (index === 0) return;
    const newFields = [...fields];
    const temp = newFields[index];
    newFields[index] = newFields[index - 1];
    newFields[index - 1] = temp;
    // update order
    newFields.forEach((f, i) => (f.order = i + 1));
    setFields(newFields);
  };

  // Reorder Field Down
  const moveFieldDown = (index: number) => {
    if (index === fields.length - 1) return;
    const newFields = [...fields];
    const temp = newFields[index];
    newFields[index] = newFields[index + 1];
    newFields[index + 1] = temp;
    // update order
    newFields.forEach((f, i) => (f.order = i + 1));
    setFields(newFields);
  };

  // Open Create Field Modal
  const handleOpenAddField = () => {
    setEditingField({
      id: `field_${Date.now()}`,
      label: "",
      type: "text",
      placeholder: "",
      helperText: "",
      required: false,
      options: ["Pilihan 1", "Pilihan 2"],
      allowedFileTypes: "both",
      maxFileSizeMb: 5,
      order: fields.length + 1,
    });
    setNewOptionInput("");
  };

  // Save Field from Modal
  const handleSaveFieldModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingField || !editingField.label?.trim()) {
      alert("Label / Pertanyaan kolom formulir wajib diisi.");
      return;
    }

    const fieldToSave: PPDBFormField = {
      id: editingField.id || `field_${Date.now()}`,
      label: editingField.label.trim(),
      type: editingField.type || "text",
      placeholder: editingField.placeholder || "",
      helperText: editingField.helperText || "",
      required: !!editingField.required,
      options: editingField.options || [],
      allowedFileTypes: editingField.allowedFileTypes || "both",
      maxFileSizeMb: editingField.maxFileSizeMb || 5,
      order: editingField.order || fields.length + 1,
    };

    const existsIndex = fields.findIndex((f) => f.id === fieldToSave.id);
    let updated: PPDBFormField[];
    if (existsIndex >= 0) {
      updated = [...fields];
      updated[existsIndex] = fieldToSave;
    } else {
      updated = [...fields, fieldToSave];
    }

    updated.forEach((f, i) => (f.order = i + 1));
    setFields(updated);
    setEditingField(null);
  };

  // Delete Field
  const handleDeleteField = (id: string, label: string) => {
    const confirm = window.confirm(`Hapus kolom pertanyaan "${label}" dari formulir PPDB?`);
    if (!confirm) return;
    const updated = fields.filter((f) => f.id !== id);
    updated.forEach((f, i) => (f.order = i + 1));
    setFields(updated);
  };

  // Save All Settings to Backend
  const handleSaveAll = async () => {
    setIsSaving(true);
    try {
      const updatedPpdb = {
        ...settings.ppdb,
        formFields: fields,
        formDesign: formDesign,
      };

      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: currentUser.email,
          userRole: currentUser.role,
          settings: {
            ...settings,
            ppdb: updatedPpdb,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        onRefresh();
        if (onSuccessMessage) {
          onSuccessMessage(
            "Pengaturan formulir PPDB (kolom pertanyaan & desain) berhasil disimpan dan otomatis aktif di website!"
          );
        }
      } else {
        alert(data.message || "Gagal menyimpan formulir PPDB.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat menyimpan konfigurasi PPDB.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER & TOP CONTROLS */}
      <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>Form Builder &amp; Desain PPDB</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-[#153E75]">
            Pengaturan &amp; Kustomisasi Formulir PPDB
          </h2>
          <p className="text-xs text-[#55606D] max-w-2xl">
            Atur kolom pertanyaan pendaftaran seperti Google Form (upload berkas gambar/PDF, pilihan ganda, isi singkat), atur posisi urutan, serta ubah warna latar belakang dan teks formulir.
          </p>
        </div>

        {/* Global Save Button */}
        <div className="shrink-0 flex items-center gap-3">
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={isSaving}
            style={{ backgroundColor: "#153E75", color: "#FFFFFF" }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#0D274C] hover:opacity-90 text-white text-xs sm:text-sm font-bold shadow-md transition-all min-h-[44px] cursor-pointer"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span className="text-white font-bold">Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-white font-bold">Simpan Pengaturan PPDB</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* SUB TABS NAVIGATION */}
      <div className="flex items-center gap-2 border-b border-[#E5E2DC] pb-3">
        <button
          type="button"
          onClick={() => setSubTab("fields")}
          style={{
            backgroundColor: subTab === "fields" ? "#153E75" : "#FFFFFF",
            color: subTab === "fields" ? "#FFFFFF" : "#1E242B",
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all min-h-[40px] border ${
            subTab === "fields"
              ? "border-[#0D274C] shadow-sm"
              : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
          }`}
        >
          <FileText className={`w-4 h-4 ${subTab === "fields" ? "text-white" : "text-[#D4AF37]"}`} />
          <span className="font-bold">
            1. Kelola Kolom &amp; Pertanyaan ({fields.length} Kolom)
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab("design")}
          style={{
            backgroundColor: subTab === "design" ? "#153E75" : "#FFFFFF",
            color: subTab === "design" ? "#FFFFFF" : "#1E242B",
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all min-h-[40px] border ${
            subTab === "design"
              ? "border-[#0D274C] shadow-sm"
              : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
          }`}
        >
          <Palette className={`w-4 h-4 ${subTab === "design" ? "text-white" : "text-[#D4AF37]"}`} />
          <span className="font-bold">
            2. Desain &amp; Warna Latar (Background)
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab("preview")}
          style={{
            backgroundColor: subTab === "preview" ? "#153E75" : "#FFFFFF",
            color: subTab === "preview" ? "#FFFFFF" : "#1E242B",
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all min-h-[40px] border ${
            subTab === "preview"
              ? "border-[#0D274C] shadow-sm"
              : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
          }`}
        >
          <Eye className={`w-4 h-4 ${subTab === "preview" ? "text-white" : "text-[#D4AF37]"}`} />
          <span className="font-bold">
            3. Pratinjau Tampilan Formulir
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: KELOLA KOLOM & PERTANYAAN (FORM BUILDER)                           */}
      {/* ========================================================================= */}
      {subTab === "fields" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white rounded-xl border border-[#E5E2DC]">
            <div>
              <h3 className="text-sm font-bold font-sans text-[#153E75]">
                Daftar Kolom Persyaratan &amp; Pertanyaan Khusus
              </h3>
              <p className="text-[11px] text-[#55606D]">
                Gunakan panah naik/turun untuk mengatur posisi urutan kolom pada formulir pendaftaran.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAddField}
              style={{ backgroundColor: "#153E75", color: "#FFFFFF" }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0D274C] text-white text-xs font-bold min-h-[40px] hover:opacity-90 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-white font-bold">Tambah Pertanyaan Baru</span>
            </button>
          </div>

          {/* List of Dynamic Fields */}
          <div className="space-y-2.5">
            {fields.map((field, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === fields.length - 1;

              return (
                <div
                  key={field.id}
                  className="p-4 bg-white rounded-xl border border-[#E5E2DC] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#D4AF37] transition-all"
                >
                  {/* Left: Reorder Buttons & Index */}
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveFieldUp(idx)}
                        disabled={isFirst}
                        title="Geser ke Atas"
                        className="w-7 h-7 rounded border border-[#CBD5E1] bg-white flex items-center justify-center text-[#1E242B] hover:bg-[#F3F1EC] hover:border-[#153E75] disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveFieldDown(idx)}
                        disabled={isLast}
                        title="Geser ke Bawah"
                        className="w-7 h-7 rounded border border-[#CBD5E1] bg-white flex items-center justify-center text-[#1E242B] hover:bg-[#F3F1EC] hover:border-[#153E75] disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="w-7 h-7 rounded-full bg-[#FAF9F6] border border-[#CBD5E1] flex items-center justify-center text-xs font-bold text-[#153E75]">
                      {idx + 1}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs sm:text-sm font-bold text-[#1E242B]">
                          {field.label}
                        </span>
                        {field.required ? (
                          <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            Wajib Diisi
                          </span>
                        ) : (
                          <span className="px-2 py-0.2 rounded text-[10px] font-bold bg-gray-50 text-gray-600 border border-gray-200">
                            Opsional
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-[#55606D]">
                        <span className="font-semibold text-[#153E75] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                          {field.type === "file" && "Upload Berkas (PDF / Gambar)"}
                          {field.type === "text" && "Isi Singkat (Teks)"}
                          {field.type === "textarea" && "Paragraf Panjang"}
                          {field.type === "select" && "Pilihan Dropdown"}
                          {field.type === "radio" && "Pilihan Ganda (Radio)"}
                          {field.type === "checkbox" && "Kotak Centang"}
                          {field.type === "number" && "Angka / Nomor"}
                        </span>

                        {field.type === "file" && (
                          <span>
                            Format:{" "}
                            <strong>
                              {field.allowedFileTypes === "both"
                                ? "PDF & Gambar"
                                : field.allowedFileTypes === "pdf"
                                ? "Hanya PDF"
                                : "Hanya Gambar"}
                            </strong>
                          </span>
                        )}

                        {field.options && field.options.length > 0 && (
                          <span>
                            {field.options.length} Opsi: ({field.options.slice(0, 3).join(", ")}
                            {field.options.length > 3 ? "..." : ""})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Actions: Edit, Delete */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingField(field);
                        setNewOptionInput("");
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-[#153E75] hover:bg-[#F3F1EC] hover:border-[#153E75] text-xs font-bold shadow-2xs"
                    >
                      <Edit className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteField(field.id, field.label)}
                      className="p-2 rounded-lg border border-rose-300 bg-white text-rose-700 hover:bg-rose-50 hover:border-rose-500 text-xs shadow-2xs"
                      title="Hapus Kolom"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Tips Pengaturan Formulir:</p>
              <p className="text-[11px] mt-0.5 text-amber-800">
                Kolom bawaan wajib (Nama, NISN, Gender, Tempat Lahir, Tgl Lahir, Asal Sekolah, Pilihan Program, Orang Tua, HP &amp; Alamat) selalu otomatis ada di awal form. Pertanyaan kustom yang Anda atur di atas akan tampil menyatu di bawah biodata dasar.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: DESAIN & TAMPILAN FORMULIR (WARNA BACKGROUND DLL)                  */}
      {/* ========================================================================= */}
      {subTab === "design" && (
        <div className="bg-white p-5 sm:p-7 rounded-xl border border-[#E5E2DC] space-y-6">
          <div className="border-b border-[#E5E2DC] pb-3">
            <h3 className="text-base font-bold font-sans text-[#153E75]">
              Kustomisasi Visual &amp; Tema Formulir PPDB
            </h3>
            <p className="text-xs text-[#55606D]">
              Sesuaikan warna latar belakang kartu formulir, border, serta teks petunjuk agar serasi dengan kebutuhan madrasah.
            </p>
          </div>

          {/* 1. Background Color Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-[#1E242B]">
              Warna Latar Belakang Kartu Formulir (Background):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {bgPresets.map((preset) => {
                const isSelected = formDesign.backgroundColor === preset.hex;
                return (
                  <button
                    type="button"
                    key={preset.hex}
                    onClick={() =>
                      setFormDesign({
                        ...formDesign,
                        backgroundColor: preset.hex,
                        textColorTheme: preset.hex === "#0D274C" ? "light" : "auto",
                      })
                    }
                    className={`p-3 rounded-xl border text-left transition-all relative ${
                      isSelected
                        ? "border-[#153E75] ring-2 ring-[#153E75] shadow-sm"
                        : "border-[#E5E2DC] hover:border-[#D4AF37]"
                    }`}
                  >
                    <div
                      className="w-full h-8 rounded-lg mb-2 border border-black/10 shadow-inner flex items-center justify-center"
                      style={{ backgroundColor: preset.hex }}
                    >
                      {isSelected && (
                        <Check
                          className={`w-4 h-4 ${
                            preset.hex === "#0D274C" ? "text-white" : "text-[#153E75]"
                          }`}
                        />
                      )}
                    </div>
                    <span className="text-[11px] font-bold block truncate text-[#1E242B]">
                      {preset.label}
                    </span>
                    <span className="text-[10px] text-[#55606D] font-mono block">
                      {preset.hex}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Hex input */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-semibold text-[#55606D]">Warna Kustom:</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={
                    formDesign.backgroundColor.startsWith("#") &&
                    formDesign.backgroundColor.length === 7
                      ? formDesign.backgroundColor
                      : "#FAF9F6"
                  }
                  onChange={(e) =>
                    setFormDesign({ ...formDesign, backgroundColor: e.target.value })
                  }
                  className="w-9 h-9 rounded cursor-pointer border border-[#E5E2DC]"
                />
                <input
                  type="text"
                  value={formDesign.backgroundColor}
                  onChange={(e) =>
                    setFormDesign({ ...formDesign, backgroundColor: e.target.value })
                  }
                  placeholder="#FAF9F6"
                  className="w-28 px-3 py-1.5 text-xs font-mono rounded bg-[#FAF9F6] border border-[#E5E2DC]"
                />
              </div>
            </div>
          </div>

          {/* 2. Form Title & Subtitle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E2DC]">
            <div>
              <label className="block text-xs font-bold text-[#1E242B] mb-1">
                Judul Formulir Pendaftaran
              </label>
              <input
                type="text"
                value={formDesign.formTitle}
                onChange={(e) => setFormDesign({ ...formDesign, formTitle: e.target.value })}
                placeholder="Formulir Pendaftaran Calon Santri Baru"
                className="w-full px-3.5 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1E242B] mb-1">
                Teks Tombol Kirim Pendaftaran
              </label>
              <input
                type="text"
                value={formDesign.submitButtonText}
                onChange={(e) => setFormDesign({ ...formDesign, submitButtonText: e.target.value })}
                placeholder="Kirim Formulir Pendaftaran Santri Baru"
                className="w-full px-3.5 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#1E242B] mb-1">
                Deskripsi / Subtitle Formulir
              </label>
              <textarea
                rows={2}
                value={formDesign.formSubtitle}
                onChange={(e) => setFormDesign({ ...formDesign, formSubtitle: e.target.value })}
                placeholder="Petunjuk singkat sebelum mengisi..."
                className="w-full px-3.5 py-2 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#1E242B] mb-1">
                Catatan Penting di Bawah Formulir (WhatsApp / Bantuan Panitia)
              </label>
              <input
                type="text"
                value={formDesign.noticeText || ""}
                onChange={(e) => setFormDesign({ ...formDesign, noticeText: e.target.value })}
                placeholder="Pastikan nomor WhatsApp aktif untuk verifikasi..."
                className="w-full px-3.5 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: PRATINJAU FORMULIR (LIVE PREVIEW)                                  */}
      {/* ========================================================================= */}
      {subTab === "preview" && (
        <div className="p-6 rounded-2xl border border-[#E5E2DC] bg-[#E5E2DC]/40 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55606D] uppercase tracking-wider">
              Pratinjau Langsung Formulir di Website:
            </span>
            <span className="text-[11px] text-[#55606D]">
              Latar: <strong>{formDesign.backgroundColor}</strong>
            </span>
          </div>

          {/* Form Card Preview */}
          <div
            className="max-w-2xl mx-auto rounded-2xl border p-6 sm:p-8 shadow-md space-y-5 transition-colors"
            style={{
              backgroundColor: formDesign.backgroundColor,
              borderColor: formDesign.cardBorderColor || "#E5E2DC",
              color: formDesign.backgroundColor === "#0D274C" ? "#FAF9F6" : "#1E242B",
            }}
          >
            <div className="border-b border-black/10 pb-3">
              <h3 className="text-lg font-bold font-sans">
                {formDesign.formTitle}
              </h3>
              <p className="text-xs opacity-75 mt-0.5">
                {formDesign.formSubtitle}
              </p>
            </div>

            {/* Simulated Dynamic Fields */}
            <div className="space-y-4 text-xs">
              <div className="opacity-60 italic text-[11px] pb-1 border-b border-dashed border-black/10">
                (Bagian data pokok calon santri: Nama, NISN, Asal Sekolah, Program, dsb.)
              </div>

              {/* Dynamic Questions */}
              {fields.map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <label className="block font-bold">
                    {field.label} {field.required && <span className="text-rose-600">*</span>}
                  </label>

                  {field.type === "file" && (
                    <div className="p-4 rounded-xl border border-dashed border-black/20 bg-black/5 text-center space-y-1.5">
                      <UploadCloud className="w-6 h-6 mx-auto opacity-60" />
                      <span className="text-xs font-semibold block">
                        Pilih Berkas ({field.allowedFileTypes === "both" ? "PDF atau Gambar" : field.allowedFileTypes === "pdf" ? "Dokumen PDF" : "Foto / Gambar"})
                      </span>
                      <p className="text-[10px] opacity-70">
                        {field.helperText || "Maksimal ukuran 5 MB"}
                      </p>
                    </div>
                  )}

                  {field.type === "text" && (
                    <input
                      type="text"
                      disabled
                      placeholder={field.placeholder || "Jawaban singkat..."}
                      className="w-full px-3 py-2 rounded-lg bg-white/80 border border-black/15 text-xs"
                    />
                  )}

                  {field.type === "textarea" && (
                    <textarea
                      rows={2}
                      disabled
                      placeholder={field.placeholder || "Tuliskan jawaban..."}
                      className="w-full px-3 py-2 rounded-lg bg-white/80 border border-black/15 text-xs"
                    />
                  )}

                  {field.type === "select" && (
                    <select
                      disabled
                      className="w-full px-3 py-2 rounded-lg bg-white/80 border border-black/15 text-xs"
                    >
                      <option>-- Pilih Salah Satu --</option>
                      {field.options?.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  )}

                  {field.type === "radio" && (
                    <div className="space-y-1 pl-1">
                      {field.options?.map((opt) => (
                        <label key={opt} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" disabled name={field.id} />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Notice */}
              {formDesign.noticeText && (
                <p className="text-[11px] opacity-75 pt-2 border-t border-black/10">
                  {formDesign.noticeText}
                </p>
              )}

              {/* Submit Button Preview */}
              <div className="pt-3">
                <button
                  type="button"
                  disabled
                  className="w-full py-3 rounded-lg text-xs font-bold !text-white shadow-md text-center"
                  style={{ backgroundColor: formDesign.submitButtonColor || "#153E75" }}
                >
                  <span className="!text-white font-bold">{formDesign.submitButtonText}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT DYNAMIC FIELD                                           */}
      {/* ========================================================================= */}
      {editingField && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
        >
          <div className="bg-white rounded-2xl border border-[#E5E2DC] max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto text-xs">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase">
                  Konfigurasi Kolom
                </span>
                <h3 className="text-base font-bold font-sans text-[#153E75]">
                  {editingField.id?.startsWith("field_") && editingField.label
                    ? "Edit Pertanyaan Formulir"
                    : "Tambah Pertanyaan Baru"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingField(null)}
                className="w-8 h-8 rounded-lg border border-[#E5E2DC] flex items-center justify-center text-[#55606D] hover:text-[#1E242B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveFieldModal} className="space-y-4">
              {/* Label Pertanyaan */}
              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Label / Pertanyaan Kolom *
                </label>
                <input
                  type="text"
                  required
                  value={editingField.label || ""}
                  onChange={(e) => setEditingField({ ...editingField, label: e.target.value })}
                  placeholder="Contoh: Upload Scan Kartu Keluarga, Ukuran Jubah, dsb."
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-medium"
                />
              </div>

              {/* Tipe Input */}
              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Tipe Input Kolom (Model Google Form) *
                </label>
                <select
                  value={editingField.type || "text"}
                  onChange={(e) =>
                    setEditingField({
                      ...editingField,
                      type: e.target.value as any,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-semibold text-[#153E75]"
                >
                  <option value="file">Upload Berkas (Foto / Gambar atau Dokumen PDF)</option>
                  <option value="text">Isi Singkat (Teks Pendek)</option>
                  <option value="textarea">Paragraf Panjang (Catatan / Esai)</option>
                  <option value="select">Pilihan Menu Dropdown</option>
                  <option value="radio">Pilihan Ganda (Satu Pilihan)</option>
                  <option value="checkbox">Kotak Centang (Pilihan Jamak)</option>
                  <option value="number">Angka / Nilai</option>
                </select>
              </div>

              {/* Jika Tipe File: Atur format yang diizinkan */}
              {editingField.type === "file" && (
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <span className="font-bold text-emerald-900 block text-xs">
                    Format Berkas yang Diizinkan:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "both", label: "PDF & Gambar" },
                      { id: "pdf", label: "Dokumen PDF Saja" },
                      { id: "image", label: "Foto / Gambar Saja" },
                    ].map((fmt) => (
                      <button
                        type="button"
                        key={fmt.id}
                        onClick={() =>
                          setEditingField({
                            ...editingField,
                            allowedFileTypes: fmt.id as any,
                          })
                        }
                        className={`p-2 rounded-lg text-center font-bold text-[11px] border transition-all ${
                          editingField.allowedFileTypes === fmt.id
                            ? "bg-[#153E75] !text-white border-[#153E75]"
                            : "bg-white text-[#55606D] border-[#E5E2DC]"
                        }`}
                      >
                        <span className={editingField.allowedFileTypes === fmt.id ? "!text-white font-bold" : ""}>
                          {fmt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Jika Tipe Pilihan (select / radio / checkbox): Atur Opsi */}
              {["select", "radio", "checkbox"].includes(editingField.type || "") && (
                <div className="space-y-2 p-3 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC]">
                  <label className="block font-bold text-[#1E242B]">
                    Daftar Opsi Pilihan:
                  </label>
                  <div className="space-y-1.5">
                    {editingField.options?.map((opt, optIdx) => (
                      <div key={optIdx} className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-[#55606D]">
                          {optIdx + 1}.
                        </span>
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            const newOpts = [...(editingField.options || [])];
                            newOpts[optIdx] = e.target.value;
                            setEditingField({ ...editingField, options: newOpts });
                          }}
                          className="flex-1 px-2.5 py-1.5 rounded bg-white border border-[#E5E2DC] text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newOpts = editingField.options?.filter((_, i) => i !== optIdx);
                            setEditingField({ ...editingField, options: newOpts });
                          }}
                          className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add new option */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={newOptionInput}
                      onChange={(e) => setNewOptionInput(e.target.value)}
                      placeholder="Tambah opsi baru..."
                      className="flex-1 px-3 py-1.5 rounded bg-white border border-[#E5E2DC] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newOptionInput.trim()) return;
                        setEditingField({
                          ...editingField,
                          options: [...(editingField.options || []), newOptionInput.trim()],
                        });
                        setNewOptionInput("");
                      }}
                      className="px-3 py-1.5 rounded bg-[#153E75] text-white font-bold text-xs"
                    >
                      Tambah
                    </button>
                  </div>
                </div>
              )}

              {/* Placeholder & Helper Text */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Petunjuk Pengisian (Helper Text)
                  </label>
                  <input
                    type="text"
                    value={editingField.helperText || ""}
                    onChange={(e) =>
                      setEditingField({ ...editingField, helperText: e.target.value })
                    }
                    placeholder="Contoh: Maksimal 5 MB / Pilih yang sesuai..."
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Teks Contoh (Placeholder)
                  </label>
                  <input
                    type="text"
                    value={editingField.placeholder || ""}
                    onChange={(e) =>
                      setEditingField({ ...editingField, placeholder: e.target.value })
                    }
                    placeholder="Contoh..."
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC]"
                  />
                </div>
              </div>

              {/* Required Checkbox */}
              <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#1E242B] block">
                    Wajib Diisi oleh Pendaftar?
                  </span>
                  <span className="text-[11px] text-[#55606D]">
                    Jika dicentang, calon santri tidak dapat mengirimkan form sebelum mengisi kolom ini.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={!!editingField.required}
                  onChange={(e) =>
                    setEditingField({ ...editingField, required: e.target.checked })
                  }
                  className="w-4 h-4 text-[#153E75] rounded accent-[#153E75] cursor-pointer"
                />
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={() => setEditingField(null)}
                  className="px-4 py-2 rounded-lg border border-[#E5E2DC] text-[#55606D] font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#153E75] !text-white font-bold"
                >
                  <span className="!text-white font-bold">Simpan Kolom</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
