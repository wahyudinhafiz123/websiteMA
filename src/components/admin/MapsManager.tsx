"use client";

import React, { useState } from "react";
import { SiteSettings, MapsConfig, AdminUser } from "@/lib/db";
import CampusMap from "@/components/CampusMap";
import {
  MapPin,
  Save,
  Loader2,
  Navigation,
  ExternalLink,
  Smartphone,
  Monitor,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
} from "lucide-react";

interface MapsManagerProps {
  currentUser: AdminUser;
  settings: SiteSettings;
  onReload: () => void;
  onNotify: (msg: string) => void;
}

export default function MapsManager({
  currentUser,
  settings,
  onReload,
  onNotify,
}: MapsManagerProps) {
  const [saving, setSaving] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [mapsConfig, setMapsConfig] = useState<MapsConfig>(
    settings.maps || {
      enabled: true,
      title: "Peta Lokasi Kampus & Navigasi Rute",
      subtitle:
        settings.contact?.address ||
        "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
      embedUrl:
        "https://maps.google.com/maps?q=ponpes+ihya+as+sunnah+singkut&t=&z=16&ie=UTF8&iwloc=&output=embed",
      directUrl:
        "https://www.google.com/maps?sca_esv=4ba72456d5e3b6d3&biw=1745&bih=866&output=search&q=ponpes+ihya+as+sunnah+singkut&source=lnms&fbs=ACAhTvxF1bsk5UqHyJUqgtSn0Lfm0cVbFLOHwJpyzncccmlXNa65NEt3EsP5VeJaGKY7zYfaeHuRnhsmr_KV7nCdU2Wf31513rgcKuMvQGK94ht5vjItvYPa5e26KtVR2PnR4PXju_iJgQFZts_8yHUL3KxwhNeBAf0W6YE837zXDL5kt281G7MAYsOyK8kdcnObY1Cg_gxC71I4om3bHYATXkdMcJbZQA&entry=mc&ved=1t:200715&ictx=111",
      placeName: "Ponpes Ihya' As-Sunnah Singkut",
      coordinates: "-2.5516°, 102.6714°",
      showFloatingCard: true,
    }
  );

  // Auto parser untuk input embed iframe
  const handleEmbedChange = (inputVal: string) => {
    let val = inputVal.trim();
    // Jika admin menempelkan seluruh kode <iframe src="...">
    const iframeMatch = val.match(/src=["']([^"']+)["']/i);
    if (iframeMatch) {
      val = iframeMatch[1];
    }
    setMapsConfig((prev) => ({ ...prev, embedUrl: val }));
  };
  const applyOfficialPreset = () => {
    setMapsConfig({
      enabled: true,
      title: "Peta Lokasi Kampus & Navigasi Rute",
      subtitle:
        settings.contact?.address ||
        "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
      embedUrl:
        "https://maps.google.com/maps?q=ponpes+ihya+as+sunnah+singkut&t=&z=16&ie=UTF8&iwloc=&output=embed",
      directUrl:
        "https://www.google.com/maps?sca_esv=4ba72456d5e3b6d3&biw=1745&bih=866&output=search&q=ponpes+ihya+as+sunnah+singkut&source=lnms&fbs=ACAhTvxF1bsk5UqHyJUqgtSn0Lfm0cVbFLOHwJpyzncccmlXNa65NEt3EsP5VeJaGKY7zYfaeHuRnhsmr_KV7nCdU2Wf31513rgcKuMvQGK94ht5vjItvYPa5e26KtVR2PnR4PXju_iJgQFZts_8yHUL3KxwhNeBAf0W6YE837zXDL5kt281G7MAYsOyK8kdcnObY1Cg_gxC71I4om3bHYATXkdMcJbZQA&entry=mc&ved=1t:200715&ictx=111",
      placeName: "Ponpes Ihya' As-Sunnah Singkut",
      coordinates: "-2.5516°, 102.6714°",
      showFloatingCard: true,
    });
    onNotify("Preset lokasi resmi Ponpes Ihya' As-Sunnah Singkut berhasil dimuat!");
  };
  const applyGoogleMapsPreset = () => {
    setMapsConfig((prev) => ({
      ...prev,
      enabled: true,
      embedUrl:
        "https://maps.google.com/maps?q=ponpes+ihya+as+sunnah+singkut&t=&z=16&ie=UTF8&iwloc=&output=embed",
      directUrl:
        "https://www.google.com/maps?sca_esv=4ba72456d5e3b6d3&biw=1745&bih=866&output=search&q=ponpes+ihya+as+sunnah+singkut&source=lnms&fbs=ACAhTvxF1bsk5UqHyJUqgtSn0Lfm0cVbFLOHwJpyzncccmlXNa65NEt3EsP5VeJaGKY7zYfaeHuRnhsmr_KV7nCdU2Wf31513rgcKuMvQGK94ht5vjItvYPa5e26KtVR2PnR4PXju_iJgQFZts_8yHUL3KxwhNeBAf0W6YE837zXDL5kt281G7MAYsOyK8kdcnObY1Cg_gxC71I4om3bHYATXkdMcJbZQA&entry=mc&ved=1t:200715&ictx=111",
      title: "Peta Lokasi Kampus MA Ihya' As-Sunnah",
      placeName: "Ponpes Ihya' As-Sunnah Singkut",
    }));
    onNotify("Preset tautan navigasi Google Maps berhasil diterapkan!");
  };
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: currentUser.email,
          userRole: currentUser.role,
          settings: {
            ...settings,
            maps: mapsConfig,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        onNotify("Pengaturan peta lokasi kampus berhasil disimpan!");
        onReload();
      } else {
        alert(data.message || "Gagal menyimpan pengaturan peta.");
      }
    } catch (err) {
      console.error("Error saving maps config:", err);
      alert("Terjadi kesalahan koneksi saat menyimpan pengaturan peta.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-[#E5E2DC] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider">
              Pengaturan Peta &amp; Navigasi
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-[#0F3D2E]">
            Peta Lokasi Kampus &amp; Google Maps
          </h2>
          <p className="text-xs text-[#55606D] mt-1 max-w-2xl">
            Atur tampilan peta interaktif pada halaman Beranda (bagian Kontak) dan halaman <code>/kontak</code>. Pengunjung dapat melihat peta, menyalin alamat, serta membuka rute navigasi di Google Maps ponsel.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-[#FAF9F6] p-3 rounded-xl border border-[#E5E2DC] shrink-0">
          <span className="text-xs font-bold text-[#1E242B]">Status Peta:</span>
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={mapsConfig.enabled}
              onChange={(e) =>
                setMapsConfig((prev) => ({ ...prev, enabled: e.target.checked }))
              }
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-gray-300 peer-focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600 relative"></div>
            <span className={`text-xs font-bold ${mapsConfig.enabled ? "text-emerald-700" : "text-gray-500"}`}>
              {mapsConfig.enabled ? "AKTIF" : "NONAKTIF"}
            </span>
          </label>
        </div>
      </div>
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
            Pengaturan Cepat (1-Klik Preset)
          </h3>
        </div>
        <p className="text-xs text-emerald-800">
          Klik tombol di bawah ini untuk mengisi seluruh data lokasi secara otomatis tanpa perlu repot mencari kode koordinat atau link embed:
        </p>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={applyOfficialPreset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm transition-all min-h-[44px]"
          >
            <MapPin className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
            <span>Terapkan Lokasi Resmi MA Ihya&apos; As-Sunnah Singkut</span>
          </button>

          <button
            type="button"
            onClick={applyGoogleMapsPreset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-gray-50 border border-emerald-300 text-emerald-800 text-xs font-semibold shadow-2xs transition-all min-h-[44px]"
          >
            <Navigation className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>Gunakan Navigasi Langsung Google Maps</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (settings.contact?.address) {
                setMapsConfig((prev) => ({
                  ...prev,
                  subtitle: settings.contact.address,
                }));
                onNotify("Alamat disamakan dengan pengaturan kontak!");
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 text-xs font-medium transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-500" />
            <span>Ambil Alamat dari Pengaturan Kontak</span>
          </button>
        </div>
      </div>
      <form onSubmit={handleSave} className="bg-white rounded-xl border border-[#E5E2DC] p-5 sm:p-6 shadow-sm space-y-6">
        <div className="border-b border-[#E5E2DC] pb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F3D2E]">
            Formulir Konfigurasi Peta
          </h3>
          <span className="text-[11px] text-[#55606D]">
            Perubahan langsung terlihat pada simulasi di bawah
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#1E242B] mb-1">
              Nama Tempat / Kampus
            </label>
            <input
              type="text"
              required
              value={mapsConfig.placeName}
              onChange={(e) =>
                setMapsConfig((prev) => ({ ...prev, placeName: e.target.value }))
              }
              placeholder="Contoh: MA Ihya' As-Sunnah Singkut"
              className="w-full px-3 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E242B] mb-1">
              Judul Header Peta
            </label>
            <input
              type="text"
              required
              value={mapsConfig.title}
              onChange={(e) =>
                setMapsConfig((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Contoh: Peta Lokasi Kampus & Navigasi Rute"
              className="w-full px-3 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#1E242B] mb-1">
              Alamat Lengkap / Keterangan Lokasi
            </label>
            <input
              type="text"
              required
              value={mapsConfig.subtitle || ""}
              onChange={(e) =>
                setMapsConfig((prev) => ({ ...prev, subtitle: e.target.value }))
              }
              placeholder="Contoh: Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482"
              className="w-full px-3 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#1E242B] mb-1">
              Tautan Embed Peta (Iframe URL)
            </label>
            <input
              type="text"
              required
              value={mapsConfig.embedUrl}
              onChange={(e) => handleEmbedChange(e.target.value)}
              placeholder="Tempel URL peta atau kode <iframe>...</iframe> di sini"
              className="w-full px-3 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] font-mono text-[11px]"
            />
            <div className="flex items-start gap-1.5 mt-1.5 text-[11px] text-[#55606D]">
              <HelpCircle className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059] shrink-0 mt-0.5" />
              <span>
                <strong>Sistem Otomatis Cerdas:</strong> Anda dapat menempelkan URL biasa ataupun seluruh kode semat dari Google Maps (<code>&lt;iframe src=&quot;...&quot;&gt;&lt;/iframe&gt;</code>). Sistem akan otomatis mengambil URL yang benar.
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E242B] mb-1">
              Tautan Langsung Google Maps (Petunjuk Arah GPS)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={mapsConfig.directUrl}
                onChange={(e) =>
                  setMapsConfig((prev) => ({ ...prev, directUrl: e.target.value }))
                }
                placeholder="https://maps.google.com/?q=..."
                className="w-full px-3 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] text-[11px]"
              />
              {mapsConfig.directUrl && (
                <a
                  href={mapsConfig.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#0F3D2E] hover:bg-[#F3F1EC] text-xs font-bold shrink-0"
                  title="Uji coba buka link"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E242B] mb-1">
              Koordinat GPS (Opsional)
            </label>
            <input
              type="text"
              value={mapsConfig.coordinates || ""}
              onChange={(e) =>
                setMapsConfig((prev) => ({ ...prev, coordinates: e.target.value }))
              }
              placeholder="Contoh: -2.5516°, 102.6714°"
              className="w-full px-3 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] text-[11px] font-mono"
            />
          </div>

          <div className="sm:col-span-2 pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={mapsConfig.showFloatingCard}
                onChange={(e) =>
                  setMapsConfig((prev) => ({
                    ...prev,
                    showFloatingCard: e.target.checked,
                  }))
                }
                className="w-4 h-4 rounded border-[#E5E2DC] text-[#0F3D2E] focus:ring-[#C5A059]"
              />
              <span className="text-xs font-medium text-[#1E242B]">
                Tampilkan kartu informasi melayang (glassmorphic card) di sudut bawah peta
              </span>
            </label>
          </div>
        </div>
        <div className="pt-4 border-t border-[#E5E2DC] flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold shadow-md transition-all min-h-[44px]"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                <span>Menyimpan Pengaturan...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-[#C5A059]" />
                <span>Simpan Pengaturan Peta</span>
              </>
            )}
          </button>
        </div>
      </form>
      <div className="bg-white rounded-xl border border-[#E5E2DC] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E2DC] pb-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F3D2E]">
              Simulasi Pratinjau Tampilan Peta
            </h3>
            <p className="text-xs text-[#55606D] mt-0.5">
              Uji langsung tampilan dan fungsi peta pada mode Desktop dan Layar HP Mobile.
            </p>
          </div>
          <div className="inline-flex items-center p-1 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewDevice("desktop")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                previewDevice === "desktop"
                  ? "bg-[#0F3D2E] text-white shadow-xs"
                  : "text-[#55606D] hover:text-[#1E242B]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop / Tablet</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewDevice("mobile")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                previewDevice === "mobile"
                  ? "bg-[#0F3D2E] text-white shadow-xs"
                  : "text-[#55606D] hover:text-[#1E242B]"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Layar HP Mobile</span>
            </button>
          </div>
        </div>
        <div className="flex justify-center p-2 sm:p-4 bg-[#FAF9F6] rounded-xl border border-dashed border-[#E5E2DC]">
          <div
            className={`transition-all duration-300 w-full ${
              previewDevice === "mobile"
                ? "max-w-[390px] border-4 border-gray-800 rounded-3xl shadow-2xl p-1 bg-white"
                : "max-w-5xl"
            }`}
          >
            <CampusMap
              config={mapsConfig}
              contactAddress={mapsConfig.subtitle}
              isPreview={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
