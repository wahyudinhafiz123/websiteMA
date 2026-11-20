"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  academicYear?: string;
}

export default function FloatingWhatsApp({
  phoneNumber = "6285384780910",
  academicYear = "2026/2027",
}: FloatingWhatsAppProps) {
  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Admin MA Ihya' As-Sunnah Singkut. Saya ingin bertanya informasi seputar madrasah dan pendaftaran santri baru TA ${academicYear}.`
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  return (
    <aside
      aria-label="Konsultasi WhatsApp Admin Madrasah"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Tanya Admin via WhatsApp"
        aria-label="Tanya Admin via WhatsApp"
        className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-white border-2 border-white group"
      >
        <span className="animate-ping absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-white opacity-80" />
        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#0F3D2E] border border-white" />
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-[#25D366]" aria-hidden="true" />
      </a>
    </aside>
  );
}
