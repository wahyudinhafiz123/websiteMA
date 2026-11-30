"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Link as LinkIcon,
  UploadCloud,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Info,
  Plus,
  Star,
  ArrowLeft,
  ArrowRight,
  Images,
} from "lucide-react";

interface MultiImageUploaderProps {
  values: string[];
  onChange: (urls: string[]) => void;
  label?: string;
  recommendedAspect?: string;
  recommendedResolution?: string;
  maxSizeMb?: number;
  description?: string;
}

export default function MultiImageUploader({
  values,
  onChange,
  label = "Foto Dokumentasi Warta",
  recommendedAspect = "16:9 Landscape",
  recommendedResolution = "1200 x 675 piksel",
  maxSizeMb = 3,
  description,
}: MultiImageUploaderProps) {
  const [mode, setMode] = useState<"file" | "url">("file");
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const appendUniqueUrls = (incoming: string[]) => {
    const merged = Array.from(new Set([...values, ...incoming].map((s) => s.trim()).filter(Boolean)));
    onChange(merged);
  };

  const handleFilesUpload = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const maxBytes = maxSizeMb * 1024 * 1024;
    const uploadedUrls: string[] = [];
    const errors: string[] = [];

    setUploading(true);
    setUploadError(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadProgress(`Mengunggah ${i + 1} dari ${files.length} foto (${file.name})...`);

        if (file.size > maxBytes) {
          errors.push(`${file.name}: ukuran melebihi ${maxSizeMb} MB.`);
          continue;
        }

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const json = await res.json();
        if (json.success && json.url) {
          uploadedUrls.push(json.url);
        } else {
          errors.push(`${file.name}: ${json.message || "gagal diunggah."}`);
        }
      }

      if (uploadedUrls.length > 0) {
        appendUniqueUrls(uploadedUrls);
      }
      if (errors.length > 0) {
        setUploadError(errors.join(" "));
      }
    } catch {
      setUploadError("Terjadi gangguan jaringan saat mengunggah foto.");
    } finally {
      setUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    appendUniqueUrls([trimmed]);
    setUrlInput("");
    setUploadError(null);
  };

  const handleRemove = (index: number) => {
    onChange(values.filter((_, idx) => idx !== index));
  };

  const handleSetPrimary = (index: number) => {
    if (index === 0 || index < 0 || index >= values.length) return;
    const next = [...values];
    const [picked] = next.splice(index, 1);
    next.unshift(picked);
    onChange(next);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= values.length) return;
    const next = [...values];
    const temp = next[index];
    next[index] = next[target];
    next[target] = temp;
    onChange(next);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesUpload(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <label className="block text-xs font-bold text-[#1E242B]">
          {label} ({values.length} foto terlampir)
        </label>
        <div className="inline-flex items-center rounded-md bg-[#FAF9F6] border border-[#E5E2DC] p-0.5">
          <button
            type="button"
            onClick={() => {
              setMode("file");
              setUploadError(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-all min-h-[36px] ${
              mode === "file"
                ? "bg-[#0F3D2E] text-white shadow-xs"
                : "text-[#55606D] hover:text-[#0F3D2E]"
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Unggah Banyak File</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("url");
              setUploadError(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-all min-h-[36px] ${
              mode === "url"
                ? "bg-[#0F3D2E] text-white shadow-xs"
                : "text-[#55606D] hover:text-[#0F3D2E]"
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Tambah via URL</span>
          </button>
        </div>
      </div>

      {description && (
        <p className="text-[11px] text-[#55606D] -mt-1">{description}</p>
      )}

      <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-1 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-[#0F3D2E]">
          <Info className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059] shrink-0" />
          <span>Ketentuan Multi-Foto Warta:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-[#55606D] pt-1">
          <div>
            <span className="font-semibold text-[#1E242B] block">Rasio Aspek:</span>
            <span>{recommendedAspect}</span>
          </div>
          <div>
            <span className="font-semibold text-[#1E242B] block">Resolusi Rekomendasi:</span>
            <span>{recommendedResolution}</span>
          </div>
          <div>
            <span className="font-semibold text-[#1E242B] block">Batas per Berkas:</span>
            <span>Maksimal {maxSizeMb} MB</span>
          </div>
          <div>
            <span className="font-semibold text-[#1E242B] block">Foto Utama:</span>
            <span>Urutan ke-1 tampil di share</span>
          </div>
        </div>
      </div>

      {mode === "file" ? (
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              if (e.target.files) {
                handleFilesUpload(e.target.files);
              }
            }}
            className="hidden"
          />

          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
              dragActive
                ? "border-[#C5A059] bg-[#FAF9F6]"
                : "border-[#E5E2DC] hover:border-[#0F3D2E] hover:bg-[#FAF9F6]"
            }`}
          >
            {uploading ? (
              <div className="py-2 flex flex-col items-center gap-2">
                <Loader2 className="w-7 h-7 text-[#85641F] dark:text-[#C5A059] animate-spin" />
                <span className="text-xs font-semibold text-[#0F3D2E]">
                  {uploadProgress || "Sedang mengunggah foto ke server..."}
                </span>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-[#F3F1EC] flex items-center justify-center text-[#0F3D2E]">
                  <Images className="w-5 h-5 text-[#85641F] dark:text-[#C5A059]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0F3D2E] block">
                    Klik untuk memilih satu atau banyak foto sekaligus
                  </span>
                  <span className="text-[11px] text-[#55606D] block mt-0.5">
                    atau seret beberapa berkas foto sekaligus ke area ini
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-[#E5E2DC] text-[#55606D]">
                  JPG, PNG, WebP hingga {maxSizeMb} MB per foto
                </span>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <LinkIcon className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddUrl();
                  }
                }}
                placeholder="/images/kegiatan/foto.jpg atau https://..."
                className="w-full pl-9 pr-3 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px]"
              />
            </div>
            <button
              type="button"
              onClick={handleAddUrl}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F3D2E] text-white text-xs font-bold hover:bg-[#0A291E] min-h-[44px] shrink-0"
            >
              <Plus className="w-4 h-4 text-[#C5A059]" />
              <span>Tambah</span>
            </button>
          </div>
          <span className="text-[10px] text-[#55606D] block">
            Tempel URL foto lalu klik Tambah untuk melampirkan foto baru ke galeri berita.
          </span>
        </div>
      )}

      {uploadError && (
        <div className="p-2.5 rounded bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{uploadError}</span>
        </div>
      )}

      {values.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs font-bold text-[#0F3D2E]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Daftar Foto Terlampir ({values.length})</span>
            </span>
            {values.length > 1 && (
              <span className="text-[11px] font-normal text-[#55606D]">
                Urutan ke-1 menjadi foto utama &amp; pratinjau share
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {values.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className={`rounded-lg border overflow-hidden bg-white ${
                  idx === 0 ? "border-[#C5A059] ring-1 ring-[#C5A059]/40" : "border-[#E5E2DC]"
                }`}
              >
                <div className="relative aspect-video w-full bg-[#F3F1EC]">
                  <Image
                    src={url}
                    alt={`Lampiran foto ${idx + 1}`}
                    fill
                    sizes="240px"
                    className="object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/hero-santri.jpg";
                    }}
                  />
                  {idx === 0 && (
                    <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0F3D2E] text-white text-[10px] font-bold">
                      <Star className="w-2.5 h-2.5 text-[#C5A059]" />
                      <span>Foto Utama</span>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemove(idx)}
                    title="Hapus foto ini"
                    aria-label={`Hapus foto ${idx + 1}`}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded bg-black/65 hover:bg-rose-600 text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-2 flex items-center justify-between gap-1 bg-[#FAF9F6] border-t border-[#E5E2DC]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMove(idx, -1)}
                      disabled={idx === 0}
                      title="Geser ke kiri"
                      aria-label={`Geser foto ${idx + 1} ke kiri`}
                      className="p-1 rounded border border-[#E5E2DC] bg-white text-[#55606D] hover:text-[#0F3D2E] disabled:opacity-35"
                    >
                      <ArrowLeft className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, 1)}
                      disabled={idx === values.length - 1}
                      title="Geser ke kanan"
                      aria-label={`Geser foto ${idx + 1} ke kanan`}
                      className="p-1 rounded border border-[#E5E2DC] bg-white text-[#55606D] hover:text-[#0F3D2E] disabled:opacity-35"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {idx !== 0 ? (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(idx)}
                      className="text-[10px] font-semibold text-[#0F3D2E] hover:text-[#85641F] underline underline-offset-2"
                    >
                      Jadikan Utama
                    </button>
                  ) : (
                    <span className="text-[10px] font-semibold text-[#55606D]">Urutan #1</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
