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
        className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#157A3D] hover:bg-[#106130] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#C5A059] border-2 border-white group"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
      </a>
    </aside>
  );
}
