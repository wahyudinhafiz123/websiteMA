"use client";

import React, { useState, useEffect } from "react";
import { Share2, Copy, Check, MessageCircle } from "lucide-react";

interface ShareArticleBarProps {
  title: string;
  urlPath: string;
  excerpt?: string;
  compact?: boolean;
}

export default function ShareArticleBar({
  title,
  urlPath,
  excerpt,
  compact = false,
}: ShareArticleBarProps) {
  const [copied, setCopied] = useState(false);
  const [fullUrl, setFullUrl] = useState(`https://ma.wahyudinhafiz.my.id${urlPath}`);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setFullUrl(`${window.location.origin}${urlPath}`);
    }
  }, [urlPath]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Salin tautan berita:", fullUrl);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: excerpt || title,
          url: fullUrl,
        });
        return;
      } catch {
        return;
      }
    }
    handleCopyLink();
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${title}\n\nBaca selengkapnya:\n${fullUrl}`
  )}`;

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#C5A059] text-xs font-semibold text-[#0F3D2E] transition-colors min-h-[40px]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Tautan Disalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Tautan</span>
            </>
          )}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-semibold transition-colors min-h-[40px]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E2DC] bg-white hover:bg-[#FAF9F6] text-xs font-semibold text-[#55606D] hover:text-[#0F3D2E] transition-colors min-h-[40px]"
          aria-label="Bagikan berita"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Bagikan</span>
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="text-xs font-bold text-[#0F3D2E] block">
          Bagikan Warta Ini
        </span>
        <p className="text-xs text-[#55606D]">
          Salin tautan khusus berita atau kirim langsung ke grup WhatsApp wali santri.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#E5E2DC] bg-white hover:border-[#C5A059] text-xs font-semibold text-[#0F3D2E] transition-colors min-h-[44px]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Tautan Disalin</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Salin Tautan</span>
            </>
          )}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-bold transition-colors min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4 text-[#C5A059]" />
          <span>Bagikan via WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#E5E2DC] bg-white hover:bg-[#F3F1EC] text-xs font-semibold text-[#55606D] hover:text-[#0F3D2E] transition-colors min-h-[44px]"
        >
          <Share2 className="w-4 h-4" />
          <span>Lainnya</span>
        </button>
      </div>
    </div>
  );
}
