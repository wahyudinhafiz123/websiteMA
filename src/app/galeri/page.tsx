import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import GaleriSantri from "@/components/GaleriSantri";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galeri Foto Dokumentasi Santri | MA Ihya' As-Sunnah Singkut",
  description:
    "Dokumentasi visual kegiatan halaqah tahfidz Al-Qur'an, praktikum sains, olahraga sunnah, rihlah, dan kehidupan berasrama santri MA Ihya' As-Sunnah Singkut.",
};

export default function GaleriPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="galeri"
      />

      <main id="main-content" className="flex-1">
        <GaleriSantri galleryItems={db.gallery} />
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
