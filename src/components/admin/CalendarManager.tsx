"use client";

import React, { useState, useRef } from "react";
import {
  Calendar,
  CalendarDays,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  MapPin,
  Clock,
  Download,
  UploadCloud,
  Link as LinkIcon,
  FileText,
  AlertCircle,
  Info,
} from "lucide-react";
import { Agenda, AdminUser, SiteSettings } from "@/lib/db";

interface CalendarManagerProps {
  currentUser: AdminUser;
  agendas: Agenda[];
  settings: SiteSettings;
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function CalendarManager({
  currentUser,
  agendas,
  settings,
  onReload,
  onNotify,
}: CalendarManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [filterSemester, setFilterSemester] = useState("Semua");
  const [editingAgenda, setEditingAgenda] = useState<Partial<Agenda> | null>(null);
  const [savingAgenda, setSavingAgenda] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState<Agenda["category"]>("Akademik");
  const [formSemester, setFormSemester] = useState<"Ganjil" | "Genap">("Ganjil");
  const [formAcademicYear, setFormAcademicYear] = useState("2026/2027");
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [pdfUploadError, setPdfUploadError] = useState<string | null>(null);
  const [pdfInputMode, setPdfInputMode] = useState<"link" | "upload">("upload");
  const pdfFileInputRef = useRef<HTMLInputElement>(null);
  const [cfgAcademicYear, setCfgAcademicYear] = useState(
    settings.academicCalendar?.academicYear || "2026/2027"
  );
  const [cfgActiveSemester, setCfgActiveSemester] = useState<"Ganjil" | "Genap" | "Semua">(
    settings.academicCalendar?.activeSemester || "Ganjil"
  );
  const [cfgDescription, setCfgDescription] = useState(
    settings.academicCalendar?.description ||
      "Kalender Akademik resmi MA Ihya' As-Sunnah Singkut. Memadukan kurikulum Kementerian Agama dengan kurikulum kepesantrenan terpadu."
  );
  const [cfgPdfUrl, setCfgPdfUrl] = useState(
    settings.academicCalendar?.pdfDownloadUrl || "/docs/kalender-akademik-ma-ihya-2026-2027.pdf"
  );
  const [cfgPdfName, setCfgPdfName] = useState(
    settings.academicCalendar?.pdfFileName || "Kalender_Akademik_MA_Ihya_As-Sunnah_2026_2027.pdf"
  );
  const [cfgNotice, setCfgNotice] = useState(
    settings.academicCalendar?.notice ||
      "Jadwal kegiatan dapat mengalami penyesuaian mengikuti arahan resmi Kanwil Kementerian Agama Provinsi Jambi dan ketetapan musyawarah dewan asatidz madrasah."
  );
  const filteredAgendas = agendas.filter((item) => {
    if (filterCategory !== "Semua" && item.category !== filterCategory) return false;
    if (filterSemester !== "Semua" && item.semester !== filterSemester) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description?.toLowerCase().includes(q) ?? false;
      const matchLoc = item.location?.toLowerCase().includes(q) ?? false;
      const matchDate = (item.startDate + " " + (item.endDate || "")).toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchLoc && !matchDate) return false;
    }
    return true;
  });

  const openEditor = (item?: Agenda) => {
    if (item) {
      setEditingAgenda(item);
      setFormTitle(item.title);
      setFormCategory(item.category);
      setFormSemester(item.semester || "Ganjil");
      setFormAcademicYear(item.academicYear || "2026/2027");
      setFormStartDate(item.startDate);
      setFormEndDate(item.endDate || "");
      setFormLocation(item.location || "");
      setFormDescription(item.description || "");
    } else {
      setEditingAgenda({ id: "" });
      setFormTitle("");
      setFormCategory("Akademik");
      setFormSemester("Ganjil");
      setFormAcademicYear("2026/2027");
      setFormStartDate("");
      setFormEndDate("");
      setFormLocation("Masjid Jami' Kampus");
      setFormDescription("");
    }
  };

  const closeEditor = () => {
    setEditingAgenda(null);
  };

  const handleSaveAgenda = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formStartDate.trim()) {
      alert("Nama kegiatan dan tanggal mulai wajib diisi.");
      return;
    }

    setSavingAgenda(true);
    try {
      const payload = {
        action: "save_item",
        section: "agendas",
        userEmail: currentUser.email,
        userRole: currentUser.role,
        item: {
          id: editingAgenda?.id || `agenda-${Date.now()}`,
          title: formTitle.trim(),
          category: formCategory,
          semester: formSemester,
          academicYear: formAcademicYear.trim() || "2026/2027",
          startDate: formStartDate.trim(),
          endDate: formEndDate.trim() || undefined,
          location: formLocation.trim() || "Kampus MA Ihya' As-Sunnah",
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
        onNotify(`Agenda '${formTitle}' berhasil disimpan.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan agenda.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setSavingAgenda(false);
    }
  };

  const handleDeleteAgenda = async (id: string, title: string) => {
    if (!confirm(`Hapus agenda '${title}' dari kalender akademik?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "agendas",
          id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Agenda '${title}' berhasil dihapus.`);
        onReload();
      } else {
        alert(json.message || "Gagal menghapus agenda.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan saat menghapus.");
    } finally {
      setDeletingId(null);
    }
  };
  const handlePdfUpload = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setPdfUploadError("Hanya berkas berformat PDF (.pdf) yang diperbolehkan.");
      return;
    }

    const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
    if (file.size > MAX_SIZE) {
      setPdfUploadError(
        `Ukuran berkas (${(file.size / (1024 * 1024)).toFixed(2)} MB) melebihi batas 5 MB.`
      );
      return;
    }

    setUploadingPdf(true);
    setPdfUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (json.success && json.url) {
        setCfgPdfUrl(json.url);
        setCfgPdfName(file.name);
        onNotify(`Berkas PDF '${file.name}' berhasil diunggah.`);
      } else {
        setPdfUploadError(json.message || "Gagal mengunggah berkas PDF.");
      }
    } catch {
      setPdfUploadError("Terjadi kesalahan jaringan saat mengunggah berkas.");
    } finally {
      setUploadingPdf(false);
    }
  };
  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);

    try {
      const payload = {
        userEmail: currentUser.email,
        userRole: currentUser.role,
        settings: {
          academicCalendar: {
            academicYear: cfgAcademicYear.trim() || "2026/2027",
            activeSemester: cfgActiveSemester,
            description: cfgDescription.trim(),
            pdfDownloadUrl: cfgPdfUrl.trim(),
            pdfFileName: cfgPdfName.trim(),
            notice: cfgNotice.trim(),
          },
        },
      };

      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify("Pengaturan Kalender Akademik berhasil disimpan.");
        setShowConfigModal(false);
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan pengaturan kalender.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan saat menyimpan.");
    } finally {
      setSavingConfig(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border border-[#E5E2DC] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded bg-[#0F3D2E] text-[#C5A059]">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold font-sans text-[#0F3D2E]">
              Kelola Kalender Akademik &amp; Agenda Pesantren
            </h2>
          </div>
          <p className="text-xs text-[#55606D]">
            Atur jadwal kegiatan madrasah, ujian semester, libur kepulangan santri, dan berkas PDF kalender resmi TA {settings.academicCalendar?.academicYear || "2026/2027"}.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowConfigModal(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#0F3D2E] text-xs font-semibold hover:border-[#C5A059] transition-all min-h-[44px]"
          >
            <FileText className="w-4 h-4 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
            <span>Pengaturan Dokumen &amp; Semester</span>
          </button>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] shadow-sm transition-all min-h-[44px]"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
            <span>Tambah Agenda Baru</span>
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-[#E5E2DC] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-0.5 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-xs">
            {["Semua", "Ganjil", "Genap"].map((sem) => (
              <button
                type="button"
                key={sem}
                onClick={() => setFilterSemester(sem)}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all min-h-[34px] ${
                  filterSemester === sem
                    ? "bg-[#0F3D2E] text-white"
                    : "text-[#55606D] hover:text-[#0F3D2E]"
                }`}
              >
                {sem === "Semua" ? "Semua Semester" : `Sem. ${sem}`}
              </button>
            ))}
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-1.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] font-semibold text-[#1E242B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] min-h-[38px]"
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Akademik">Akademik &amp; KBM</option>
            <option value="Ujian">Ujian &amp; Evaluasi</option>
            <option value="Kepesantrenan">Kepesantrenan</option>
            <option value="PPDB">PPDB Santri</option>
            <option value="Libur">Libur Santri</option>
          </select>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kegiatan, tanggal..."
            className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] min-h-[44px]"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E2DC] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-[#E5E2DC]">
            <thead className="bg-[#FAF9F6] text-[#0F3D2E] font-bold">
              <tr>
                <th className="px-4 py-3 w-12 text-center">No</th>
                <th className="px-4 py-3 w-48">Tanggal &amp; Rentang</th>
                <th className="px-4 py-3">Nama Agenda / Kegiatan</th>
                <th className="px-4 py-3 w-32">Kategori</th>
                <th className="px-4 py-3 w-28">Semester</th>
                <th className="px-4 py-3 w-44">Lokasi</th>
                <th className="px-4 py-3 w-28 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E2DC] text-[#1E242B]">
              {filteredAgendas.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[#55606D]">
                    Belum ada agenda yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredAgendas.map((agenda, idx) => (
                  <tr key={agenda.id} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="px-4 py-3 text-center text-[#55606D] font-mono">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#0F3D2E] whitespace-nowrap">
                      {agenda.startDate}
                      {agenda.endDate ? ` s.d. ${agenda.endDate}` : ""}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-bold block text-sm">{agenda.title}</span>
                      {agenda.description && (
                        <span className="text-[11px] text-[#55606D] block mt-0.5 line-clamp-1">
                          {agenda.description}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {agenda.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#55606D]">
                      {agenda.semester ? `Semester ${agenda.semester}` : "-"}
                    </td>
                    <td className="px-4 py-3 text-[#55606D]">
                      {agenda.location || "Kampus MA"}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditor(agenda)}
                          className="p-1.5 rounded hover:bg-[#FAF9F6] text-[#0F3D2E] hover:text-[#C5A059] transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                          title="Edit agenda"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === agenda.id}
                          onClick={() => handleDeleteAgenda(agenda.id, agenda.title)}
                          className="p-1.5 rounded hover:bg-rose-50 text-rose-600 hover:text-rose-700 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                          title="Hapus agenda"
                        >
                          {deletingId === agenda.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editingAgenda && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-[#E5E2DC] shadow-2xl max-w-lg w-full p-6 space-y-5 animate-scale-up my-8">
            <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {editingAgenda.id ? "Edit Agenda Kalender" : "Tambah Agenda Baru"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                className="p-1.5 rounded-lg text-[#55606D] hover:bg-[#FAF9F6] min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAgenda} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Nama Agenda / Kegiatan *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Penilaian Akhir Semester (PAS) Ganjil"
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori Agenda
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as Agenda["category"])}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                  >
                    <option value="Akademik">Akademik &amp; KBM</option>
                    <option value="Ujian">Ujian &amp; Evaluasi</option>
                    <option value="Kepesantrenan">Kepesantrenan</option>
                    <option value="Hari Besar Islam">Hari Besar Islam</option>
                    <option value="PPDB">PPDB Santri</option>
                    <option value="Libur">Libur Santri</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Semester
                  </label>
                  <select
                    value={formSemester}
                    onChange={(e) => setFormSemester(e.target.value as "Ganjil" | "Genap")}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                  >
                    <option value="Ganjil">Semester Ganjil</option>
                    <option value="Genap">Semester Genap</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Tanggal Mulai *
                  </label>
                  <input
                    type="text"
                    required
                    value={formStartDate}
                    onChange={(e) => setFormStartDate(e.target.value)}
                    placeholder="Contoh: 1 Desember 2026"
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Tanggal Selesai (Opsional)
                  </label>
                  <input
                    type="text"
                    value={formEndDate}
                    onChange={(e) => setFormEndDate(e.target.value)}
                    placeholder="Contoh: 12 Desember 2026"
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Lokasi Pelaksanaan
                </label>
                <input
                  type="text"
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  placeholder="Contoh: Gedung Belajar Ibnu Sina & Ruang CBT"
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Deskripsi / Keterangan Kegiatan
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Tuliskan keterangan detail kegiatan untuk wali santri..."
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>

              <div className="pt-3 border-t border-[#E5E2DC] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="px-4 py-2 rounded text-xs font-semibold text-[#55606D] hover:bg-[#FAF9F6] min-h-[44px]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingAgenda}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] min-h-[44px]"
                >
                  {savingAgenda ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  )}
                  <span>Simpan Agenda</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showConfigModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-[#E5E2DC] shadow-2xl max-w-lg w-full p-6 space-y-5 animate-scale-up my-8">
            <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  Pengaturan Dokumen &amp; Info Kalender
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="p-1.5 rounded-lg text-[#55606D] hover:bg-[#FAF9F6] min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveConfig} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Tahun Ajaran Aktif
                  </label>
                  <input
                    type="text"
                    required
                    value={cfgAcademicYear}
                    onChange={(e) => setCfgAcademicYear(e.target.value)}
                    placeholder="Contoh: 2026/2027"
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Semester Aktif
                  </label>
                  <select
                    value={cfgActiveSemester}
                    onChange={(e) => setCfgActiveSemester(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                  >
                    <option value="Ganjil">Semester Ganjil</option>
                    <option value="Genap">Semester Genap</option>
                    <option value="Semua">Semua Semester</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Deskripsi Singkat Kalender
                </label>
                <textarea
                  rows={2}
                  value={cfgDescription}
                  onChange={(e) => setCfgDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>

              <div className="space-y-2 p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E242B]">
                    Berkas PDF Kalender Akademik Resmi
                  </span>
                  <div className="flex items-center gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPdfInputMode("upload")}
                      className={`px-2.5 py-1 rounded font-semibold transition-all ${
                        pdfInputMode === "upload"
                          ? "bg-[#0F3D2E] text-white"
                          : "bg-white text-[#55606D] border border-[#E5E2DC]"
                      }`}
                    >
                      Unggah File
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdfInputMode("link")}
                      className={`px-2.5 py-1 rounded font-semibold transition-all ${
                        pdfInputMode === "link"
                          ? "bg-[#0F3D2E] text-white"
                          : "bg-white text-[#55606D] border border-[#E5E2DC]"
                      }`}
                    >
                      Tautan URL
                    </button>
                  </div>
                </div>

                {pdfInputMode === "upload" ? (
                  <div className="space-y-2 pt-1">
                    <input
                      ref={pdfFileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handlePdfUpload(file);
                      }}
                      className="hidden"
                    />

                    <div
                      onClick={() => pdfFileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#C5A059]/50 hover:border-[#C5A059] bg-white p-4 rounded-lg text-center cursor-pointer transition-colors space-y-1"
                    >
                      <UploadCloud className="w-6 h-6 text-[#C5A059] mx-auto" />
                      <span className="text-xs font-bold text-[#0F3D2E] block">
                        {uploadingPdf
                          ? "Sedang mengunggah berkas PDF..."
                          : "Klik untuk memilih berkas PDF dari komputer"}
                      </span>
                      <span className="text-[10px] text-[#55606D] block">
                        Format: .PDF (Maksimal 5 MB)
                      </span>
                    </div>

                    {pdfUploadError && (
                      <p className="text-[11px] text-rose-600 font-medium">
                        {pdfUploadError}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1 pt-1">
                    <input
                      type="text"
                      value={cfgPdfUrl}
                      onChange={(e) => setCfgPdfUrl(e.target.value)}
                      placeholder="https://... atau /docs/kalender.pdf"
                      className="w-full px-3 py-2 text-xs rounded bg-white border border-[#E5E2DC] font-mono focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                    />
                  </div>
                )}
                {cfgPdfUrl && (
                  <div className="flex items-center justify-between text-[11px] text-[#0F3D2E] bg-white p-2 rounded border border-[#E5E2DC]">
                    <span className="truncate max-w-[280px]">
                      Tautan Aktif: <strong>{cfgPdfUrl}</strong>
                    </span>
                    <a
                      href={cfgPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F3D2E] hover:text-[#85641F] dark:text-[#C5A059] hover:underline font-bold shrink-0 ml-2"
                    >
                      Uji Buka
                    </a>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Catatan Resmi / Pengumuman untuk Wali Santri
                </label>
                <textarea
                  rows={2}
                  value={cfgNotice}
                  onChange={(e) => setCfgNotice(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>

              <div className="pt-3 border-t border-[#E5E2DC] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfigModal(false)}
                  className="px-4 py-2 rounded text-xs font-semibold text-[#55606D] hover:bg-[#FAF9F6] min-h-[44px]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingConfig}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded bg-[#0F3D2E] text-white text-xs font-semibold hover:bg-[#0A291E] min-h-[44px]"
                >
                  {savingConfig ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  )}
                  <span>Simpan Pengaturan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
