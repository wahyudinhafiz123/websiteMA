"use client";

import React, { useState, useEffect } from "react";
import { Share2, Copy, Check, MessageCircle, Link2 } from "lucide-react";
import { buildShareMessage, buildShareTeaser } from "@/lib/post-media";

interface ShareArticleBarProps {
  title: string;
  urlPath: string;
  excerpt?: string;
  content?: string;
  compact?: boolean;
}

export default function ShareArticleBar({
  title,
  urlPath,
  excerpt,
  content,
  compact = false,
}: ShareArticleBarProps) {
  const [copiedMode, setCopiedMode] = useState<"message" | "url" | null>(null);
  const [fullUrl, setFullUrl] = useState(
    `${process.env.NEXT_PUBLIC_SITE_URL || "https://maihyaassunnah.my.id"}${urlPath}`
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      setFullUrl(`${window.location.origin}${urlPath}`);
    }
  }, [urlPath]);

  const shareMessage = buildShareMessage(title, fullUrl, excerpt, content);
  const shareTeaser = buildShareTeaser(excerpt, content, 180);

  const handleCopy = async (mode: "message" | "url") => {
    const payload = mode === "message" ? shareMessage : fullUrl;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 2500);
    } catch {
      window.prompt("Salin teks berikut:", payload);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: shareTeaser ? `${shareTeaser}\n\nBaca selengkapnya:` : title,
          url: fullUrl,
        });
        return;
      } catch {
        return;
      }
    }
    handleCopy("message");
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-semibold transition-colors min-h-[40px]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Bagikan WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => handleCopy("message")}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#C5A059] text-xs font-semibold text-[#0F3D2E] transition-colors min-h-[40px]"
        >
          {copiedMode === "message" ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Teks &amp; Link Disalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Info &amp; Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCopy("url")}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E2DC] bg-white hover:bg-[#FAF9F6] text-xs font-semibold text-[#55606D] hover:text-[#0F3D2E] transition-colors min-h-[40px]"
          aria-label="Salin tautan saja"
        >
          {copiedMode === "url" ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>URL Disalin</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5" />
              <span>Salin URL</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E2DC] bg-white hover:bg-[#FAF9F6] text-xs font-semibold text-[#55606D] hover:text-[#0F3D2E] transition-colors min-h-[40px]"
          aria-label="Bagikan melalui aplikasi lain"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Lainnya</span>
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
          Sertakan judul dan cuplikan berita singkat otomatis saat membagikan tautan ke WhatsApp atau media sosial.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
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
          onClick={() => handleCopy("message")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#E5E2DC] bg-white hover:border-[#C5A059] text-xs font-semibold text-[#0F3D2E] transition-colors min-h-[44px]"
        >
          {copiedMode === "message" ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Teks &amp; Link Disalin</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Salin Info &amp; Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCopy("url")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#E5E2DC] bg-white hover:bg-[#F3F1EC] text-xs font-semibold text-[#55606D] hover:text-[#0F3D2E] transition-colors min-h-[44px]"
        >
          {copiedMode === "url" ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>URL Disalin</span>
            </>
          ) : (
            <>
              <Link2 className="w-4 h-4" />
              <span>URL Saja</span>
            </>
          )}
        </button>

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
