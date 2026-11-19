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
  ImageIcon,
} from "lucide-react";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  recommendedAspect?: string; // contoh: "16:10 Landscape" atau "3:4 Portrait"
  recommendedResolution?: string; // contoh: "1200 x 750 piksel"
  maxSizeMb?: number; // contoh: 2
  aspectClass?: string; // contoh: "aspect-[16/10]" atau "aspect-[3/4]"
  description?: string;
}

export default function ImageUploader({
  value,
  onChange,
  label = "Foto / Gambar",
  recommendedAspect = "16:10 Landscape",
  recommendedResolution = "1200 x 750 piksel",
  maxSizeMb = 2,
  aspectClass = "aspect-[16/10]",
  description,
}: ImageUploaderProps) {
  // Mode input: "url" atau "file"
  const [mode, setMode] = useState<"url" | "file">(
    value && value.startsWith("/uploads/") ? "file" : "url"
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    // Validasi ukuran client-side
    const maxBytes = maxSizeMb * 1024 * 1024;
    if (file.size > maxBytes) {
      setUploadError(
        `Ukuran berkas (${(file.size / (1024 * 1024)).toFixed(2)} MB) melebihi batas ketentuan ${maxSizeMb} MB.`
      );
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (json.success && json.url) {
        onChange(json.url);
      } else {
        setUploadError(json.message || "Gagal mengunggah berkas gambar.");
      }
    } catch (err) {
      setUploadError("Terjadi gangguan jaringan saat mengunggah gambar.");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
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
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-3">
      {/* Header Label & Mode Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <label className="block text-xs font-bold text-[#1E242B]">
          {label} *
        </label>

        {/* Tab Switcher: Link URL vs Upload File */}
        <div className="inline-flex items-center rounded-md bg-[#FAF9F6] border border-[#E5E2DC] p-0.5">
          <button
            type="button"
            onClick={() => {
              setMode("url");
              setUploadError(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-all min-h-[36px] ${
              mode === "url"
                ? "bg-[#153E75] text-white shadow-xs"
                : "text-[#55606D] hover:text-[#153E75]"
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Tautan URL</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("file");
              setUploadError(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-all min-h-[36px] ${
              mode === "file"
                ? "bg-[#153E75] text-white shadow-xs"
                : "text-[#55606D] hover:text-[#153E75]"
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Unggah dari File</span>
          </button>
        </div>
      </div>

      {description && (
        <p className="text-[11px] text-[#55606D] -mt-1">{description}</p>
      )}

      {/* Box Ketentuan Ukuran Gambar */}
      <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-1 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-[#153E75]">
          <Info className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
          <span>Ketentuan Ukuran &amp; Format Gambar:</span>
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
            <span className="font-semibold text-[#1E242B] block">Ukuran Maksimal:</span>
            <span>Maksimal {maxSizeMb} MB</span>
          </div>
          <div>
            <span className="font-semibold text-[#1E242B] block">Format Berkas:</span>
            <span>JPG, PNG, atau WebP</span>
          </div>
        </div>
      </div>

      {/* Input Sesuai Mode */}
      {mode === "url" ? (
        <div className="space-y-1.5">
          <div className="relative">
            <LinkIcon className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required={!value}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://images.unsplash.com/... atau /images/..."
              className="w-full pl-9 pr-8 py-2.5 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#D4AF37] focus:outline-none min-h-[44px]"
            />
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#55606D] hover:text-[#1E242B] p-1"
                aria-label="Bersihkan tautan"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <span className="text-[10px] text-[#55606D] block">
            Tempelkan alamat URL gambar eksternal (Unsplash, CDN lembaga, atau hosting web).
          </span>
        </div>
      ) : (
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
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
                ? "border-[#D4AF37] bg-[#FAF9F6]"
                : "border-[#E5E2DC] hover:border-[#153E75] hover:bg-[#FAF9F6]"
            }`}
          >
            {uploading ? (
              <div className="py-2 flex flex-col items-center gap-2">
                <Loader2 className="w-7 h-7 text-[#D4AF37] animate-spin" />
                <span className="text-xs font-semibold text-[#153E75]">
                  Sedang mengunggah berkas gambar ke server...
                </span>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-[#F3F1EC] flex items-center justify-center text-[#153E75]">
                  <UploadCloud className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#153E75] block">
                    Klik untuk memilih berkas dari komputer Anda
                  </span>
                  <span className="text-[11px] text-[#55606D] block mt-0.5">
                    atau seret (drag and drop) berkas foto ke area ini
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-[#E5E2DC] text-[#55606D]">
                  JPG, PNG, WebP hingga {maxSizeMb} MB
                </span>
              </>
            )}
          </div>

          {uploadError && (
            <div className="p-2.5 rounded bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{uploadError}</span>
            </div>
          )}
        </div>
      )}

      {/* Live Preview Area */}
      {value && (
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs font-bold text-[#153E75]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pratinjau Foto Terpilih:</span>
            </span>
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-[11px] text-rose-700 hover:underline font-semibold"
            >
              Hapus Foto
            </button>
          </div>

          <div
            className={`relative w-full ${aspectClass} rounded-lg overflow-hidden border border-[#E5E2DC] bg-[#0D274C] shadow-xs`}
          >
            <Image
              src={value}
              alt="Pratinjau gambar"
              fill
              className="object-cover"
              onError={(e) => {
                (e.target as any).src =
                  "https://images.unsplash.com/photo-1757314026273-8218e3bb11f0?auto=format&fit=crop&w=800&q=80";
              }}
            />
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-mono backdrop-blur-xs truncate max-w-[90%]">
              {value}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
