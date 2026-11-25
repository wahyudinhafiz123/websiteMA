import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import DirektoriGTK from "@/components/DirektoriGTK";
import PrestasiAlumni from "@/components/PrestasiAlumni";
import DataSiswa from "@/components/DataSiswa";
import JadwalSantri from "@/components/JadwalSantri";
import EkstrakurikulerSection from "@/components/EkstrakurikulerSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import { Users, Award, GraduationCap, Clock, Trophy } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Siswa, Guru & Prestasi Santri | MA Ihya' As-Sunnah Singkut",
  description:
    "Direktori pendidik dan dewan asatidz, rekapitulasi data santri, jejak prestasi alumni ke Timur Tengah & PTN, rutinitas 24 jam, serta ragam ekstrakurikuler.",
};

export default function SiswaGuruPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="siswa-guru"
      />

      <PageBanner
        badge="Siswa & Pendidik"
        title="Direktori Asatidz, Santri & Prestasi"
        subtitle="Profil dewan guru lulusan Timur Tengah dan PTN ternama, sebaran data kependudukan santri, jejak prestasi kelulusan alumni, rutinitas 24 jam, dan ekstrakurikuler."
        icon={Users}
      />

      {/* Navigasi Cepat Antar Sub-Bagian */}
      <div className="bg-white border-b border-[#E5E2DC] sticky top-20 z-20 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center gap-2 overflow-x-auto scrollbar-none text-xs font-semibold">
          <span className="text-[#55606D] shrink-0 mr-1 text-[11px] uppercase tracking-wider">
            Lompat ke:
          </span>
          <a
            href="#gtk"
            className="px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#0F3D2E] text-[#0F3D2E] hover:text-[#C5A059] border border-[#E5E2DC] transition-all shrink-0 flex items-center gap-1.5 min-h-[32px]"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Dewan Guru (GTK)</span>
          </a>
          <a
            href="#prestasi"
            className="px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#0F3D2E] text-[#0F3D2E] hover:text-[#C5A059] border border-[#E5E2DC] transition-all shrink-0 flex items-center gap-1.5 min-h-[32px]"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Prestasi & Alumni</span>
          </a>
          <a
            href="#data-siswa"
            className="px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#0F3D2E] text-[#0F3D2E] hover:text-[#C5A059] border border-[#E5E2DC] transition-all shrink-0 flex items-center gap-1.5 min-h-[32px]"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Data Siswa</span>
          </a>
          <a
            href="#jadwal-santri"
            className="px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#0F3D2E] text-[#0F3D2E] hover:text-[#C5A059] border border-[#E5E2DC] transition-all shrink-0 flex items-center gap-1.5 min-h-[32px]"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Kegiatan 24 Jam</span>
          </a>
          <a
            href="#ekstrakurikuler"
            className="px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#0F3D2E] text-[#0F3D2E] hover:text-[#C5A059] border border-[#E5E2DC] transition-all shrink-0 flex items-center gap-1.5 min-h-[44px]"
          >
            <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ekstrakurikuler</span>
          </a>
        </div>
      </div>

      <main id="main-content" className="flex-1 space-y-12 py-6">
        {/* 1. Dewan Guru & Tenaga Kependidikan */}
        <section id="gtk" className="scroll-mt-36">
          <DirektoriGTK staffList={db.staff} />
        </section>

        {/* 2. Prestasi Santri & Alumni */}
        <section id="prestasi" className="scroll-mt-36">
          <PrestasiAlumni alumni={db.alumniRecords} />
        </section>

        {/* 3. Data & Demografi Santri */}
        <section id="data-siswa" className="scroll-mt-36">
          <DataSiswa stats={db.studentStats} />
        </section>

        {/* 4. Rutinitas 24 Jam Kehidupan Pesantren */}
        <section id="jadwal-santri" className="scroll-mt-36">
          <JadwalSantri schedules={db.dailySchedules} />
        </section>

        {/* 5. Ekstrakurikuler Santri */}
        <section id="ekstrakurikuler" className="scroll-mt-36">
          <EkstrakurikulerSection items={db.extracurriculars} />
        </section>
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
