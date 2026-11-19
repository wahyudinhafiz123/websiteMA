"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  academicYear?: string;
}

export default function FloatingWhatsApp({
  phoneNumber = "6282281934988",
  academicYear = "2026/2027",
}: FloatingWhatsAppProps) {
  const [dismissed, setDismissed] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Panitia PPDB MA Ihya' As-Sunnah Singkut. Saya calon wali santri ingin berkonsultasi mengenai pendaftaran santri baru tahun ajaran ${academicYear}.`
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  return (
    <aside
      aria-label="Konsultasi WhatsApp Calon Wali Santri"
      className="fixed bottom-6 left-6 z-40 flex items-center gap-2 group animate-fade-up"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi Pendaftaran Santri Baru via WhatsApp"
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white border-2 border-white min-h-[44px]"
      >
        <span className="relative flex h-3 w-3 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366] shrink-0" aria-hidden="true" />
        <div className="flex flex-col text-left">
          <span className="text-xs font-bold leading-tight">
            Konsultasi PPDB Online
          </span>
          <span className="text-[10px] text-white/90 leading-tight hidden sm:inline">
            Respon Cepat Panitia Asatidz
          </span>
        </div>
      </a>

      {!dismissed && (
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Tutup notifikasi WhatsApp"
          className="w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors min-h-[28px] min-w-[28px]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </aside>
  );
}
