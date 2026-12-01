import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import FasilitasKampus from "@/components/FasilitasKampus";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sarana & Fasilitas Kampus | MA Ihya' As-Sunnah Singkut",
  description:
    "Fasilitas lengkap asrama mandiri, masjid 1.000 jama'ah, laboratorium CBT & IPA modern, perpustakaan, dan area olahraga asri MA Ihya' As-Sunnah Singkut.",
};

export default function FasilitasPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="fasilitas"
      />

      <main id="main-content" className="flex-1">
        <FasilitasKampus
          facilities={db.facilities}
          facilityMetrics={db.settings.facilityMetrics}
        />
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
