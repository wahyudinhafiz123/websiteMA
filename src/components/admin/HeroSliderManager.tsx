"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Plus,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  Clock,
  Layers,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  AlertCircle,
  ImageIcon,
  Loader2,
  Save,
} from "lucide-react";
import { HeroSlideItem, AdminUser } from "@/lib/db";
import ImageUploader from "@/components/admin/ImageUploader";

interface HeroSliderManagerProps {
  slides: HeroSlideItem[];
  interval: number;
  overlayEnabled?: boolean;
  overlayStrength?: "normal" | "medium" | "strong";
  currentUser?: AdminUser | null;
  onChangeSlides: (newSlides: HeroSlideItem[]) => void;
  onChangeInterval: (newInterval: number) => void;
  onChangeOverlay?: (enabled: boolean, strength: "normal" | "medium" | "strong") => void;
  onSaveDirect?: (newSlides: HeroSlideItem[], newInterval?: number) => Promise<boolean>;
  onSaveOverlayDirect?: (enabled: boolean, strength: "normal" | "medium" | "strong") => Promise<boolean>;
  onNotify?: (msg: string) => void;
}

export default function HeroSliderManager({
  slides,
  interval,
  overlayEnabled = true,
  overlayStrength = "medium",
  currentUser,
  onChangeSlides,
  onChangeInterval,
  onChangeOverlay,
  onSaveDirect,
  onSaveOverlayDirect,
  onNotify,
}: HeroSliderManagerProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [slideTitle, setSlideTitle] = useState("");
  const [slideCaption, setSlideCaption] = useState("");
  const [slideImageUrl, setSlideImageUrl] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [savingSlide, setSavingSlide] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);

  // Auto-advance mini preview
  useEffect(() => {
    if (slides.length <= 1 || interval <= 0) return;
    const timer = setInterval(() => {
      setPreviewIndex((prev) => (prev + 1) % slides.length);
    }, Math.max(3, interval) * 1000);
    return () => clearInterval(timer);
  }, [slides.length, interval]);
  const handleOpenAdd = () => {
    setSlideTitle(`Slide Kegiatan ${slides.length + 1}`);
    setSlideCaption("");
    setSlideImageUrl("");
    setFormError(null);
    setEditingIndex(null);
    setIsAdding(true);
  };
  const handleOpenEdit = (index: number) => {
    const target = slides[index];
    if (!target) return;
    setSlideTitle(target.title || `Slide ${index + 1}`);
    setSlideCaption(target.caption || "");
    setSlideImageUrl(target.imageUrl || "");
    setFormError(null);
    setEditingIndex(index);
    setIsAdding(false);
  };

  const handleCloseModal = () => {
    if (savingSlide) return;
    setIsAdding(false);
    setEditingIndex(null);
    setFormError(null);
  };
  const persistChanges = async (newSlides: HeroSlideItem[], newInterval?: number) => {
    onChangeSlides(newSlides);
    if (newInterval !== undefined) {
      onChangeInterval(newInterval);
    }

    if (onSaveDirect) {
      return await onSaveDirect(newSlides, newInterval ?? interval);
    }
    if (currentUser && currentUser.role === "super_admin") {
      try {
        const res = await fetch("/api/admin/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userEmail: currentUser.email,
            userRole: currentUser.role,
            settings: {
              heroSlider: newSlides,
              heroSliderInterval: newInterval ?? interval,
              heroImageUrl: newSlides[0]?.imageUrl || "",
              heroImageCaption: newSlides[0]?.caption || "",
            },
          }),
        });
        const data = await res.json();
        return data.success;
      } catch (err) {
        console.error("Direct save hero slider error:", err);
        return false;
      }
    }
    return true;
  };
  const handleSaveSlide = async () => {
    if (!slideImageUrl.trim()) {
      setFormError("Foto slide wajib diunggah atau diisi dengan tautan gambar yang valid.");
      return;
    }
    if (!slideCaption.trim()) {
      setFormError("Keterangan atau caption foto dokumentasi wajib diisi.");
      return;
    }

    let updated: HeroSlideItem[];
    if (isAdding) {
      const newSlide: HeroSlideItem = {
        id: `slide-${Date.now()}`,
        title: slideTitle.trim() || `Slide ${slides.length + 1}`,
        caption: slideCaption.trim(),
        imageUrl: slideImageUrl.trim(),
      };
      updated = [...slides, newSlide];
    } else if (editingIndex !== null) {
      updated = [...slides];
      updated[editingIndex] = {
        ...updated[editingIndex],
        title: slideTitle.trim() || `Slide ${editingIndex + 1}`,
        caption: slideCaption.trim(),
        imageUrl: slideImageUrl.trim(),
      };
    } else {
      return;
    }

    setSavingSlide(true);
    setFormError(null);

    try {
      const success = await persistChanges(updated);
      if (success) {
        const msg = isAdding
          ? "Slide foto baru berhasil ditambahkan dan langsung aktif!"
          : "Perubahan foto slide berhasil disimpan dan langsung aktif di beranda!";
        setNotice(msg);
        if (onNotify) onNotify(msg);
        setTimeout(() => setNotice(null), 4000);
        handleCloseModal();
      } else {
        setFormError("Gagal menyimpan perubahan ke database. Silakan periksa koneksi.");
      }
    } catch (e) {
      setFormError("Terjadi kesalahan saat menyimpan slide foto.");
    } finally {
      setSavingSlide(false);
    }
  };
  const handleDeleteSlide = async (index: number) => {
    if (slides.length <= 1) {
      alert("Minimal harus ada 1 foto slide utama di hero banner.");
      return;
    }
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus slide foto "${slides[index]?.title || `Slide ${index + 1}`}"?`
    );
    if (!confirmed) return;

    const updated = slides.filter((_, i) => i !== index);
    const success = await persistChanges(updated);
    if (success) {
      setNotice("Slide foto berhasil dihapus dan disimpan.");
      if (onNotify) onNotify("Slide foto berhasil dihapus dan disimpan.");
      setTimeout(() => setNotice(null), 3000);
    }
    if (previewIndex >= updated.length) {
      setPreviewIndex(0);
    }
  };
  const handleMoveUp = async (index: number) => {
    if (index === 0) return;
    const updated = [...slides];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    await persistChanges(updated);
  };
  const handleMoveDown = async (index: number) => {
    if (index >= slides.length - 1) return;
    const updated = [...slides];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    await persistChanges(updated);
  };
  const handleSelectInterval = async (val: number) => {
    onChangeInterval(val);
    await persistChanges(slides, val);
  };

  const handleUpdateOverlay = async (
    nextEnabled: boolean,
    nextStrength: "normal" | "medium" | "strong"
  ) => {
    if (onChangeOverlay) {
      onChangeOverlay(nextEnabled, nextStrength);
    }

    let ok = true;
    if (onSaveOverlayDirect) {
      ok = await onSaveOverlayDirect(nextEnabled, nextStrength);
    } else if (currentUser && currentUser.role === "super_admin") {
      try {
        const res = await fetch("/api/admin/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userEmail: currentUser.email,
            userRole: currentUser.role,
            settings: {
              heroOverlayEnabled: nextEnabled,
              heroOverlayStrength: nextStrength,
            },
          }),
        });
        const data = await res.json();
        ok = !!data.success;
      } catch {
        ok = false;
      }
    }

    if (ok) {
      const msg = "Pengaturan tulisan & gradien hitam foto hero berhasil disimpan.";
      setNotice(msg);
      if (onNotify) onNotify(msg);
      setTimeout(() => setNotice(null), 3000);
    }
  };

  const previewGradientClass =
    overlayStrength === "strong"
      ? "from-black/95 via-black/70 to-transparent"
      : overlayStrength === "normal"
        ? "from-black/75 via-black/35 to-transparent"
        : "from-black/90 via-black/50 to-transparent";

  const activePreviewSlide = slides[previewIndex] || slides[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E2DC] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#85641F] dark:text-[#C5A059]">
              Rotasi Gambar Al-Qur&apos;an &amp; Banner Hero (Slider)
            </h4>
          </div>
          <p className="text-xs text-[#55606D] mt-0.5">
            Kelola daftar slide foto kegiatan, ganti foto (upload file / tautan link), durasi pergantian otomatis, dan keterangan foto hero.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold transition-all shadow-sm min-h-[44px] shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C5A059]" />
          <span>Tambah Slide Foto</span>
        </button>
      </div>
      {notice && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-2 animate-fade-down">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{notice}</span>
        </div>
      )}
      <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
        <label className="block text-xs font-bold text-[#1E242B] flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Durasi Pergantian Slide Otomatis (Auto-play)</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            { value: 3, label: "3 Detik (Cepat)" },
            { value: 5, label: "5 Detik (Ideal)" },
            { value: 8, label: "8 Detik (Santai)" },
            { value: 10, label: "10 Detik (Lambat)" },
            { value: 0, label: "Manual (Nonaktif)" },
          ].map((item) => {
            const isSelected = interval === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleSelectInterval(item.value)}
                className={`px-3 py-2 text-xs font-semibold rounded border transition-all min-h-[44px] text-center ${
                  isSelected
                    ? "bg-[#0F3D2E] text-white border-[#0F3D2E] shadow-sm font-bold"
                    : "bg-white text-[#1E242B] border-[#E5E2DC] hover:border-[#C5A059]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-[#55606D]">
          Pengunjung dapat menjeda putaran otomatis kapan saja dengan mengarahkan kursor mouse ke gambar.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-[#1E242B] block">
              Tulisan &amp; Gradien Hitam di Dalam Foto Hero
            </span>
            <p className="text-[11px] text-[#55606D]">
              Tampilkan judul &amp; keterangan slide di bagian bawah dalam foto dengan gradien hitam agar tulisan tetap jelas di tablet maupun HP.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0F3D2E] cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={overlayEnabled}
              onChange={(e) => handleUpdateOverlay(e.target.checked, overlayStrength)}
              className="w-4 h-4 accent-[#0F3D2E] cursor-pointer"
            />
            <span>{overlayEnabled ? "Aktif di Dalam Foto" : "Tampil di Bawah Kartu"}</span>
          </label>
        </div>

        {overlayEnabled && (
          <div className="space-y-1.5 pt-2 border-t border-[#E5E2DC]">
            <span className="text-[11px] font-semibold text-[#55606D] block">
              Kepekatan Gradien Hitam (Latar Tulisan):
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "normal" as const, label: "Ringan" },
                { value: "medium" as const, label: "Sedang (Ideal)" },
                { value: "strong" as const, label: "Pekat (Kontras Tinggi)" },
              ].map((opt) => {
                const isSelected = overlayStrength === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleUpdateOverlay(true, opt.value)}
                    className={`px-3 py-2 text-xs font-semibold rounded border transition-all min-h-[40px] ${
                      isSelected
                        ? "bg-[#0F3D2E] text-white border-[#0F3D2E] shadow-xs font-bold"
                        : "bg-white text-[#1E242B] border-[#E5E2DC] hover:border-[#C5A059]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {slides.length > 0 && activePreviewSlide && (
        <div className="p-4 rounded-lg bg-[#0A291E] text-white border border-[#C5A059]/40 space-y-3">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
            <span className="text-[#C5A059] font-bold uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pratinjau Animasi Hero Banner (Slide {previewIndex + 1} dari {slides.length}):</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPreviewIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                aria-label="Slide sebelumnya"
                className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewIndex((prev) => (prev + 1) % slides.length)}
                aria-label="Slide berikutnya"
                className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-[4/3] rounded overflow-hidden bg-black/40 border border-white/20">
              <Image
                src={activePreviewSlide.imageUrl}
                alt={activePreviewSlide.title || "Dokumentasi Hero"}
                fill
                sizes="(max-width: 640px) 100vw, 300px"
                className="object-cover transition-all duration-700"
              />
              {overlayEnabled && (
                <>
                  <div className={`absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t ${previewGradientClass} pointer-events-none`} />
                  <div className="absolute inset-x-2.5 bottom-2 space-y-0.5 pointer-events-none">
                    {activePreviewSlide.title && (
                      <span className="text-[10px] font-bold text-[#F5D68E] block truncate">
                        {activePreviewSlide.title}
                      </span>
                    )}
                    <p className="text-[10px] text-white line-clamp-2 leading-snug">
                      {activePreviewSlide.caption}
                    </p>
                  </div>
                </>
              )}
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/70 text-[10px] font-mono text-[#C5A059]">
                {previewIndex + 1} / {slides.length}
              </div>
            </div>

            <div className="sm:col-span-7 space-y-2 text-left">
              <div className="inline-block px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#C5A059] text-[11px] font-bold uppercase tracking-wide">
                {activePreviewSlide.title || `Slide ${previewIndex + 1}`}
              </div>
              <p className="text-xs text-[#E5E2DC] leading-relaxed">
                <strong className="text-white">Keterangan:</strong> {activePreviewSlide.caption}
              </p>
              <div className="flex items-center gap-1.5 pt-1">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPreviewIndex(i)}
                    className="p-1 min-h-[32px] flex items-center justify-center"
                    aria-label={`Pilih slide ke-${i + 1}`}
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all block ${
                        i === previewIndex ? "w-5 bg-[#C5A059]" : "w-1.5 bg-white/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#55606D] font-bold">
          <span>Daftar Slide Foto Aktif ({slides.length} Slide)</span>
          <span className="text-[11px] font-normal text-[#55606D]">
            Urutan menentukan penampilan rotasi slide dari awal ke akhir
          </span>
        </div>

        {slides.map((slide, idx) => (
          <div
            key={slide.id || idx}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] transition-all shadow-xs"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span className="w-6 h-6 rounded-full bg-[#F3F1EC] text-[#0F3D2E] font-bold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>

              <div className="w-16 h-12 rounded overflow-hidden relative shrink-0 bg-[#0A291E] border border-[#E5E2DC]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.title || "Slide"}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-bold text-[#0F3D2E] truncate">
                  {slide.title || `Slide ${idx + 1}`}
                </h5>
                <p className="text-[11px] text-[#55606D] truncate mt-0.5">
                  {slide.caption}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
              <button
                type="button"
                onClick={() => handleMoveUp(idx)}
                disabled={idx === 0}
                aria-label="Pindahkan slide ke atas"
                title="Pindahkan ke atas"
                className="w-8 h-8 rounded border border-[#E5E2DC] flex items-center justify-center text-[#55606D] hover:bg-[#F3F1EC] hover:text-[#0F3D2E] disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleMoveDown(idx)}
                disabled={idx === slides.length - 1}
                aria-label="Pindahkan slide ke bawah"
                title="Pindahkan ke bawah"
                className="w-8 h-8 rounded border border-[#E5E2DC] flex items-center justify-center text-[#55606D] hover:bg-[#F3F1EC] hover:text-[#0F3D2E] disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleOpenEdit(idx)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#F3F1EC] hover:bg-[#E5E2DC] text-[#0F3D2E] text-xs font-bold transition-colors min-h-[36px]"
              >
                <Edit className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Ganti Foto / Edit</span>
              </button>

              <button
                type="button"
                onClick={() => handleDeleteSlide(idx)}
                disabled={slides.length <= 1}
                aria-label="Hapus slide"
                title="Hapus slide"
                className="w-8 h-8 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {(isAdding || editingIndex !== null) && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full p-6 border border-[#E5E2DC] my-8 space-y-4 animate-scale-up">
            <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[#C5A059]" />
                <h3 className="text-base font-bold font-sans text-[#0F3D2E]">
                  {isAdding ? "Tambah Slide Foto Hero Baru" : "Ganti Foto / Edit Slide Hero"}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                disabled={savingSlide}
                aria-label="Tutup formulir"
                className="p-1 rounded text-[#55606D] hover:bg-[#F3F1EC] min-h-[44px] min-w-[44px] flex items-center justify-center disabled:opacity-40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Judul Slide / Topik Kegiatan
                </label>
                <input
                  type="text"
                  value={slideTitle}
                  onChange={(e) => setSlideTitle(e.target.value)}
                  placeholder="Contoh: Mushaf Tahfidz Al-Qur'an / Praktikum Sains"
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Keterangan Dokumentasi (Caption Hero) *
                </label>
                <textarea
                  rows={3}
                  value={slideCaption}
                  onChange={(e) => setSlideCaption(e.target.value)}
                  placeholder="Contoh: Dokumentasi halaqah tahfidz Al-Qur'an pagi santri di Masjid Kampus MA Ihya' As-Sunnah Singkut"
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
                <p className="text-[11px] text-[#55606D] mt-1">
                  Teks ini tampil di bagian bawah dalam foto hero di atas gradien hitam saat slide foto ini aktif.
                </p>
              </div>
              <ImageUploader
                value={slideImageUrl}
                onChange={(url) => setSlideImageUrl(url)}
                label="Foto Dokumentasi Slide Hero *"
                recommendedAspect="16:10 Landscape atau 4:5 Editorial"
                recommendedResolution="1600 x 1000 piksel (Minimal 1200 x 750 px)"
                maxSizeMb={3}
                aspectClass="aspect-[16/10]"
                description="Pilih foto dokumentasi resmi dengan resolusi tajam, pencahayaan baik, dan nuansa islami/edukatif."
              />

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={savingSlide}
                  className="px-4 py-2 rounded border border-[#E5E2DC] text-xs font-semibold text-[#55606D] hover:bg-[#F3F1EC] transition-colors min-h-[44px] disabled:opacity-40"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSaveSlide}
                  disabled={savingSlide}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold transition-all shadow-sm min-h-[44px] disabled:opacity-50"
                >
                  {savingSlide ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                      <span>Menyimpan ke Database...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                      <span>{isAdding ? "Tambahkan & Simpan Slide" : "Simpan Perubahan Slide"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
