"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { SiteSettings } from "@/lib/db";
import ScrollReveal from "@/components/ScrollReveal";

interface FooterProps {
  settings: SiteSettings;
  onNavigate?: (sectionId: string) => void;
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-[#0A291E] text-[#FAF9F6] border-t-2 border-[#C5A059]/40 pt-12 pb-8">
      <ScrollReveal animation="fade-up" duration={680}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Info: Identitas & Kontak Madrasah */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          
          {/* Identity & Description */}
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-white border border-[#C5A059] flex items-center justify-center p-1 shadow-sm overflow-hidden relative shrink-0">
                <Image
                  src={settings.logoUrl || "/uploads/logo_ma_full.png"}
                  alt="Logo MA Ihya' As-Sunnah"
                  fill
                  sizes="48px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold font-editorial text-[#FAF9F6] leading-tight">
                  MA IHYA&apos; AS-SUNNAH
                </h3>
                <span className="text-[11px] font-semibold text-[#C5A059] uppercase tracking-wider block">
                  Singkut, Sarolangun, Jambi
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E5E2DC] leading-relaxed">
              Lembaga pendidikan tingkat menengah atas berbasis pesantren yang berkomitmen melahirkan generasi faqih fiddin, beradab mulia, dan unggul dalam penguasaan sains modern.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-2.5 text-xs text-[#E5E2DC] shrink-0 max-w-md pt-2 md:pt-0">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Kontak &amp; Kesekretariatan
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-relaxed">{settings.contact.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
              <span>Telepon: {settings.contact.phone} / WA: {settings.contact.whatsapp}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
              <span>Surel: {settings.contact.email}</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 border-t border-[#C5A059]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5E2DC]/80">
          <p>
            &copy; 2026 MA Ihya&apos; As-Sunnah Singkut. Hak Cipta Dilindungi Undang-Undang.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-[#C5A059] hover:text-white transition-colors"
              aria-label="Kembali ke atas halaman"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
      </ScrollReveal>
    </footer>
  );
}
