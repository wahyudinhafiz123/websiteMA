"use client";

import React, { useState } from "react";
import {
  FileText,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  Send,
  Loader2,
  UserCheck,
  ShieldAlert,
  UploadCloud,
  FileCheck,
  Paperclip,
  X as XIcon,
  Image as ImageIcon,
} from "lucide-react";
import { SiteSettings, PPDBApplication, PPDBFormField, PPDBFormDesign } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface PPDBSectionProps {
  settings: SiteSettings;
  initialQuery?: string;
}

export default function PPDBSection({ settings, initialQuery = "" }: PPDBSectionProps) {
  const [activeTab, setActiveTab] = useState<"form" | "check" | "info">("form");

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    nisn: "",
    gender: "Laki-laki" as "Laki-laki" | "Perempuan",
    birthPlace: "",
    birthDate: "",
    originSchool: "",
    programChoice: "Takhassus Tahfidz Al-Qur'an" as
      | "Takhassus Tahfidz Al-Qur'an"
      | "Reguler IPA Sains"
      | "Reguler IPS Keagamaan",
    parentName: "",
    parentPhone: "",
    address: "",
  });

  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState<{
    regNum: string;
    fullName: string;
    program: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Dynamic Custom Answers State (like Google Form)
  const [customAnswers, setCustomAnswers] = useState<Record<string, any>>({});
  const [uploadingFieldId, setUploadingFieldId] = useState<string | null>(null);

  // Resolved Form Design & Dynamic Fields
  const formFields = settings.ppdb?.formFields || [];
  const formDesign = settings.ppdb?.formDesign || {
    formTitle: "Formulir Pendaftaran Calon Santri Baru",
    formSubtitle:
      "Silakan lengkapi biodata, pilihan program peminatan, dan unggah berkas persyaratan resmi calon santri.",
    backgroundColor: "#FAF9F6",
    cardBorderColor: "#E5E2DC",
    textColorTheme: "auto",
    submitButtonText: "Kirim Formulir Pendaftaran Santri Baru",
    submitButtonColor: "#0F3D2E",
    noticeText:
      "Pastikan nomor WhatsApp orang tua/wali aktif untuk menerima konfirmasi jadwal tes wawancara dan tes baca Al-Qur'an.",
  };

  const isDarkBg =
    formDesign.backgroundColor === "#0A291E" ||
    formDesign.backgroundColor?.toLowerCase().startsWith("#0");

  // Handle Dynamic File Upload
  const handleFileUpload = async (field: PPDBFormField, file: File) => {
    // Client-side validations
    const isPdf = file.type === "application/pdf";
    const isImage = file.type.startsWith("image/");

    if (field.allowedFileTypes === "pdf" && !isPdf) {
      alert("Berkas ini wajib berformat PDF.");
      return;
    }
    if (field.allowedFileTypes === "image" && !isImage) {
      alert("Berkas ini wajib berformat Foto / Gambar (JPG, PNG).");
      return;
    }
    if (!isPdf && !isImage) {
      alert("Format berkas harus berupa dokumen PDF atau foto gambar (JPG, PNG).");
      return;
    }

    const MAX_MB = field.maxFileSizeMb || 5;
    if (file.size > MAX_MB * 1024 * 1024) {
      alert(`Ukuran berkas melebihi batas maksimal ${MAX_MB} MB.`);
      return;
    }

    setUploadingFieldId(field.id);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append("file", file);

      const res = await fetch("/api/ppdb/upload", {
        method: "POST",
        body: uploadFormData,
      });
      const data = await res.json();

      if (data.success) {
        setCustomAnswers((prev) => ({
          ...prev,
          [field.id]: {
            url: data.url,
            fileName: data.fileName,
            size: data.size,
            isPdf: data.isPdf,
            mimeType: data.mimeType,
          },
        }));
      } else {
        alert(data.message || "Gagal mengunggah berkas.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat mengunggah berkas.");
    } finally {
      setUploadingFieldId(null);
    }
  };

  // Remove Uploaded File
  const handleRemoveFile = (fieldId: string) => {
    setCustomAnswers((prev) => {
      const copy = { ...prev };
      delete copy[fieldId];
      return copy;
    });
  };

  // Checker State (3 states: idle/empty, loading, result/error)
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkResult, setCheckResult] = useState<PPDBApplication | null>(null);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Handle Form Submit
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);

    // Validate required dynamic fields
    for (const field of formFields) {
      if (field.required) {
        const val = customAnswers[field.id];
        if (
          val === undefined ||
          val === null ||
          val === "" ||
          (Array.isArray(val) && val.length === 0)
        ) {
          setFormError(`Kolom persyaratan "${field.label}" wajib diisi atau dilampirkan.`);
          setFormLoading(false);
          return;
        }
      }
    }

    try {
      const res = await fetch("/api/ppdb/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          customData: customAnswers,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setFormSuccess({
          regNum: data.data.registrationNumber,
          fullName: data.data.fullName,
          program: data.data.programChoice,
        });
        setFormData({
          fullName: "",
          nisn: "",
          gender: "Laki-laki",
          birthPlace: "",
          birthDate: "",
          originSchool: "",
          programChoice: "Takhassus Tahfidz Al-Qur'an",
          parentName: "",
          parentPhone: "",
          address: "",
        });
        setCustomAnswers({});
      } else {
        setFormError(data.message || "Gagal mengirimkan formulir.");
      }
    } catch (err) {
      setFormError("Koneksi bermasalah. Pastikan perangkat Anda terhubung ke internet.");
    } finally {
      setFormLoading(false);
    }
  };

  // Handle Status Check
  const handleCheckStatus = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) {
      setCheckError("Mohon masukkan nomor registrasi atau NISN.");
      return;
    }

    setCheckLoading(true);
    setCheckError(null);
    setCheckResult(null);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/ppdb/check?query=${encodeURIComponent(searchQuery.trim())}`);
      const data = await res.json();

      if (data.success) {
        setCheckResult(data.data);
      } else {
        setCheckError(data.message || "Data tidak ditemukan.");
      }
    } catch (err) {
      setCheckError("Terjadi kegagalan sistem saat menghubungi server verifikasi.");
    } finally {
      setCheckLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return {
          bg: "bg-amber-100 text-amber-800 border-amber-300",
          icon: Clock,
          label: "Menunggu Verifikasi Berkas",
        };
      case "verified":
        return {
          bg: "bg-blue-100 text-blue-800 border-blue-300",
          icon: UserCheck,
          label: "Berkas Terverifikasi Lengkap",
        };
      case "accepted":
        return {
          bg: "bg-emerald-100 text-emerald-800 border-emerald-300",
          icon: CheckCircle2,
          label: "Selamat: Diterima sebagai Santri",
        };
      case "revision_needed":
        return {
          bg: "bg-rose-100 text-rose-800 border-rose-300",
          icon: ShieldAlert,
          label: "Perlu Perbaikan Berkas",
        };
      default:
        return {
          bg: "bg-gray-100 text-gray-800 border-gray-300",
          icon: HelpCircle,
          label: status,
        };
    }
  };

  return (
    <section id="ppdb" className="py-20 bg-white border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Section */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F3F1EC] text-xs font-semibold text-[#0F3D2E] tracking-wider uppercase border border-[#E5E2DC]">
              <span>Penerimaan Peserta Didik Baru (PPDB)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Penerimaan Santri Baru Tahun Ajaran {settings.ppdb.academicYear}
            </h2>
            <p className="text-sm sm:text-base text-[#55606D] leading-relaxed">
              Bergabunglah bersama keluarga besar MA Ihya&apos; As-Sunnah Singkut. Pendaftaran dibuka untuk jalur Takhassus Tahfidz, Reguler IPA Sains, dan IPS Keagamaan.
            </p>
          </div>
        </ScrollReveal>

        {/* Tab Switcher */}
        <ScrollReveal animation="fade-up" delay={70}>
        <div className="flex justify-center" role="tablist" aria-label="Menu PPDB">
          <div className="flex flex-col sm:flex-row w-full sm:w-auto p-1.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] shadow-xs gap-1.5">
            <button
              role="tab"
              aria-selected={activeTab === "form"}
              onClick={() => setActiveTab("form")}
              className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all min-h-[44px] flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "form"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "text-[#55606D] hover:text-[#0F3D2E]"
              }`}
            >
              <FileText className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Formulir Pendaftaran</span>
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "check"}
              onClick={() => setActiveTab("check")}
              className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all min-h-[44px] flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "check"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "text-[#55606D] hover:text-[#0F3D2E]"
              }`}
            >
              <Search className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Cek Status Pendaftaran</span>
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "info"}
              onClick={() => setActiveTab("info")}
              className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all min-h-[44px] flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeTab === "info"
                  ? "bg-[#0F3D2E] text-white shadow-sm"
                  : "text-[#55606D] hover:text-[#0F3D2E]"
              }`}
            >
              <HelpCircle className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Syarat &amp; Alur Seleksi</span>
            </button>
          </div>
        </div>
        </ScrollReveal>
        {activeTab === "form" && (
          <ScrollReveal animation="fade-up" delay={110}>
          <div
            className="max-w-3xl mx-auto border rounded-2xl p-6 sm:p-10 shadow-sm animate-fade-up transition-colors"
            style={{
              backgroundColor: formDesign.backgroundColor || "#FAF9F6",
              borderColor: formDesign.cardBorderColor || "#E5E2DC",
              color: isDarkBg ? "#FAF9F6" : undefined,
            }}
          >
            {formSuccess ? (
              /* Success State */
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#0F3D2E] flex items-center justify-center mx-auto border border-emerald-300">
                  <CheckCircle2 className="w-9 h-9 text-[#0F3D2E]" />
                </div>
                <h3 className="text-2xl font-bold font-editorial text-[#0F3D2E]">
                  Alhamdulillah, Pendaftaran Berhasil Dikirim
                </h3>
                <p className="text-sm text-[#55606D] max-w-lg mx-auto">
                  Data pendaftaran santri baru telah tersimpan di sistem penerimaan MA Ihya&apos; As-Sunnah Singkut.
                </p>

                <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] max-w-md mx-auto text-left space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#55606D]">Nomor Registrasi Resmi:</span>
                    <span className="font-bold text-[#0F3D2E] font-mono text-sm">{formSuccess.regNum}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#55606D]">Nama Calon Santri:</span>
                    <span className="font-semibold text-[#1E242B]">{formSuccess.fullName}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#55606D]">Pilihan Program:</span>
                    <span className="font-semibold text-[#85641F] dark:text-[#C5A059]">{formSuccess.program}</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      setSearchQuery(formSuccess.regNum);
                      setActiveTab("check");
                      setFormSuccess(null);
                      handleCheckStatus();
                    }}
                    className="px-5 py-2.5 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] min-h-[44px]"
                  >
                    Lihat Status Verifikasi Saya
                  </button>
                  <button
                    onClick={() => setFormSuccess(null)}
                    className="px-5 py-2.5 rounded bg-white text-[#55606D] border border-[#E5E2DC] text-xs font-semibold hover:bg-[#F3F1EC] min-h-[44px]"
                  >
                    Daftar Santri Lainnya
                  </button>
                </div>
              </div>
            ) : (
              /* Normal Form */
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="border-b border-black/10 pb-4">
                  <h3
                    className="text-lg sm:text-xl font-bold font-editorial"
                    style={{ color: isDarkBg ? "#FFFFFF" : "#0F3D2E" }}
                  >
                    {formDesign.formTitle || "Formulir Pendaftaran Calon Santri Baru"}
                  </h3>
                  <p className="text-xs opacity-80 mt-0.5">
                    {formDesign.formSubtitle ||
                      "Isi seluruh data calon santri dan orang tua dengan lengkap dan akurat."}
                  </p>
                </div>

                {formError && (
                  <div className="p-4 rounded bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nama Lengkap */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">
                      Nama Lengkap Calon Santri *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Contoh: Muhammad Zaki Al-Fatih"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      NISN (10 Digit Angka) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      value={formData.nisn}
                      onChange={(e) => setFormData({ ...formData, nisn: e.target.value })}
                      placeholder="Contoh: 0098123456"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] font-mono text-[#1E242B]"
                    />
                  </div>

                  {/* Jenis Kelamin */}
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Jenis Kelamin *
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          gender: e.target.value as "Laki-laki" | "Perempuan",
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    >
                      <option value="Laki-laki">Laki-laki (Santriwan)</option>
                      <option value="Perempuan">Perempuan (Santriwati)</option>
                    </select>
                  </div>

                  {/* Tempat Lahir */}
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Tempat Lahir *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.birthPlace}
                      onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                      placeholder="Contoh: Sarolangun"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>

                  {/* Tanggal Lahir */}
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Tanggal Lahir *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.birthDate}
                      onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>

                  {/* Asal Sekolah */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">
                      Asal Sekolah (MTs / SMP) *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.originSchool}
                      onChange={(e) => setFormData({ ...formData, originSchool: e.target.value })}
                      placeholder="Contoh: MTs Negeri 1 Sarolangun"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>

                  {/* Pilihan Program */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">
                      Pilihan Peminatan Program *
                    </label>
                    <select
                      value={formData.programChoice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          programChoice: e.target.value as any,
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] font-semibold text-[#0F3D2E]"
                    >
                      <option value="Takhassus Tahfidz Al-Qur'an">
                        Takhassus Tahfidz Al-Qur&apos;an (Target 30 Juz Bersanad)
                      </option>
                      <option value="Reguler IPA Sains">
                        Reguler IPA Sains (Olimpiade &amp; Persiapan PTN)
                      </option>
                      <option value="Reguler IPS Keagamaan">
                        Reguler IPS Keagamaan (Kajian Turats &amp; Studi Luar Negeri)
                      </option>
                    </select>
                  </div>

                  {/* Nama Orang Tua */}
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Nama Orang Tua / Wali *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="Contoh: H. Hendra Wijaya"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>

                  {/* WhatsApp Orang Tua */}
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      No. WhatsApp / HP Orang Tua *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                      placeholder="Contoh: 081274556677"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>

                  {/* Alamat Lengkap */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">
                      Alamat Lengkap Domisili *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Jalan, RT/RW, Desa/Kelurahan, Kecamatan, Kabupaten, Provinsi"
                      className="w-full px-3.5 py-2.5 text-sm rounded bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                    />
                  </div>
                </div>
                {formFields.length > 0 && (
                  <div className="pt-6 border-t border-black/10 space-y-4">
                    <div className="space-y-0.5">
                      <h4
                        className="text-sm font-bold font-editorial uppercase tracking-wider"
                        style={{ color: isDarkBg ? "#C5A059" : "#0F3D2E" }}
                      >
                        Berkas Persyaratan &amp; Informasi Tambahan
                      </h4>
                      <p className="text-xs opacity-75">
                        Lengkapi berkas lampiran dan pertanyaan peminatan di bawah ini sesuai ketentuan.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {formFields.map((field) => {
                        const isColSpan2 =
                          field.type === "textarea" ||
                          field.type === "file" ||
                          (field.options && field.options.length > 3);
                        const answer = customAnswers[field.id];
                        const isUploading = uploadingFieldId === field.id;

                        return (
                          <div
                            key={field.id}
                            className={`space-y-1.5 ${isColSpan2 ? "sm:col-span-2" : ""}`}
                          >
                            <label className="block text-xs font-bold mb-1">
                              {field.label} {field.required && <span className="text-rose-600">*</span>}
                            </label>
                            {field.type === "file" && (
                              <div className="p-4 rounded-xl border border-dashed border-black/20 bg-white/50 space-y-2">
                                {answer ? (
                                  <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-xs">
                                    <div className="flex items-center gap-2.5 truncate">
                                      <FileCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                                      <div className="truncate">
                                        <span className="font-bold text-emerald-950 block truncate">
                                          {answer.fileName || "Berkas Terunggah"}
                                        </span>
                                        <span className="text-[10px] text-emerald-700">
                                          {answer.isPdf ? "Dokumen PDF" : "Foto / Gambar"} • Berhasil diunggah
                                        </span>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveFile(field.id)}
                                      className="p-1.5 text-rose-600 hover:bg-rose-100 rounded text-xs font-bold ml-2 shrink-0"
                                      title="Ganti berkas"
                                    >
                                      <XIcon className="w-4 h-4" />
                                    </button>
                                  </div>
                                ) : (
                                  <div className="text-center py-3">
                                    <input
                                      type="file"
                                      id={`upload-${field.id}`}
                                      className="hidden"
                                      accept={
                                        field.allowedFileTypes === "pdf"
                                          ? "application/pdf"
                                          : field.allowedFileTypes === "image"
                                          ? "image/*"
                                          : "application/pdf,image/*"
                                      }
                                      onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) handleFileUpload(field, file);
                                      }}
                                    />
                                    <label
                                      htmlFor={`upload-${field.id}`}
                                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold border transition-all cursor-pointer min-h-[44px] ${
                                        isUploading
                                          ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                                          : "bg-white text-[#0F3D2E] border-[#E5E2DC] hover:border-[#C5A059] shadow-xs"
                                      }`}
                                    >
                                      {isUploading ? (
                                        <>
                                          <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                                          <span>Mengunggah Berkas...</span>
                                        </>
                                      ) : (
                                        <>
                                          <UploadCloud className="w-4 h-4 text-[#C5A059]" />
                                          <span>
                                            Pilih Berkas (
                                            {field.allowedFileTypes === "both"
                                              ? "PDF atau Foto JPG/PNG"
                                              : field.allowedFileTypes === "pdf"
                                              ? "Dokumen PDF"
                                              : "Foto / Gambar"}
                                            )
                                          </span>
                                        </>
                                      )}
                                    </label>
                                    <p className="text-[11px] opacity-70 mt-1.5">
                                      {field.helperText || "Format PDF atau Foto, ukuran maksimal 5 MB"}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                            {field.type === "text" && (
                              <input
                                type="text"
                                required={field.required}
                                value={answer || ""}
                                onChange={(e) =>
                                  setCustomAnswers({ ...customAnswers, [field.id]: e.target.value })
                                }
                                placeholder={field.placeholder || "Jawaban singkat..."}
                                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                              />
                            )}
                            {field.type === "number" && (
                              <input
                                type="number"
                                required={field.required}
                                value={answer || ""}
                                onChange={(e) =>
                                  setCustomAnswers({ ...customAnswers, [field.id]: e.target.value })
                                }
                                placeholder={field.placeholder || "0"}
                                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                              />
                            )}
                            {field.type === "textarea" && (
                              <textarea
                                rows={3}
                                required={field.required}
                                value={answer || ""}
                                onChange={(e) =>
                                  setCustomAnswers({ ...customAnswers, [field.id]: e.target.value })
                                }
                                placeholder={field.placeholder || "Tuliskan keterangan..."}
                                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] text-[#1E242B]"
                              />
                            )}
                            {field.type === "select" && (
                              <select
                                required={field.required}
                                value={answer || ""}
                                onChange={(e) =>
                                  setCustomAnswers({ ...customAnswers, [field.id]: e.target.value })
                                }
                                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#E5E2DC] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] font-medium text-[#1E242B]"
                              >
                                <option value="">-- Pilih Salah Satu --</option>
                                {field.options?.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            )}
                            {field.type === "radio" && (
                              <div className="space-y-1.5 pt-1">
                                {field.options?.map((opt) => (
                                  <label
                                    key={opt}
                                    className="flex items-center gap-2.5 cursor-pointer text-xs font-medium p-2 rounded-lg bg-white/70 border border-[#E5E2DC] hover:border-[#C5A059] text-[#1E242B]"
                                  >
                                    <input
                                      type="radio"
                                      name={field.id}
                                      value={opt}
                                      checked={answer === opt}
                                      onChange={() =>
                                        setCustomAnswers({ ...customAnswers, [field.id]: opt })
                                      }
                                      className="accent-[#0F3D2E] w-4 h-4 cursor-pointer"
                                    />
                                    <span>{opt}</span>
                                  </label>
                                ))}
                              </div>
                            )}
                            {field.type === "checkbox" && (
                              <div className="space-y-1.5 pt-1">
                                {field.options?.map((opt) => {
                                  const currentArr = Array.isArray(answer) ? answer : [];
                                  const isChecked = currentArr.includes(opt);
                                  return (
                                    <label
                                      key={opt}
                                      className="flex items-center gap-2.5 cursor-pointer text-xs font-medium p-2 rounded-lg bg-white/70 border border-[#E5E2DC] hover:border-[#C5A059] text-[#1E242B]"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            setCustomAnswers({
                                              ...customAnswers,
                                              [field.id]: [...currentArr, opt],
                                            });
                                          } else {
                                            setCustomAnswers({
                                              ...customAnswers,
                                              [field.id]: currentArr.filter((x: string) => x !== opt),
                                            });
                                          }
                                        }}
                                        className="accent-[#0F3D2E] w-4 h-4 cursor-pointer rounded"
                                      />
                                      <span>{opt}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            )}

                            {field.helperText && field.type !== "file" && (
                              <p className="text-[11px] opacity-70">{field.helperText}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {formDesign.noticeText && (
                  <div className="p-3.5 rounded-lg bg-black/5 border border-black/10 text-xs opacity-85">
                    {formDesign.noticeText}
                  </div>
                )}

                <div className="pt-2 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] opacity-80">
                    Biaya pendaftaran:{" "}
                    <strong>{settings.ppdb.registrationFee}</strong>
                  </span>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg !text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-50 min-h-[44px] cursor-pointer"
                    style={{
                      backgroundColor: formDesign.submitButtonColor || "#0F3D2E",
                    }}
                  >
                    {formLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin !text-white" />
                        <span className="!text-white font-bold">Mengirim Data Formulir...</span>
                      </>
                    ) : (
                      <>
                        <span className="!text-white font-bold">
                          {formDesign.submitButtonText || "Kirim Formulir Pendaftaran"}
                        </span>
                        <Send className="w-4 h-4 text-[#C5A059]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
          </ScrollReveal>
        )}
        {activeTab === "check" && (
          <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
            <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-6 sm:p-8 space-y-4">
              <div>
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  Cek Status Verifikasi Pendaftaran
                </h3>
                <p className="text-xs text-[#55606D]">
                  Masukkan Nomor Registrasi (contoh: PPDB-2026-0148) atau 10 digit NISN santri.
                </p>
              </div>

              <form onSubmit={handleCheckStatus} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ketik No. Registrasi atau NISN..."
                  className="flex-1 px-4 py-2.5 rounded bg-white border border-[#E5E2DC] text-sm focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
                />
                <button
                  type="submit"
                  disabled={checkLoading}
                  className="px-6 py-2.5 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] flex items-center justify-center gap-2 min-h-[44px]"
                >
                  {checkLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                  ) : (
                    <Search className="w-4 h-4 text-[#C5A059]" />
                  )}
                  <span>Cari Berkas</span>
                </button>
              </form>
            </div>

            {/* State 1: Loading State */}
            {checkLoading && (
              <div className="bg-white p-8 rounded-lg border border-[#E5E2DC] text-center space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-[#C5A059] mx-auto" />
                <p className="text-sm font-semibold text-[#0F3D2E]">
                  Memeriksa database pendaftaran MA Ihya&apos; As-Sunnah...
                </p>
              </div>
            )}

            {/* State 2: Error / Not Found State */}
            {!checkLoading && checkError && (
              <div className="bg-white p-8 rounded-lg border border-rose-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-200">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-[#1E242B]">
                  Pendaftaran Tidak Ditemukan
                </h4>
                <p className="text-xs text-[#55606D] max-w-md mx-auto">
                  {checkError}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab("form")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-semibold text-white bg-[#0F3D2E] hover:bg-[#0A291E]"
                  >
                    Buka Formulir Pendaftaran Baru
                  </button>
                </div>
              </div>
            )}

            {/* State 3: Found Result State */}
            {!checkLoading && checkResult && (
              <div className="bg-white rounded-lg border border-[#E5E2DC] overflow-hidden shadow-sm space-y-6 p-6 sm:p-8 animate-in fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E2DC]">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#55606D]">
                      {checkResult.registrationNumber}
                    </span>
                    <h4 className="text-xl font-bold font-editorial text-[#0F3D2E]">
                      {checkResult.fullName}
                    </h4>
                  </div>

                  {(() => {
                    const badge = getStatusBadge(checkResult.status);
                    const IconBadge = badge.icon;
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badge.bg}`}
                      >
                        <IconBadge className="w-3.5 h-3.5" />
                        <span>{badge.label}</span>
                      </span>
                    );
                  })()}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC] space-y-1">
                    <span className="text-[#55606D] block">Nomor Induk Siswa Nasional (NISN):</span>
                    <span className="font-bold text-[#1E242B] font-mono text-sm">{checkResult.nisn}</span>
                  </div>
                  <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC] space-y-1">
                    <span className="text-[#55606D] block">Pilihan Peminatan Program:</span>
                    <span className="font-bold text-[#0F3D2E]">{checkResult.programChoice}</span>
                  </div>
                  <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC] space-y-1">
                    <span className="text-[#55606D] block">Asal Sekolah:</span>
                    <span className="font-semibold text-[#1E242B]">{checkResult.originSchool}</span>
                  </div>
                  <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC] space-y-1">
                    <span className="text-[#55606D] block">Orang Tua / Wali:</span>
                    <span className="font-semibold text-[#1E242B]">
                      {checkResult.parentName} ({checkResult.parentPhone})
                    </span>
                  </div>
                </div>

                {/* Catatan Verifikator Panitia */}
                <div className="bg-[#FAF9F6] p-4 rounded-lg border border-[#E5E2DC] space-y-1">
                  <span className="text-xs font-bold text-[#0F3D2E] block">
                    Catatan Tim Verifikasi PPDB:
                  </span>
                  <p className="text-xs text-[#55606D] italic">
                    &ldquo;{checkResult.adminNotes || "Berkas sedang dalam antrean verifikasi petugas."}&rdquo;
                  </p>
                  {checkResult.verifiedBy && (
                    <span className="text-[10px] text-[#55606D] block pt-1">
                      Diverifikasi oleh: {checkResult.verifiedBy}
                    </span>
                  )}
                </div>

                <div className="pt-2 border-t border-[#E5E2DC] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#55606D]">
                    Terdaftar pada: {checkResult.submittedAt} WIB
                  </span>
                  <a
                    href={`https://wa.me/${settings.contact.whatsapp.replace(/[^0-9]/g, "")}?text=Assalamu%27alaikum%20Panitia%20PPDB%2C%20saya%20ingin%20konfirmasi%20pendaftaran%20${checkResult.registrationNumber}%20atas%20nama%20${encodeURIComponent(checkResult.fullName)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white font-semibold hover:bg-[#0A291E]"
                  >
                    <span>Konfirmasi ke Panitia via WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </a>
                </div>
              </div>
            )}

            {/* State 4: Initial Empty State */}
            {!checkLoading && !checkResult && !checkError && !hasSearched && (
              <div className="bg-white p-8 rounded-lg border border-[#E5E2DC] text-center space-y-2">
                <Search className="w-8 h-8 text-[#C5A059] mx-auto opacity-70" />
                <h4 className="text-sm font-bold text-[#1E242B]">
                  Lacak Progres Berkas Anda
                </h4>
                <p className="text-xs text-[#55606D] max-w-sm mx-auto">
                  Silakan ketik nomor registrasi atau NISN di atas untuk melihat status kelulusan berkas administrasi.
                </p>
              </div>
            )}
          </div>
        )}
        {activeTab === "info" && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FAF9F6] p-6 rounded-lg border border-[#E5E2DC] space-y-2 card-lift">
                <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider block">
                  Informasi Gelombang
                </span>
                <h4 className="text-base font-bold font-editorial text-[#0F3D2E]">
                  {settings.ppdb.currentWave}
                </h4>
                <p className="text-xs text-[#55606D]">
                  Masa pendaftaran: {settings.ppdb.startDate} sampai {settings.ppdb.endDate}.
                </p>
              </div>

              <div className="bg-[#FAF9F6] p-6 rounded-lg border border-[#E5E2DC] space-y-2">
                <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider block">
                  Infaq Pendaftaran
                </span>
                <h4 className="text-base font-bold font-editorial text-[#0F3D2E]">
                  {settings.ppdb.registrationFee}
                </h4>
                <p className="text-xs text-[#55606D]">
                  Biaya administrasi, tes baca Al-Qur&apos;an, dan tes peminatan akademik.
                </p>
              </div>

              <div className="bg-[#FAF9F6] p-6 rounded-lg border border-[#E5E2DC] space-y-2">
                <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider block">
                  Kuota Penerimaan
                </span>
                <h4 className="text-base font-bold font-editorial text-[#0F3D2E]">
                  {settings.ppdb.quota} Santri Baru
                </h4>
                <p className="text-xs text-[#55606D]">
                  Terbagi untuk santri asrama putra dan asrama putri.
                </p>
              </div>
            </div>

            {/* Tahapan Alur */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-[#E5E2DC] space-y-6">
              <h4 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                Empat Tahap Alur Pendaftaran Santri Baru
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-4 rounded bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                  <span className="w-6 h-6 rounded-full bg-[#0F3D2E] text-white font-bold flex items-center justify-center text-xs">
                    1
                  </span>
                  <h5 className="font-bold text-[#0F3D2E] text-sm">Pendaftaran Online</h5>
                  <p className="text-[#55606D]">
                    Mengisi formulir biodata lengkap dan mencatat Nomor Registrasi unik.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                  <span className="w-6 h-6 rounded-full bg-[#0F3D2E] text-white font-bold flex items-center justify-center text-xs">
                    2
                  </span>
                  <h5 className="font-bold text-[#0F3D2E] text-sm">Verifikasi Berkas</h5>
                  <p className="text-[#55606D]">
                    Panitia memeriksa validitas NISN, data asal sekolah, serta kelengkapan dokumen.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                  <span className="w-6 h-6 rounded-full bg-[#0F3D2E] text-white font-bold flex items-center justify-center text-xs">
                    3
                  </span>
                  <h5 className="font-bold text-[#0F3D2E] text-sm">Tes Seleksi &amp; Wawancara</h5>
                  <p className="text-[#55606D]">
                    Tes baca Al-Qur&apos;an, tes kemampuan dasar, dan wawancara komitmen wali santri.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                  <span className="w-6 h-6 rounded-full bg-[#0F3D2E] text-white font-bold flex items-center justify-center text-xs">
                    4
                  </span>
                  <h5 className="font-bold text-[#0F3D2E] text-sm">Pengumuman &amp; Daftar Ulang</h5>
                  <p className="text-[#55606D]">
                    Pengumuman kelulusan resmi dan penyelesaian administrasi seragam serta asrama.
                  </p>
                </div>
              </div>

              <div className="pt-2 text-center">
                <button
                  onClick={() => setActiveTab("form")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#0F3D2E] text-white text-xs sm:text-sm font-semibold hover:bg-[#0A291E] min-h-[44px]"
                >
                  <span>Mulai Pengisian Formulir Pendaftaran Sekarang</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
