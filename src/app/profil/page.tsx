import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import StatsAndMudir from "@/components/StatsAndMudir";
import PilarPendidikan from "@/components/PilarPendidikan";
import MitraKerjasama from "@/components/MitraKerjasama";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import { Award } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profil Madrasah & Pilar Pendidikan | MA Ihya' As-Sunnah Singkut",
  description:
    "Mengenal lebih dekat MA Ihya' As-Sunnah Singkut: Visi, misi, akreditasi B, sambutan Kepala Madrasah, dan 4 pilar kurikulum terpadu pesantren.",
};

export default function ProfilPage() {
  const db = getDatabase();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="profil"
      />

      <PageBanner
        badge="Profil Kelembagaan"
        title="Profil Madrasah & Pilar Pendidikan"
        subtitle="Mengenal visi keislaman, akreditasi resmi, sambutan pimpinan, dan 4 pilar kurikulum pesantren."
        icon={Award}
      />

      <main id="main-content" className="flex-1">
        <StatsAndMudir
          settings={db.settings}
          totalStudents={db.studentStats.totalStudents}
          totalClasses={db.studentStats.totalClasses}
          totalStaff={db.staff.length}
          totalAlumni={db.alumniRecords.length}
        />

        <section id="akademik">
          <PilarPendidikan pillars={db.educationPillars} />
        </section>

        <section className="bg-white py-3 sm:py-6 border-b border-[#E5E2DC]">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <MitraKerjasama partners={db.partners} />
          </div>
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
