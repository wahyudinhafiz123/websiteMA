import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

interface PageBannerProps {
  badge: string;
  title: string;
  subtitle: string;
  icon?: React.ElementType;
  parentLabel?: string;
  parentHref?: string;
}

export default function PageBanner({
  badge,
  title,
  subtitle,
  icon: Icon,
  parentLabel,
  parentHref,
}: PageBannerProps) {
  return (
    <div className="bg-[#FAF9F6] border-b border-[#E5E2DC]">
      {/* Breadcrumb Navigation Bar */}
      <div className="py-2.5 px-4 sm:px-8 border-b border-[#E5E2DC]/70 bg-white/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#55606D]">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#0F3D2E] transition-colors py-1 focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Beranda</span>
            </Link>
            {parentLabel && parentHref && (
              <>
                <span className="text-[#C5A059]/60">/</span>
                <Link
                  href={parentHref}
                  className="hover:text-[#0F3D2E] transition-colors py-1 focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
                >
                  {parentLabel}
                </Link>
              </>
            )}
            <span className="text-[#C5A059]/60">/</span>
            <span className="font-bold text-[#0F3D2E]">{title}</span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-[#E5E2DC] hover:border-[#C5A059] text-[#0F3D2E] font-semibold transition-all shadow-2xs hover:shadow-xs min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="hidden sm:inline">Kembali ke Beranda Utama</span>
            <span className="sm:hidden">Beranda</span>
          </Link>
        </div>
      </div>

      {/* Hero Page Title */}
      <div className="py-8 sm:py-12 px-4 sm:px-8 relative overflow-hidden bg-radial-[at_top_right] from-[#C5A059]/10 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0F3D2E] text-white text-xs font-bold tracking-wider uppercase shadow-xs">
            {Icon && <Icon className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />}
            <span>{badge}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold font-editorial text-[#0F3D2E] tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#55606D] max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
