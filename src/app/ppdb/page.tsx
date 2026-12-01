import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import PPDBSection from "@/components/PPDBSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Penerimaan Peserta Didik Baru (PPDB Online) | MA Ihya' As-Sunnah Singkut",
  description:
    "Pendaftaran online santri baru putra & putri, alur pendaftaran, syarat berkas, dan layanan cek status verifikasi pendaftaran MA Ihya' As-Sunnah Singkut.",
};

export default function PPDBPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="ppdb"
      />

      <main id="main-content" className="flex-1">
        <PPDBSection settings={db.settings} />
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
