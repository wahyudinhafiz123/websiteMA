"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Building2,
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Loader2,
  Users,
  ChevronDown,
  ChevronUp,
  BarChart3,
  CalendarCheck,
  Save,
} from "lucide-react";
import { FacilityItem, AdminUser, SiteSettings } from "@/lib/db";
import ImageUploader from "@/components/admin/ImageUploader";

interface FacilityManagerProps {
  currentUser: AdminUser;
  facilities: FacilityItem[];
  facilityMetrics?: SiteSettings["facilityMetrics"];
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function FacilityManager({
  currentUser,
  facilities = [],
  facilityMetrics,
  onReload,
  onNotify,
}: FacilityManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<Partial<FacilityItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Metrik Sorotan Fasilitas (Gambar 2: 4 Kartu Angka & Fakta di atas Fasilitas)
  const [metricsOpen, setMetricsOpen] = useState(false);
  const [metricsSaving, setMetricsSaving] = useState(false);

  const [areaLabel, setAreaLabel] = useState(facilityMetrics?.areaLabel || "Luas Area Terpadu");
  const [areaValue, setAreaValue] = useState(facilityMetrics?.areaValue || "2.4 Hektar");
  const [areaDesc, setAreaDesc] = useState(facilityMetrics?.areaDesc || "Kawasan hijau asri & kondusif");

  const [mosqueLabel, setMosqueLabel] = useState(facilityMetrics?.mosqueLabel || "Kapasitas Masjid");
  const [mosqueValue, setMosqueValue] = useState(facilityMetrics?.mosqueValue || "1.000 Jamaah");
  const [mosqueDesc, setMosqueDesc] = useState(facilityMetrics?.mosqueDesc || "Masjid Jami dua lantai");

  const [dormLabel, setDormLabel] = useState(facilityMetrics?.dormLabel || "Daya Tampung Asrama");
  const [dormValue, setDormValue] = useState(facilityMetrics?.dormValue || "480 Santri");
  const [dormDesc, setDormDesc] = useState(facilityMetrics?.dormDesc || "Kamar tidur bertingkat & lemari");

  const [labLabel, setLabLabel] = useState(facilityMetrics?.labLabel || "Laboratorium & CBT");
  const [labValue, setLabValue] = useState(facilityMetrics?.labValue || "100% Siap");
  const [labDesc, setLabDesc] = useState(facilityMetrics?.labDesc || "Lab sains dan komputer terstandar");

  const [surveyButtonText, setSurveyButtonText] = useState(facilityMetrics?.surveyButtonText || "Jadwalkan Kunjungan Kampus");
  const [surveyWhatsappUrl, setSurveyWhatsappUrl] = useState(
    facilityMetrics?.surveyWhatsappUrl ||
      "https://wa.me/6282281938883?text=Bismillah,%20saya%20ingin%20jadwalkan%20kunjungan%20dan%20survei%20fasilitas%20kampus%20MA%20Ihya%20As-Sunnah%20Singkut."
  );

  useEffect(() => {
    if (facilityMetrics) {
      setAreaLabel(facilityMetrics.areaLabel || "Luas Area Terpadu");
      setAreaValue(facilityMetrics.areaValue || "2.4 Hektar");
      setAreaDesc(facilityMetrics.areaDesc || "Kawasan hijau asri & kondusif");

      setMosqueLabel(facilityMetrics.mosqueLabel || "Kapasitas Masjid");
      setMosqueValue(facilityMetrics.mosqueValue || "1.000 Jamaah");
      setMosqueDesc(facilityMetrics.mosqueDesc || "Masjid Jami dua lantai");

      setDormLabel(facilityMetrics.dormLabel || "Daya Tampung Asrama");
      setDormValue(facilityMetrics.dormValue || "480 Santri");
      setDormDesc(facilityMetrics.dormDesc || "Kamar tidur bertingkat & lemari");

      setLabLabel(facilityMetrics.labLabel || "Laboratorium & CBT");
      setLabValue(facilityMetrics.labValue || "100% Siap");
      setLabDesc(facilityMetrics.labDesc || "Lab sains dan komputer terstandar");

      if (facilityMetrics.surveyButtonText) setSurveyButtonText(facilityMetrics.surveyButtonText);
      if (facilityMetrics.surveyWhatsappUrl) setSurveyWhatsappUrl(facilityMetrics.surveyWhatsappUrl);
    }
  }, [facilityMetrics]);

  const handleSaveMetrics = async (e: React.FormEvent) => {
    e.preventDefault();
    setMetricsSaving(true);
    try {
      const payload = {
        action: "update_section",
        section: "settings",
        userEmail: currentUser?.email || "admin@maihya.sch.id",
        userRole: currentUser?.role || "super_admin",
        data: {
          facilityMetrics: {
            areaLabel: areaLabel.trim(),
            areaValue: areaValue.trim(),
            areaDesc: areaDesc.trim(),
            mosqueLabel: mosqueLabel.trim(),
            mosqueValue: mosqueValue.trim(),
            mosqueDesc: mosqueDesc.trim(),
            dormLabel: dormLabel.trim(),
            dormValue: dormValue.trim(),
            dormDesc: dormDesc.trim(),
            labLabel: labLabel.trim(),
            labValue: labValue.trim(),
            labDesc: labDesc.trim(),
            surveyButtonText: surveyButtonText.trim(),
            surveyWhatsappUrl: surveyWhatsappUrl.trim(),
          },
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify("4 Metrik Sorotan Fasilitas Kampus berhasil disimpan.");
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan metrik fasilitas.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat menyimpan metrik fasilitas.");
    } finally {
      setMetricsSaving(false);
    }
  };

  // Form states
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Ibadah");
  const [formCapacity, setFormCapacity] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formFeatures, setFormFeatures] = useState("");

  const openEditor = (item?: FacilityItem) => {
    if (item) {
      setEditingItem(item);
      setFormName(item.name || "");
      setFormCategory(item.category || "Ibadah");
      setFormCapacity(item.capacity || "");
      setFormDescription(item.description || "");
      setFormImageUrl(item.imageUrl || "");
      setFormFeatures(Array.isArray(item.features) ? item.features.join("\n") : "");
    } else {
      setEditingItem({ id: "" });
      setFormName("");
      setFormCategory("Ibadah");
      setFormCapacity("Kapasitas 1.000 Jama'ah");
      setFormDescription("");
      setFormImageUrl("https://images.unsplash.com/photo-1757314026273-8218e3bb11f0?auto=format&fit=crop&w=800&q=80");
      setFormFeatures("Spesifikasi standar pesantren\nLingkungan bersih dan terawat\nPendingin dan sound system jernih");
    }
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert("Nama fasilitas wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const featuresArray = formFeatures
        .split("\n")
        .map((f) => f.trim())
        .filter((f) => f.length > 0);

      const payload = {
        action: "save_item",
        section: "facilities",
        userEmail: currentUser?.email || "admin@maihya.sch.id",
        userRole: currentUser?.role || "super_admin",
        item: {
          id: editingItem?.id || `fac-${Date.now()}`,
          name: formName.trim(),
          category: formCategory.trim(),
          capacity: formCapacity.trim() || undefined,
          description: formDescription.trim(),
          imageUrl: formImageUrl.trim(),
          features: featuresArray,
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Fasilitas '${formName}' berhasil disimpan ke basis data.`);
        closeEditor();
        onReload();
      } else {
        alert(json.message || "Gagal menyimpan fasilitas.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus fasilitas '${name}'?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "facilities",
          id,
          userEmail: currentUser?.email || "admin@maihya.sch.id",
          userRole: currentUser?.role || "super_admin",
        }),
      });

      const json = await res.json();
      if (json.success) {
        onNotify(`Fasilitas '${name}' berhasil dihapus.`);
        onReload();
      } else {
        alert(json.message || "Gagal menghapus fasilitas.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setDeletingId(null);
    }
  };

  const safeFacilities = Array.isArray(facilities) ? facilities : [];

  const filteredFacilities = safeFacilities.filter((fac) => {
    const q = searchQuery.toLowerCase();
    const nameMatch = (fac.name || "").toLowerCase().includes(q);
    const catMatch = (fac.category || "").toLowerCase().includes(q);
    const descMatch = (fac.description || "").toLowerCase().includes(q);
    const featMatch = Array.isArray(fac.features) && fac.features.some((f) => (f || "").toLowerCase().includes(q));
    return nameMatch || catMatch || descMatch || featMatch;
  });

  return (
    <div className="space-y-6">
      {/* 4 Metrik Sorotan Fasilitas (Gambar 2: Luas Area, Kapasitas Masjid, Daya Tampung Asrama, Lab CBT) */}
      <div className="bg-white p-5 rounded-xl border border-[#E5E2DC] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E2DC]/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#153E75]">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold font-sans text-[#153E75]">
                4 Metrik Sorotan &amp; Ringkasan Fasilitas (Gambar 2)
              </h3>
              <p className="text-[11px] text-[#55606D]">
                Atur 4 kartu angka fakta kampus (Luas Area, Kapasitas Masjid, Daya Tampung, Lab) dan tombol survei
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMetricsOpen(!metricsOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors shrink-0 min-h-[36px]"
          >
            {metricsOpen ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Tutup Form Metrik</span>
              </>
            ) : (
              <>
                <Edit className="w-3.5 h-3.5 text-[#153E75]" />
                <span>Ubah 4 Metrik Sorotan</span>
              </>
            )}
          </button>
        </div>

        {/* Live Preview of 4 Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-0.5">
            <span className="text-[10px] font-bold text-[#55606D] uppercase tracking-wider block truncate">
              {areaLabel}
            </span>
            <p className="text-xl font-bold font-sans text-[#153E75] truncate">{areaValue}</p>
            <p className="text-[10px] text-[#55606D] truncate">{areaDesc}</p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-0.5">
            <span className="text-[10px] font-bold text-[#55606D] uppercase tracking-wider block truncate">
              {mosqueLabel}
            </span>
            <p className="text-xl font-bold font-sans text-[#153E75] truncate">{mosqueValue}</p>
            <p className="text-[10px] text-[#55606D] truncate">{mosqueDesc}</p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-0.5">
            <span className="text-[10px] font-bold text-[#55606D] uppercase tracking-wider block truncate">
              {dormLabel}
            </span>
            <p className="text-xl font-bold font-sans text-[#153E75] truncate">{dormValue}</p>
            <p className="text-[10px] text-[#55606D] truncate">{dormDesc}</p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-0.5">
            <span className="text-[10px] font-bold text-[#55606D] uppercase tracking-wider block truncate">
              {labLabel}
            </span>
            <p className="text-xl font-bold font-sans text-[#153E75] truncate">{labValue}</p>
            <p className="text-[10px] text-[#55606D] truncate">{labDesc}</p>
          </div>
        </div>

        {/* Form Inputs (shown when metricsOpen is true) */}
        {metricsOpen && (
          <form onSubmit={handleSaveMetrics} className="pt-4 border-t border-[#E5E2DC]/80 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Metrik 1 */}
              <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                <span className="text-xs font-bold text-[#153E75] block">
                  Metrik 1 (Luas Area)
                </span>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Label Judul</label>
                  <input
                    type="text"
                    value={areaLabel}
                    onChange={(e) => setAreaLabel(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Angka / Nilai Sorotan</label>
                  <input
                    type="text"
                    value={areaValue}
                    onChange={(e) => setAreaValue(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Keterangan Singkat</label>
                  <input
                    type="text"
                    value={areaDesc}
                    onChange={(e) => setAreaDesc(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>

              {/* Metrik 2 */}
              <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                <span className="text-xs font-bold text-[#153E75] block">
                  Metrik 2 (Kapasitas Masjid)
                </span>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Label Judul</label>
                  <input
                    type="text"
                    value={mosqueLabel}
                    onChange={(e) => setMosqueLabel(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Angka / Nilai Sorotan</label>
                  <input
                    type="text"
                    value={mosqueValue}
                    onChange={(e) => setMosqueValue(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Keterangan Singkat</label>
                  <input
                    type="text"
                    value={mosqueDesc}
                    onChange={(e) => setMosqueDesc(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>

              {/* Metrik 3 */}
              <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                <span className="text-xs font-bold text-[#153E75] block">
                  Metrik 3 (Daya Tampung Asrama)
                </span>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Label Judul</label>
                  <input
                    type="text"
                    value={dormLabel}
                    onChange={(e) => setDormLabel(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Angka / Nilai Sorotan</label>
                  <input
                    type="text"
                    value={dormValue}
                    onChange={(e) => setDormValue(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Keterangan Singkat</label>
                  <input
                    type="text"
                    value={dormDesc}
                    onChange={(e) => setDormDesc(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>

              {/* Metrik 4 */}
              <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                <span className="text-xs font-bold text-[#153E75] block">
                  Metrik 4 (Laboratorium & CBT)
                </span>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Label Judul</label>
                  <input
                    type="text"
                    value={labLabel}
                    onChange={(e) => setLabLabel(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Angka / Nilai Sorotan</label>
                  <input
                    type="text"
                    value={labValue}
                    onChange={(e) => setLabValue(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-600 block">Keterangan Singkat</label>
                  <input
                    type="text"
                    value={labDesc}
                    onChange={(e) => setLabDesc(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Tombol Kunjungan WhatsApp */}
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-medium text-slate-600 block">Teks Tombol Kunjungan</label>
                <input
                  type="text"
                  value={surveyButtonText}
                  onChange={(e) => setSurveyButtonText(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-600 block">Tautan WhatsApp Survei</label>
                <input
                  type="text"
                  value={surveyWhatsappUrl}
                  onChange={(e) => setSurveyWhatsappUrl(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMetricsOpen(false)}
                className="px-3.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Tutup
              </button>
              <button
                type="submit"
                disabled={metricsSaving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-bold transition-all"
              >
                {metricsSaving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5 text-[#D4AF37]" />
                )}
                <span>Simpan 4 Metrik Fasilitas</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Header Toolbar */}
      <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-sans text-[#153E75]">
            Kelola Sarana &amp; Fasilitas Kampus
          </h2>
          <p className="text-xs text-[#55606D] mt-0.5">
            Total {safeFacilities.length} fasilitas aktif terhubung. Setiap perubahan yang Anda simpan di sini otomatis langsung memperbarui landing page publik.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari fasilitas..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#D4AF37] focus:outline-none min-h-[44px]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#153E75] text-white text-xs font-semibold hover:bg-[#0D274C] transition-all min-h-[44px] shrink-0"
          >
            <Plus className="w-4 h-4 text-[#D4AF37]" />
            <span>Tambah Fasilitas</span>
          </button>
        </div>
      </div>

      {/* Facilities Cards Grid */}
      {filteredFacilities.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg border border-[#E5E2DC] space-y-3">
          <Building2 className="w-10 h-10 text-[#55606D] mx-auto opacity-50" />
          <h3 className="text-sm font-bold text-[#153E75]">Tidak Ada Data Fasilitas</h3>
          <p className="text-xs text-[#55606D]">
            Silakan tambahkan sarana fasilitas baru atau sesuaikan kata kunci pencarian.
          </p>
          <button
            type="button"
            onClick={() => openEditor()}
            className="px-4 py-2 rounded bg-[#153E75] text-white text-xs font-semibold hover:bg-[#0D274C] min-h-[44px]"
          >
            Tambah Fasilitas Pertama
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFacilities.map((fac) => {
            const feats = Array.isArray(fac.features) ? fac.features : [];
            return (
              <div
                key={fac.id}
                className="bg-white rounded-lg border border-[#E5E2DC] overflow-hidden flex flex-col justify-between hover:border-[#D4AF37] transition-all shadow-xs"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#0D274C]">
                    {fac.imageUrl ? (
                      <Image
                        src={fac.imageUrl}
                        alt={fac.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/50 text-xs">
                        Tanpa Foto
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#153E75] text-[10px] font-bold text-white uppercase border border-white/20">
                      {fac.category}
                    </span>
                    {fac.capacity && (
                      <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 text-[10px] font-medium text-white backdrop-blur-xs flex items-center gap-1">
                        <Users className="w-3 h-3 text-[#D4AF37]" />
                        <span>{fac.capacity}</span>
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="text-base font-bold font-sans text-[#153E75] leading-snug">
                      {fac.name}
                    </h3>
                    <p className="text-xs text-[#55606D] line-clamp-2 leading-relaxed">
                      {fac.description}
                    </p>

                    <div className="pt-2 border-t border-[#E5E2DC] space-y-1">
                      <span className="text-[10px] font-bold text-[#55606D] uppercase tracking-wider block">
                        Keunggulan ({feats.length}):
                      </span>
                      {feats.length > 0 ? (
                        <ul className="text-xs text-[#1E242B] space-y-0.5">
                          {feats.slice(0, 2).map((feat, idx) => (
                            <li key={idx} className="flex items-center gap-1.5 truncate">
                              <CheckCircle2 className="w-3 h-3 text-[#153E75] shrink-0" />
                              <span className="truncate">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] text-[#55606D] italic">Belum ada rincian spesifikasi.</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0 border-t border-[#E5E2DC] mt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openEditor(fac)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#FAF9F6] hover:bg-[#F3F1EC] text-[#153E75] border border-[#E5E2DC] text-xs font-semibold min-h-[44px]"
                  >
                    <Edit className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Edit Data</span>
                  </button>

                  <button
                    type="button"
                    disabled={deletingId === fac.id}
                    onClick={() => handleDelete(fac.id, fac.name)}
                    className="px-3 py-2 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold min-h-[44px]"
                    title="Hapus Fasilitas"
                  >
                    {deletingId === fac.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL EDITOR */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-[#E5E2DC] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-base font-bold font-sans text-[#153E75]">
                  {editingItem.id ? "Edit Fasilitas Kampus" : "Tambah Fasilitas Baru"}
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
                  Nama Fasilitas *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: Masjid Jami' Pesantren"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kategori Fasilitas *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none min-h-[44px]"
                  >
                    <option value="Ibadah">Ibadah</option>
                    <option value="Hunian">Hunian</option>
                    <option value="Akademik">Akademik</option>
                    <option value="Teknologi">Teknologi</option>
                    <option value="Literasi">Literasi</option>
                    <option value="Olahraga">Olahraga</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E242B] mb-1">
                    Kapasitas / Daya Tampung
                  </label>
                  <input
                    type="text"
                    value={formCapacity}
                    onChange={(e) => setFormCapacity(e.target.value)}
                    placeholder="Contoh: 1.000 Santri & Jama'ah"
                    className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              {/* Dual Mode Image Uploader (Link & File) dengan Ketentuan Ukuran */}
              <ImageUploader
                value={formImageUrl}
                onChange={setFormImageUrl}
                label="Foto Dokumentasi Fasilitas"
                recommendedAspect="16:10 Landscape"
                recommendedResolution="1200 x 750 piksel (Minimal 800 x 500 px)"
                maxSizeMb={2}
                aspectClass="aspect-[16/10]"
                description="Pilih salah satu metode: Tempel tautan URL atau unggah berkas foto dari komputer Anda."
              />

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Deskripsi Lengkap Fasilitas *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Jelaskan peran dan fungsi sarana ini bagi proses belajar dan ibadah santri..."
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Daftar Fitur &amp; Keunggulan (Satu baris per fitur)
                </label>
                <textarea
                  rows={4}
                  value={formFeatures}
                  onChange={(e) => setFormFeatures(e.target.value)}
                  placeholder="Kapasitas 1.000 Jama'ah&#10;Karpet Tebal Nyaman&#10;Sound System Akustik"
                  className="w-full px-3.5 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none font-mono"
                />
                <span className="text-[11px] text-[#55606D] block mt-1">
                  Setiap baris baru akan dijadikan butir centang spesifikasi pada kartu dan jendela detail di landing page.
                </span>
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#153E75] text-white hover:bg-[#0D274C] text-xs font-bold min-h-[44px]"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />}
                  <span>{editingItem.id ? "Simpan Perubahan" : "Tambahkan Fasilitas"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
