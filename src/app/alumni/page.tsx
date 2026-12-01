import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import PrestasiAlumni from "@/components/PrestasiAlumni";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Alumni & Prestasi Studi Lanjut | MA Ihya' As-Sunnah Singkut",
  description:
    "Jejak langkah alumni MA Ihya' As-Sunnah Singkut yang menembus perguruan tinggi Timur Tengah, Perguruan Tinggi Negeri favorit, serta program beasiswa tahfidz.",
};

export default function AlumniPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="alumni"
      />

      <main id="main-content" className="flex-1">
        <PrestasiAlumni alumni={db.alumniRecords} />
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
