"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PopupBannerConfig } from "@/lib/db";
import {
  X,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Bell,
  Calendar,
  CheckCircle2,
} from "lucide-react";

interface PopupBannerProps {
  config?: PopupBannerConfig;
  onNavigate?: (sectionId: string) => void;
  isPreview?: boolean;
  onClose?: () => void;
}

export default function PopupBanner({ config, onNavigate, isPreview = false, onClose }: PopupBannerProps) {
  const [isOpen, setIsOpen] = useState(isPreview);
  const [dontShowToday, setDontShowToday] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (isPreview) {
      setIsOpen(true);
      return;
    }

    if (!config || !config.enabled) return;

    // Cek apakah pengunjung sudah memilih "Jangan tampilkan lagi hari ini"
    try {
      const dismissUntil = localStorage.getItem("dismiss_ma_popup_date");
      const todayStr = new Date().toISOString().slice(0, 10);
      if (dismissUntil === todayStr) {
        return;
      }

      // Cek apakah hanya tampil sekali per sesi browser
      if (config.showOncePerSession !== false) {
        const hasSeenSession = sessionStorage.getItem("has_seen_ma_popup_session");
        if (hasSeenSession) {
          return;
        }
      }
    } catch (e) {
      // Fallback jika storage diblokir
    }

    // Tampilkan dengan jeda halus agar halaman termuat nyaman lebih dulu
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 700);

    return () => clearTimeout(timer);
  }, [config, isPreview]);

  // Listener tombol Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) {
      onClose();
    }
    if (isPreview) return;

    try {
      sessionStorage.setItem("has_seen_ma_popup_session", "true");
      if (dontShowToday) {
        const todayStr = new Date().toISOString().slice(0, 10);
        localStorage.setItem("dismiss_ma_popup_date", todayStr);
      }
    } catch (e) {
      // Silent catch
    }
  };

  const handleButtonClick = (url: string, e: React.MouseEvent) => {
    handleClose();
    if (url.startsWith("#")) {
      const targetId = url.replace("#", "");
      if (onNavigate) {
        e.preventDefault();
        onNavigate(targetId);
      }
    }
  };

  if (!mounted || !isOpen || !config || (!isPreview && !config.enabled)) {
    return null;
  }

  const isExternalPrimary = config.buttonLink.startsWith("http") || config.buttonLink.startsWith("wa.me");
  const isExternalSecondary = config.secondaryButtonLink?.startsWith("http") || config.secondaryButtonLink?.startsWith("wa.me");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-banner-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-lg md:max-w-xl bg-white dark:bg-[#141b18] rounded-2xl border border-[#C5A059]/40 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-scale-up">
        {/* Banner Mode Pratinjau Admin */}
        {isPreview && (
          <div className="bg-amber-500 text-slate-950 text-[11px] font-bold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-1.5 z-40 shrink-0 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MODE PRATINJAU ADMIN — Simulasi Dialog Pengunjung</span>
          </div>
        )}
        
        {/* Tombol Tutup Melayang di Pojok Kanan Atas */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          aria-label="Tutup pengumuman"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gambar Poster / Flyer Pengumuman (Jika Dikonfigurasi) */}
        {config.imageUrl && (
          <div className="relative aspect-[16/9] sm:aspect-[16/8] w-full bg-[#0A291E] overflow-hidden shrink-0">
            <Image
              src={config.imageUrl}
              alt={config.title}
              fill
              sizes="(max-width: 640px) 100vw, 600px"
              priority
              className="object-cover"
              onError={(e) => {
                // Fallback jika gambar gagal dimuat
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Badge Kategori Menempel di Atas Gambar */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F3D2E]/90 border border-[#C5A059] text-[#C5A059] text-[11px] sm:text-xs font-bold tracking-wider uppercase shadow-md backdrop-blur-xs">
                <Sparkles className="w-3 h-3 text-[#C5A059]" />
                <span>{config.badge || "PENGUMUMAN RESMI"}</span>
              </span>

              {config.subtitle && (
                <span className="hidden sm:inline-block text-[11px] font-semibold text-white/90 bg-black/40 px-2.5 py-0.5 rounded-full border border-white/20">
                  {config.subtitle}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Konten Text Pengumuman */}
        <div className="p-5 sm:p-7 space-y-4 overflow-y-auto flex-1">
          {/* Badge jika tidak ada gambar */}
          {!config.imageUrl && (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F3D2E] text-[#C5A059] border border-[#C5A059]/40 text-xs font-bold tracking-wider uppercase shadow-xs">
                <Bell className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{config.badge || "PENGUMUMAN RESMI"}</span>
              </span>
              {config.subtitle && (
                <span className="text-xs font-semibold text-[#55606D] dark:text-[#A0AEC0]">
                  • {config.subtitle}
                </span>
              )}
            </div>
          )}

          {/* Judul Utama */}
          <div className="space-y-1">
            <h3
              id="popup-banner-title"
              className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] dark:text-[#F7F3E9] leading-snug tracking-tight"
            >
              {config.title}
            </h3>
            {config.imageUrl && config.subtitle && (
              <p className="sm:hidden text-xs font-semibold text-[#C5A059]">
                {config.subtitle}
              </p>
            )}
          </div>

          {/* Deskripsi Lengkap */}
          <div className="text-xs sm:text-sm text-[#55606D] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line">
            {config.content}
          </div>

          {/* Tombol Aksi (Call To Actions) */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            {/* Tombol Utama */}
            {isExternalPrimary ? (
              <a
                href={config.buttonLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleButtonClick(config.buttonLink, e)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0F3D2E] hover:bg-[#0A291E] border border-[#0F3D2E] hover:border-[#C5A059] transition-all shadow-md min-h-[44px]"
              >
                <span>{config.buttonText || "Buka Informasi"}</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </a>
            ) : (
              <Link
                href={config.buttonLink}
                onClick={(e) => handleButtonClick(config.buttonLink, e)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0F3D2E] hover:bg-[#0A291E] border border-[#0F3D2E] hover:border-[#C5A059] transition-all shadow-md min-h-[44px]"
              >
                <span>{config.buttonText || "Buka Informasi"}</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </Link>
            )}

            {/* Tombol Sekunder (Opsional) */}
            {config.secondaryButtonText && (
              isExternalSecondary ? (
                <a
                  href={config.secondaryButtonLink || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#0F3D2E] dark:text-[#FAF9F6] bg-[#FAF9F6] dark:bg-white/10 hover:bg-[#F3F1EC] dark:hover:bg-white/20 border border-[#E5E2DC] dark:border-white/20 transition-all min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{config.secondaryButtonText}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#55606D] dark:text-[#A0AEC0] hover:bg-[#F3F1EC] dark:hover:bg-white/10 transition-all min-h-[44px]"
                >
                  <span>{config.secondaryButtonText}</span>
                </button>
              )
            )}
          </div>

          {/* Footer: Opsi Jangan Tampilkan Lagi Hari Ini */}
          <div className="pt-2 border-t border-[#E5E2DC] dark:border-white/10 flex items-center justify-between text-[11px] text-[#55606D] dark:text-[#A0AEC0]">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontShowToday}
                onChange={(e) => setDontShowToday(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-[#E5E2DC] text-[#0F3D2E] focus:ring-[#C5A059]"
              />
              <span>Jangan tampilkan lagi hari ini</span>
            </label>

            <button
              type="button"
              onClick={handleClose}
              className="text-[#0F3D2E] dark:text-[#C5A059] hover:underline font-medium"
            >
              Lewati &amp; Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
