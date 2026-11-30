"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { getYoutubeEmbedUrl } from "@/lib/post-media";

interface PostMediaGalleryProps {
  title: string;
  mediaType?: "image" | "video";
  videoUrl?: string;
  photos: string[];
}

export default function PostMediaGallery({
  title,
  mediaType,
  videoUrl,
  photos,
}: PostMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safePhotos = photos.length > 0 ? photos : ["/images/hero-santri.jpg"];
  const hasMultiplePhotos = safePhotos.length > 1;
  const activePhoto = safePhotos[activeIndex] || safePhotos[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safePhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safePhotos.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (hasMultiplePhotos && e.key === "ArrowLeft") handlePrev();
      if (hasMultiplePhotos && e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="space-y-4">
      {mediaType === "video" && videoUrl && (
        <div className="relative aspect-[16/9] w-full rounded-xl bg-black overflow-hidden border border-[#E5E2DC]">
          {videoUrl.endsWith(".mp4") ? (
            <video src={videoUrl} controls className="w-full h-full object-cover" />
          ) : (
            <iframe
              src={getYoutubeEmbedUrl(videoUrl)}
              title={title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      )}

      {(mediaType !== "video" || photos.length > 0) && (
        <div className="space-y-3">
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#E5E2DC] bg-[#F3F1EC]">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative w-full h-full block text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              aria-label={`Perbesar foto ${activeIndex + 1} dari ${safePhotos.length}`}
            >
              <Image
                src={activePhoto}
                alt={`${title} — foto ${activeIndex + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </button>

            {hasMultiplePhotos && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              {hasMultiplePhotos && (
                <span className="px-2.5 py-1 rounded-md bg-black/65 text-white text-xs font-semibold">
                  {activeIndex + 1} / {safePhotos.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Lihat foto ukuran penuh"
                className="p-2 rounded-md bg-black/65 hover:bg-black/80 text-white transition-colors"
              >
                <Expand className="w-4 h-4" />
              </button>
            </div>
          </div>

          {hasMultiplePhotos && (
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-[#55606D] block">
                Dokumentasi Foto ({safePhotos.length} foto)
              </span>
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {safePhotos.map((src, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Pilih foto ${idx + 1}`}
                      className={`relative w-24 sm:w-28 aspect-[16/10] shrink-0 rounded-lg overflow-hidden border transition-all ${
                        isActive
                          ? "border-[#0F3D2E] ring-2 ring-[#C5A059]"
                          : "border-[#E5E2DC] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${title} thumbnail ${idx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Penampil foto ukuran penuh"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Tutup foto"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <X className="w-6 h-6" />
          </button>

          {hasMultiplePhotos && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Foto sebelumnya"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Foto berikutnya"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="relative max-w-5xl w-full max-h-[85vh] aspect-[16/10]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activePhoto}
              alt={`${title} — foto ${activeIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {hasMultiplePhotos && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/70 text-white text-xs font-semibold">
              {activeIndex + 1} / {safePhotos.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
