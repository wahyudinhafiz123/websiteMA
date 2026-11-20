import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import KalenderAkademik from "@/components/KalenderAkademik";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kalender Akademik & Agenda Pesantren | MA Ihya' As-Sunnah Singkut",
  description:
    "Jadwal resmi pembelajaran kurikulum terintegrasi Kemenag, pembinaan tahfidz 30 juz, ujian semester, kegiatan kepesantrenan, dan kalender libur santri MA Ihya' As-Sunnah Singkut.",
};

export default function KalenderPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      {/* Pengatur Warna Dominan Dinamis & Mode Tampilan */}
      <ThemeStyle {...(db.settings.theme || {})} />

      {/* Header Utama Navigasi */}
      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="kalender"
      />

      {/* Breadcrumb Navigation Bar */}
      <div className="bg-[#FAF9F6] border-b border-[#E5E2DC] py-2.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#55606D]">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#0F3D2E] transition-colors py-1"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Beranda</span>
            </Link>
            <span>/</span>
            <span className="font-bold text-[#0F3D2E]">Kalender Akademik</span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-[#E5E2DC] hover:border-[#C5A059] text-[#0F3D2E] font-semibold transition-all min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Kembali ke Beranda Utama</span>
          </Link>
        </div>
      </div>

      {/* MAIN CONTENT: KALENDER AKADEMIK */}
      <main id="main-content" className="flex-1">
        <KalenderAkademik agendas={db.agendas} settings={db.settings} />
      </main>

      {/* Tombol Melayang & Aksesibilitas */}
      <BackToTop />
      <FloatingWhatsApp
        phoneNumber="6285384780910"
        academicYear={db.settings.ppdb.academicYear}
      />

      {/* Footer Lembaga */}
      <Footer settings={db.settings} />
    </div>
  );
}
