"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, X, Eye } from "lucide-react";
import { GalleryItem } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface GaleriSantriProps {
  galleryItems: GalleryItem[];
}

export default function GaleriSantri({ galleryItems }: GaleriSantriProps) {
  const [selectedCat, setSelectedCat] = useState<string>("Semua");
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const categories = ["Semua", "Halaqah & Ibadah", "Akademik & Sains", "Ekstrakurikuler", "Fasilitas Kampus"];

  const filteredItems = galleryItems.filter((item) => {
    if (selectedCat === "Semua") return true;
    return item.category === selectedCat;
  });

  return (
    <section id="galeri" className="py-20 bg-[#FAF9F6] border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <ScrollReveal animation="fade-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E2DC]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider mb-1">
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>Dokumentasi Visual</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F3D2E]">
              Galeri Kehidupan Santri dan Fasilitas
            </h2>
            <p className="mt-2 text-sm text-[#55606D]">
              Potret aktivitas ibadah, pembelajaran di kelas dan laboratorium, serta suasana asrama santri.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Filter galeri">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-3 py-2 rounded text-xs font-semibold transition-all min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                  selectedCat === c
                    ? "bg-[#0F3D2E] text-white shadow-sm"
                    : "bg-white text-[#55606D] border border-[#E5E2DC] hover:bg-[#F3F1EC]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <ScrollReveal key={item.id} animation="scale-up" delay={Math.min(idx * 45, 225)}>
            <button
              type="button"
              onClick={() => setPreviewItem(item)}
              aria-label={`Lihat foto: ${item.title}`}
              className="group relative text-left aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#0A291E] border border-[#E5E2DC] shadow-sm cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C5A059] card-lift"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 inset-x-0 p-4 text-white space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] block">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold font-editorial leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#FAF9F6]/80 line-clamp-1">
                  {item.caption}
                </p>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-1.5 rounded-full bg-black/60 text-white">
                  <Eye className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </button>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Preview foto galeri"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setPreviewItem(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setPreviewItem(null);
          }}
        >
          <div
            className="bg-white max-w-3xl w-full rounded-lg overflow-hidden border border-[#E5E2DC] shadow-2xl space-y-4 p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E2DC]">
              <div>
                <span className="text-xs font-bold text-[#85641F] dark:text-[#C5A059] uppercase tracking-wider">
                  {previewItem.category}
                </span>
                <h3 className="text-lg font-bold font-editorial text-[#0F3D2E]">
                  {previewItem.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-2 text-[#55606D] hover:text-[#1E242B] rounded-full hover:bg-[#F3F1EC] min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Tutup pratinjau foto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full rounded bg-[#0A291E] overflow-hidden">
              <Image
                src={previewItem.imageUrl}
                alt={previewItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-contain"
              />
            </div>

            <p className="text-sm text-[#1E242B] leading-relaxed">
              {previewItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
