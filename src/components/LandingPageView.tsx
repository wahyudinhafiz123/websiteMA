"use client";

import React, { useEffect, useState } from "react";
import { DatabaseSchema } from "@/lib/db";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WartaAgenda from "@/components/WartaAgenda";
import StatsAndMudir from "@/components/StatsAndMudir";
import PilarPendidikan from "@/components/PilarPendidikan";
import JadwalSantri from "@/components/JadwalSantri";
import PrestasiAlumni from "@/components/PrestasiAlumni";
import FasilitasKampus from "@/components/FasilitasKampus";
import PPDBSection from "@/components/PPDBSection";
import DirektoriGTK from "@/components/DirektoriGTK";
import GaleriSantri from "@/components/GaleriSantri";
import KontakSection from "@/components/KontakSection";
import DataSiswa from "@/components/DataSiswa";
import EkstrakurikulerSection from "@/components/EkstrakurikulerSection";
import WaliSantriHighlights from "@/components/WaliSantriHighlights";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ScrollReveal from "@/components/ScrollReveal";
import ThemeStyle from "@/components/ThemeStyle";
import KalenderAkademik from "@/components/KalenderAkademik";
import {
  Calendar,
  Award,
  BookOpen,
  Clock,
  GraduationCap,
  Building2,
  FileText,
  Users,
  Image as ImageIcon,
  MapPin,
  X,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface LandingPageViewProps {
  db: DatabaseSchema;
}

export default function LandingPageView({ db }: LandingPageViewProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [liveDb, setLiveDb] = useState<DatabaseSchema>(db);

  // Sync state whenever prop changes
  useEffect(() => {
    setLiveDb(db);
  }, [db]);

  // Real-time synchronization: sync whenever user switches tabs back or every 4 seconds
  useEffect(() => {
    const syncFreshData = async () => {
      try {
        const res = await fetch("/api/data", { cache: "no-store" });
        const json = await res.json();
        if (json.success && json.data) {
          setLiveDb((prev) => ({
            ...prev,
            ...json.data,
          }));
        }
      } catch (e) {
        // silently fallback
      }
    };

    window.addEventListener("focus", syncFreshData);
    const interval = setInterval(syncFreshData, 4000);
    return () => {
      window.removeEventListener("focus", syncFreshData);
      clearInterval(interval);
    };
  }, []);

  const sectionsConfig: Record<
    string,
    { title: string; subtitle: string; icon: React.ElementType; badge: string; group?: string }
  > = {
    profil: {
      title: "Profil Madrasah & Kalam Mudir",
      subtitle: "Visi, misi, akreditasi B, dan kalam dari Kepala Madrasah",
      icon: Award,
      badge: "Profil & Mudir",
      group: "Profil",
    },
    akademik: {
      title: "Pilar Pendidikan Terpadu",
      subtitle: "Tahfidz 30 juz, bahasa Arab-Inggris aktif, kitab turats, dan sains modern",
      icon: BookOpen,
      badge: "Pilar Pendidikan",
      group: "Profil",
    },
    prestasi: {
      title: "Prestasi Santri & Jejak Alumni",
      subtitle: "Kelulusan ke Universitas Islam Madinah, Al-Azhar Mesir, PTN, dan beasiswa",
      icon: Award,
      badge: "Prestasi Alumni",
      group: "Siswa & Guru",
    },
    gtk: {
      title: "Direktori Guru & Tenaga Kependidikan",
      subtitle: "Dewan asatidz dan pendidik bersertifikasi lulusan Timur Tengah dan PTN",
      icon: Users,
      badge: "Data Guru (GTK)",
      group: "Siswa & Guru",
    },
    "data-siswa": {
      title: "Data & Statistik Kependudukan Santri",
      subtitle: "Rekapitulasi 486 santri mukim, distribusi kelas X-XII, dan capaian tahfidz",
      icon: GraduationCap,
      badge: "Data Siswa",
      group: "Siswa & Guru",
    },
    "jadwal-santri": {
      title: "24 Jam Kehidupan Santri di Pesantren",
      subtitle: "Jadwal rutinitas terpadu ibadah fajar, sains, bahasa, dan istirahat",
      icon: Clock,
      badge: "Kegiatan 24 Jam",
      group: "Siswa & Guru",
    },
    ekstrakurikuler: {
      title: "Kegiatan Ekstrakurikuler Santri Pesantren",
      subtitle: "Panahan sunnah, bela diri thifan, klub riset KSM, muhadharah 3 bahasa, dan kaligrafi",
      icon: Sparkles,
      badge: "Ekstrakurikuler",
      group: "Siswa & Guru",
    },
    fasilitas: {
      title: "Sarana & Prasarana Kampus",
      subtitle: "Masjid 1.000 jama'ah, asrama mandiri, laboratorium CBT & IPA, perpustakaan",
      icon: Building2,
      badge: "Fasilitas Kampus",
    },
    ppdb: {
      title: "Penerimaan Peserta Didik Baru (PPDB Online)",
      subtitle: "Formulir pendaftaran resmi, cek status kelulusan berkas, alur & syarat",
      icon: FileText,
      badge: "PPDB Online 2026/2027",
    },
    galeri: {
      title: "Galeri Dokumentasi Kampus",
      subtitle: "Potret halaqah Al-Qur'an, kegiatan praktikum sains, olahraga, dan asrama",
      icon: ImageIcon,
      badge: "Galeri Foto",
    },
    kontak: {
      title: "Kontak & Lokasi Kampus",
      subtitle: "Alamat madrasah di Singkut, nomor telepon kantor, dan layanan WhatsApp",
      icon: MapPin,
      badge: "Kontak & Lokasi",
    },
    kalender: {
      title: "Kalender Akademik & Agenda Pesantren",
      subtitle: "Jadwal resmi pembelajaran kurikulum Kemenag, kepesantrenan, ujian, dan kalender libur santri",
      icon: Calendar,
      badge: "Kalender Akademik",
    },
  };

  const scrollToElement = (id: string) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  };

  const handleNavigate = (id: string) => {
    if (id === "beranda") {
      setActiveSection(null);
      setShowAll(false);
      window.location.hash = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (id === "berita") {
      setActiveSection(null);
      setShowAll(false);
      scrollToElement("berita");
      return;
    }

    if (id === "semua") {
      setShowAll(true);
      setActiveSection(null);
      scrollToElement("profil");
      return;
    }

    // Set active section
    setShowAll(false);
    setActiveSection(id);
    window.location.hash = id;
    scrollToElement("section-viewer");
  };

  // Sync hash on mount
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) {
        setActiveSection(null);
        setShowAll(false);
        return;
      }

      if (hash === "semua") {
        setShowAll(true);
        setActiveSection(null);
        return;
      }

      if (hash === "berita") {
        setActiveSection(null);
        setShowAll(false);
        scrollToElement("berita");
        return;
      }

      if (sectionsConfig[hash]) {
        setActiveSection(hash);
        setShowAll(false);
        scrollToElement("section-viewer");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const currentMeta = activeSection ? sectionsConfig[activeSection] : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      {/* Pengatur Warna Dominan Dinamis & Mode Tampilan */}
      <ThemeStyle {...(liveDb.settings.theme || {})} />

      {/* Header dengan menu baru Siswa & Guru (Dropdown) */}
      <Header
        logoUrl={liveDb.settings.logoUrl}
        tickerText={liveDb.settings.ppdb.infoNotice}
        runningText={liveDb.settings.runningText}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main id="main-content" className="flex-1">
        {/* BAGIAN 1: BERANDA (Hero Section) - Selalu Ditampilkan */}
        <HeroSection settings={liveDb.settings} onNavigate={handleNavigate} />

        {/* BAGIAN 2: BERITA TERKINI & AGENDA - Selalu Ditampilkan di Landing Page Awal */}
        <WartaAgenda
          posts={liveDb.posts.filter((p) => p.status === "published")}
          agendas={liveDb.agendas}
          onNavigate={handleNavigate}
        />

        {/* STATE A: KONDISI AWAL (Hanya Beranda & Berita yang Tampil) */}
        {!activeSection && !showAll && (
          <>
            {/* Sentuhan Khusus Calon Wali Santri: 5 Kepastian & Alur PPDB */}
            <WaliSantriHighlights
              academicYear={liveDb.settings.ppdb.academicYear}
              partners={liveDb.partners}
              onNavigate={handleNavigate}
            />

            {/* Bagian Jelajahi Topik / Mode Panjang (Desktop Only) */}
            <section className="hidden lg:block py-14 bg-[#FAF9F6] border-b border-[#E5E2DC]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
                <div className="max-w-3xl mx-auto space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F3F1EC] text-xs font-bold text-[#0F3D2E] tracking-wider uppercase border border-[#E5E2DC]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span>Jelajahi Informasi Lebih Lanjut</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold font-editorial text-[#0F3D2E]">
                    Pilih Menu di Atas atau Jelajahi Topik di Bawah Ini
                  </h2>
                  <p className="text-xs sm:text-sm text-[#55606D] max-w-xl mx-auto leading-relaxed">
                    Sesuai preferensi Anda, halaman awal berfokus pada Beranda &amp; Warta Resmi. Anda dapat membuka rincian profil, kurikulum, fasilitas, atau data kependudukan santri secara instan.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto text-left">
                  {Object.entries(sectionsConfig).map(([key, item]) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleNavigate(key)}
                        className="p-4 rounded-lg bg-white border border-[#E5E2DC] hover:border-[#C5A059] hover:shadow-md transition-all group flex flex-col justify-between min-h-[110px] text-left card-lift focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="w-8 h-8 rounded bg-[#F3F1EC] group-hover:bg-[#0F3D2E] flex items-center justify-center transition-colors">
                              <IconComp className="w-4 h-4 text-[#0F3D2E] group-hover:text-[#C5A059] transition-colors" />
                            </div>
                            <span className="text-[10px] font-bold text-[#55606D] uppercase tracking-wider">
                              {item.group || "Menu"}
                            </span>
                          </div>
                          <h3 className="font-bold text-xs sm:text-sm text-[#0F3D2E] group-hover:text-[#B38E46] transition-colors line-clamp-1">
                            {item.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1 text-[11px] font-semibold text-[#C5A059] group-hover:translate-x-1 transition-transform pt-2">
                          <span>Buka Halaman</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => handleNavigate("semua")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm min-h-[44px]"
                  >
                    <Layers className="w-4 h-4 text-[#C5A059]" />
                    <span>Tampilkan Seluruh Informasi Lembaga (Mode Panjang)</span>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* STATE B: TAMPILKAN BAGIAN TERTENTU (SESUAI NAVIGASI) */}
        {activeSection && currentMeta && (
          <div id="section-viewer" className="animate-fade-up">
            {/* Header Konfirmasi Bagian Aktif */}
            <div className="bg-[#0F3D2E] text-white py-4 px-4 sm:px-8 border-b border-[#C5A059]/40 sticky top-20 z-30 shadow-md">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-[#0A291E] border border-[#C5A059] flex items-center justify-center shrink-0">
                    {React.createElement(currentMeta.icon, {
                      className: "w-4 h-4 text-[#C5A059]",
                    })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
                        Menampilkan Menu
                      </span>
                      {currentMeta.group && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/10 text-[#FAF9F6] font-semibold">
                          Sub-menu {currentMeta.group}
                        </span>
                      )}
                    </div>
                    <h2 className="text-sm sm:text-base font-bold font-editorial text-[#FAF9F6]">
                      {currentMeta.title}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate("semua")}
                    className="px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#FAF9F6] border border-white/20 transition-all min-h-[44px]"
                  >
                    Buka Seluruh Halaman
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate("beranda")}
                    className="px-4 py-1.5 rounded text-xs font-bold bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]"
                  >
                    <X className="w-4 h-4" />
                    <span>Tutup (Kembali ke Beranda)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Render Bagian Sesuai Pilihan */}
            <ScrollReveal animation="fade-up">
              {activeSection === "profil" && <StatsAndMudir settings={liveDb.settings} />}
              {activeSection === "akademik" && <PilarPendidikan />}
              {activeSection === "prestasi" && (
                <PrestasiAlumni alumni={liveDb.alumniRecords} />
              )}
              {activeSection === "gtk" && <DirektoriGTK staffList={liveDb.staff} />}
              {activeSection === "data-siswa" && <DataSiswa stats={liveDb.studentStats} />}
              {activeSection === "jadwal-santri" && (
                <JadwalSantri schedules={liveDb.dailySchedules} />
              )}
              {activeSection === "ekstrakurikuler" && (
                <EkstrakurikulerSection items={liveDb.extracurriculars} />
              )}
              {activeSection === "fasilitas" && (
                <FasilitasKampus
                  facilities={liveDb.facilities}
                  facilityMetrics={liveDb.settings.facilityMetrics}
                />
              )}
              {activeSection === "ppdb" && <PPDBSection settings={liveDb.settings} />}
              {activeSection === "galeri" && (
                <GaleriSantri galleryItems={liveDb.gallery} />
              )}
              {activeSection === "kontak" && <KontakSection settings={liveDb.settings} />}
              {activeSection === "kalender" && (
                <KalenderAkademik agendas={liveDb.agendas} settings={liveDb.settings} />
              )}
            </ScrollReveal>

            {/* Bilah Bawah Setelah Membaca */}
            <div className="bg-[#FAF9F6] py-6 px-4 border-t border-[#E5E2DC] text-center">
              <div className="max-w-md mx-auto space-y-3">
                <p className="text-xs text-[#55606D]">
                  Selesai melihat informasi bagian ini?
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate("beranda")}
                    className="px-4 py-2 rounded bg-[#0F3D2E] hover:bg-[#0A291E] text-white text-xs font-semibold min-h-[44px]"
                  >
                    Tutup &amp; Kembali ke Atas
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate("semua")}
                    className="px-4 py-2 rounded bg-white hover:bg-[#F3F1EC] text-[#0F3D2E] border border-[#E5E2DC] text-xs font-semibold min-h-[44px]"
                  >
                    Lihat Bagian Lainnya
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STATE C: TAMPILKAN SELURUH HALAMAN */}
        {showAll && (
          <div className="animate-fade-up">
            {/* Banner Mode Seluruh Halaman */}
            <div className="bg-[#0F3D2E] text-white py-3 px-4 sm:px-8 border-b border-[#C5A059]/40 flex items-center justify-between text-xs sticky top-20 z-30 shadow-md">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#C5A059]" />
                <span className="font-semibold text-[#FAF9F6]">
                  Sedang menampilkan seluruh bagian informasi madrasah
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleNavigate("beranda")}
                className="px-3 py-1.5 rounded bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] font-bold min-h-[44px] flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>Ringkas ke Beranda &amp; Berita</span>
              </button>
            </div>

            <ScrollReveal animation="fade-up">
              <StatsAndMudir settings={liveDb.settings} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <PilarPendidikan />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <PrestasiAlumni alumni={liveDb.alumniRecords} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <DirektoriGTK staffList={liveDb.staff} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <DataSiswa stats={liveDb.studentStats} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <JadwalSantri schedules={liveDb.dailySchedules} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <EkstrakurikulerSection items={liveDb.extracurriculars} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <FasilitasKampus
                facilities={liveDb.facilities}
                facilityMetrics={liveDb.settings.facilityMetrics}
              />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <WaliSantriHighlights
                academicYear={liveDb.settings.ppdb.academicYear}
                partners={liveDb.partners}
                onNavigate={handleNavigate}
              />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <PPDBSection settings={liveDb.settings} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <GaleriSantri galleryItems={liveDb.gallery} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <KalenderAkademik agendas={liveDb.agendas} settings={liveDb.settings} />
            </ScrollReveal>
            <ScrollReveal animation="fade-up">
              <KontakSection settings={liveDb.settings} />
            </ScrollReveal>
          </div>
        )}
      </main>

      {/* Tombol Melayang Kembali ke Atas & Konsultasi WhatsApp */}
      <BackToTop />
      <FloatingWhatsApp
        phoneNumber="6282281934988"
        academicYear={liveDb.settings.ppdb.academicYear}
      />

      {/* Footer Lembaga */}
      <Footer settings={liveDb.settings} onNavigate={handleNavigate} />
    </div>
  );
}
