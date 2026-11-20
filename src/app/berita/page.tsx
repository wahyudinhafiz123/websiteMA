import React from "react";
import { getDatabase } from "@/lib/db";
import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import WartaAgenda from "@/components/WartaAgenda";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import { Newspaper } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Warta & Agenda Kegiatan Santri | MA Ihya' As-Sunnah Singkut",
  description:
    "Portal berita resmi, agenda kegiatan, pengumuman akademik, dan artikel ilmiah MA Ihya' As-Sunnah Singkut, Sarolangun, Jambi.",
};

export default function BeritaPage() {
  const db = getDatabase();
  const publishedPosts = db.posts.filter((p) => p.status === "published");

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="berita"
      />

      <PageBanner
        badge="Warta & Agenda Resmi"
        title="Warta, Artikel & Agenda Kegiatan"
        subtitle="Liputan resmi seputar dinamika kepesantrenan, capaian prestasi santri, agenda dakwah, dan kajian keilmuan madrasah."
        icon={Newspaper}
      />

      <main id="main-content" className="flex-1">
        <WartaAgenda posts={publishedPosts} agendas={db.agendas} />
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
