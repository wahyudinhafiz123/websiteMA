import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import KontakSection from "@/components/KontakSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak & Lokasi Lembaga | MA Ihya' As-Sunnah Singkut",
  description:
    "Alamat lengkap kampus, peta Google Maps, kontak layanan WhatsApp Tata Usaha, dan formulir pengiriman pesan resmi ke MA Ihya' As-Sunnah Singkut.",
};

export default function KontakPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="kontak"
      />

      <main id="main-content" className="flex-1">
        <KontakSection settings={db.settings} />
      </main>

      <BackToTop />
      <FloatingWhatsApp
        phoneNumber="6285384780910"
        academicYear={db.settings.ppdb.academicYear}
      />
      <Footer settings={db.settings} />
    </div>
  );
}
