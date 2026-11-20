"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Calendar,
  Search,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Award,
  BookOpen,
  Users,
  GraduationCap,
  Clock,
  Sparkles,
  Volume2,
} from "lucide-react";

export interface RunningTextConfig {
  enabled: boolean;
  label: string;
  content: string;
  speed?: "normal" | "slow" | "fast";
}

interface HeaderProps {
  logoUrl?: string;
  tickerText?: string;
  runningText?: RunningTextConfig;
  activeSection?: string | null;
  onNavigate?: (sectionId: string) => void;
}

export default function Header({
  logoUrl,
  tickerText = "Pendaftaran Santri Baru TA 2026/2027 Telah Dibuka. Kuota Asrama Terbatas.",
  runningText,
  activeSection = null,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profilDropdownOpen, setProfilDropdownOpen] = useState(false);
  const [mobileProfilOpen, setMobileProfilOpen] = useState(false);
  const [mobileSiswaGuruOpen, setMobileSiswaGuruOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profilDropdownRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent, id: string, href?: string) => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    setProfilDropdownOpen(false);
    if (onNavigate && (!href || href.startsWith("#"))) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
      if (profilDropdownRef.current && !profilDropdownRef.current.contains(event.target as Node)) {
        setProfilDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const profilItems = [
    { id: "profil", href: "/profil", label: "Profil & Kalam Mudir", desc: "Visi, misi, akreditasi B, & sambutan", icon: Award },
    { id: "akademik", href: "/profil#akademik", label: "Pilar Pendidikan", desc: "4 pilar kurikulum terpadu pesantren", icon: BookOpen },
  ];

  const siswaGuruItems = [
    { id: "gtk", href: "/siswa-guru#gtk", label: "Data Guru", desc: "Dewan asatidz & pendidik", icon: Users },
    { id: "prestasi", href: "/siswa-guru#prestasi", label: "Prestasi", desc: "Kelulusan alumni & beasiswa", icon: Award },
    { id: "data-siswa", href: "/siswa-guru#data-siswa", label: "Data Siswa", desc: "Statistik & demografi santri", icon: GraduationCap },
    { id: "jadwal-santri", href: "/siswa-guru#jadwal-santri", label: "Kegiatan 24 Jam", desc: "Rutinitas ibadah & asrama", icon: Clock },
    { id: "ekstrakurikuler", href: "/siswa-guru#ekstrakurikuler", label: "Ekstrakurikuler", desc: "Panahan, sains, thifan, dll", icon: Sparkles },
  ];

  const isProfilActive = ["profil", "akademik"].includes(activeSection || "");

  const isSiswaGuruActive = [
    "prestasi",
    "gtk",
    "data-siswa",
    "jadwal-santri",
    "ekstrakurikuler",
  ].includes(activeSection || "");

  const activeRunningText =
    runningText?.content ||
    tickerText ||
    "Pendaftaran Santri Baru TA 2026/2027 Resmi Dibuka. Kuota asrama putra dan putri terbatas. Segera daftarkan putra-putri Anda melalui portal PPDB online madrasah.";
  const isRunningTextEnabled = runningText?.enabled ?? true;

  return (
    <header className="w-full sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E2DC] transition-all">
      {/* Top Utility Bar (Tampil di Desktop & Tablet) */}
      <div className="hidden md:block bg-[#0F3D2E] text-[#FAF9F6] text-xs py-2 px-4 border-b border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider bg-[#C5A059] text-[#0A291E] uppercase">
              Info Terkini
            </span>
            <span className="truncate max-w-xl text-[#F3F1EC] font-medium">
              {tickerText}
            </span>
          </div>

          <div className="flex items-center justify-end gap-4 text-xs font-medium shrink-0">
            <Link
              href="/ppdb"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 text-[#C5A059] hover:text-white transition-colors py-1 px-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[36px]"
              aria-label="Cek status pendaftaran santri baru"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cek Status PPDB</span>
            </Link>
            <span className="text-[#C5A059]/40" aria-hidden="true">|</span>
            <Link
              href="/kalender"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className={`inline-flex items-center gap-1.5 transition-colors py-1 px-1.5 focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[36px] ${
                activeSection === "kalender"
                  ? "text-[#C5A059] font-bold"
                  : "text-[#F3F1EC] hover:text-[#C5A059]"
              }`}
              aria-label="Buka Kalender Akademik dan Jadwal Kegiatan Madrasah"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kalender Akademik</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Identity (Dua Baris Saja di Mode Mobile: Nama & Lokasi) */}
          <Link
            href="/"
            onClick={(e) => handleClick(e, "beranda")}
            className="flex items-center gap-2 sm:gap-3.5 group focus-visible:ring-2 focus-visible:ring-[#C5A059] p-0.5 sm:p-1 rounded min-w-0"
            aria-label="Beranda MA Ihya As-Sunnah Singkut"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white border border-[#C5A059] flex items-center justify-center p-0.5 sm:p-1 shadow-2xs transition-transform group-hover:scale-105 overflow-hidden relative shrink-0">
              <Image
                src={logoUrl || "/uploads/logo_ma_full.png"}
                alt="Logo MA Ihya' As-Sunnah Singkut"
                fill
                sizes="(max-width: 640px) 40px, 48px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base lg:text-lg font-bold font-editorial tracking-tight text-[#0F3D2E] leading-tight whitespace-nowrap truncate">
                MA IHYA&apos; AS-SUNNAH
              </span>
              <span className="text-[9.5px] sm:text-[11px] font-semibold tracking-normal sm:tracking-wider text-[#55606D] uppercase whitespace-nowrap truncate">
                Singkut, Sarolangun, Jambi
              </span>
            </div>
          </Link>

          {/* Desktop & Tablet Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-3 xl:gap-5 text-xs xl:text-sm font-medium text-[#1E242B]" aria-label="Navigasi Utama">
            {/* Beranda */}
            <Link
              href="/"
              onClick={(e) => handleClick(e, "beranda", "/")}
              className={`py-2 px-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                !activeSection || activeSection === "beranda"
                  ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                  : "text-[#1E242B] hover:text-[#0F3D2E]"
              }`}
            >
              Beranda
            </Link>

            {/* Berita */}
            <Link
              href="/berita"
              onClick={(e) => handleClick(e, "berita", "/berita")}
              className={`py-2 px-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeSection === "berita"
                  ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                  : "text-[#1E242B] hover:text-[#0F3D2E]"
              }`}
            >
              Berita
            </Link>

            {/* DROPDOWN MENU: PROFIL */}
            <div
              ref={profilDropdownRef}
              className="relative"
              onMouseEnter={() => setProfilDropdownOpen(true)}
              onMouseLeave={() => setProfilDropdownOpen(false)}
            >
              <Link
                href="/profil"
                onClick={() => setProfilDropdownOpen(false)}
                className={`bg-transparent py-2 px-1.5 flex items-center gap-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px] ${
                  isProfilActive || activeSection === "profil"
                    ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                    : "text-[#1E242B] hover:text-[#0F3D2E]"
                }`}
              >
                <span>Profil</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                    profilDropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </Link>

              {/* Sub-menu Profil Popover */}
              {profilDropdownOpen && (
                <div
                  role="menu"
                  aria-label="Sub-menu Profil"
                  className="absolute top-full left-0 w-64 bg-white rounded-lg border border-[#E5E2DC] shadow-xl py-2 z-50 animate-fade-down space-y-0.5"
                >
                  <div className="px-3 py-1.5 border-b border-[#E5E2DC] text-[10px] font-bold text-[#C5A059] uppercase tracking-wider">
                    Menu Profil Madrasah
                  </div>

                  {profilItems.map((item) => {
                    const IconComp = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <Link
                        key={item.id}
                        role="menuitem"
                        href={item.href}
                        onClick={() => setProfilDropdownOpen(false)}
                        className={`flex items-start gap-3 px-3.5 py-2.5 transition-colors min-h-[44px] ${
                          isActive
                            ? "bg-[#0F3D2E] text-white"
                            : "hover:bg-[#FAF9F6] text-[#1E242B]"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                            isActive
                              ? "bg-[#0A291E] text-[#C5A059]"
                              : "bg-[#F3F1EC] text-[#0F3D2E]"
                          }`}
                        >
                          <IconComp className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <span className="font-bold text-xs block leading-tight">
                            {item.label}
                          </span>
                          <span
                            className={`text-[11px] block mt-0.5 ${
                              isActive ? "text-[#E5E2DC]" : "text-[#55606D]"
                            }`}
                          >
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* MENU: SISWA & GURU (DENGAN DROPDOWN SUB-MENU) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                href="/siswa-guru"
                onClick={() => setDropdownOpen(false)}
                className={`bg-transparent py-2 px-1.5 flex items-center gap-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[44px] ${
                  isSiswaGuruActive || activeSection === "siswa-guru"
                    ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                    : "text-[#1E242B] hover:text-[#0F3D2E]"
                }`}
              >
                <span>Siswa &amp; Guru</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </Link>

              {/* Sub-menu Dropdown Popover */}
              {dropdownOpen && (
                <div
                  role="menu"
                  aria-label="Sub-menu Siswa dan Guru"
                  className="absolute top-full left-0 w-64 bg-white rounded-lg border border-[#E5E2DC] shadow-xl py-2 z-50 animate-fade-down space-y-0.5"
                >
                  <div className="px-3 py-1.5 border-b border-[#E5E2DC] text-[10px] font-bold text-[#C5A059] uppercase tracking-wider">
                    Menu Siswa &amp; Guru
                  </div>

                  {siswaGuruItems.map((item) => {
                    const IconComp = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <Link
                        key={item.id}
                        role="menuitem"
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className={`flex items-start gap-3 px-3.5 py-2.5 transition-colors min-h-[44px] ${
                          isActive
                            ? "bg-[#0F3D2E] text-white"
                            : "hover:bg-[#FAF9F6] text-[#1E242B]"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                            isActive
                              ? "bg-[#0A291E] text-[#C5A059]"
                              : "bg-[#F3F1EC] text-[#0F3D2E]"
                          }`}
                        >
                          <IconComp className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <span className="font-bold text-xs block leading-tight">
                            {item.label}
                          </span>
                          <span
                            className={`text-[11px] block mt-0.5 ${
                              isActive ? "text-[#E5E2DC]" : "text-[#55606D]"
                            }`}
                          >
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Fasilitas */}
            <Link
              href="/fasilitas"
              onClick={(e) => handleClick(e, "fasilitas", "/fasilitas")}
              className={`py-2 px-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeSection === "fasilitas"
                  ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                  : "text-[#1E242B] hover:text-[#0F3D2E]"
              }`}
            >
              Fasilitas
            </Link>

            {/* Galeri */}
            <Link
              href="/galeri"
              onClick={(e) => handleClick(e, "galeri", "/galeri")}
              className={`py-2 px-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeSection === "galeri"
                  ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                  : "text-[#1E242B] hover:text-[#0F3D2E]"
              }`}
            >
              Galeri
            </Link>

            {/* Kontak */}
            <Link
              href="/kontak"
              onClick={(e) => handleClick(e, "kontak", "/kontak")}
              className={`py-2 px-1 transition-all focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                activeSection === "kontak"
                  ? "text-[#0F3D2E] font-bold border-b-2 border-[#C5A059]"
                  : "text-[#1E242B] hover:text-[#0F3D2E]"
              }`}
            >
              Kontak
            </Link>
          </nav>

          {/* Action Button & Theme Toggle (Desktop & Tablet) */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            <Link
              href="/ppdb"
              className={`inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3 py-2 lg:px-5 lg:py-2.5 rounded text-xs lg:text-sm font-semibold transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-[#C5A059] min-h-[38px] lg:min-h-[44px] ${
                activeSection === "ppdb"
                  ? "bg-[#C5A059] text-[#0A291E] border border-[#C5A059]"
                  : "text-white bg-[#0F3D2E] hover:bg-[#0A291E] border border-[#0F3D2E]"
              }`}
            >
              <span><span className="hidden xl:inline">Daftar </span>PPDB Online</span>
              <ArrowUpRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#C5A059]" aria-hidden="true" />
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Menu & Theme Toggle (Mobile Only) */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 rounded text-[#0F3D2E] hover:bg-[#F3F1EC] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* RUNNING TEXT (TEKS PENGUMUMAN BERJALAN DI BAWAH NAVBAR) */}
      {isRunningTextEnabled && (
        <div
          className="bg-[#0A291E] text-white border-t border-[#C5A059]/40 border-b border-[#0F3D2E] py-2 overflow-hidden shadow-xs select-none"
          role="region"
          aria-label="Pengumuman Berjalan Madrasah"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
            {/* Badge Label Kiri */}
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#0F3D2E] border border-[#C5A059]/60 text-[#C5A059] text-[10px] sm:text-xs font-bold tracking-wider uppercase shrink-0 z-10 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]"></span>
              </span>
              <Volume2 className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
              <span>{runningText?.label || "Info Terkini"}</span>
            </div>

            {/* Marquee Text Scroller dengan Hover Pause */}
            <div className="relative flex-1 overflow-hidden py-0.5">
              <div
                className="animate-marquee whitespace-nowrap text-xs sm:text-sm font-medium text-[#FAF9F6] tracking-wide"
                style={{
                  animationDuration:
                    runningText?.speed === "slow"
                      ? "45s"
                      : runningText?.speed === "fast"
                      ? "18s"
                      : "28s",
                }}
              >
                <span className="inline-block mr-12">{activeRunningText}</span>
                <span className="inline-block mr-12 text-[#C5A059] font-bold">•</span>
                <span className="inline-block mr-12">{activeRunningText}</span>
                <span className="inline-block mr-12 text-[#C5A059] font-bold">•</span>
                <span className="inline-block mr-12">{activeRunningText}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation (Phone Only) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#E5E2DC] px-4 pt-3 pb-6 space-y-3 animate-fade-down max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col space-y-1 text-sm font-medium text-[#1E242B]" aria-label="Navigasi Mobile">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded transition-colors ${
                !activeSection || activeSection === "beranda" ? "bg-[#0F3D2E] text-white font-bold" : "hover:bg-[#F3F1EC]"
              }`}
            >
              Beranda
            </Link>

            <Link
              href="/berita"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded transition-colors ${
                activeSection === "berita" ? "bg-[#0F3D2E] text-white font-bold" : "hover:bg-[#F3F1EC]"
              }`}
            >
              Berita &amp; Warta
            </Link>

            <Link
              href="/kalender"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-3 py-2.5 rounded transition-colors min-h-[44px] ${
                activeSection === "kalender" ? "bg-[#0F3D2E] text-white font-bold" : "hover:bg-[#F3F1EC]"
              }`}
            >
              <span>Kalender Akademik</span>
              <Calendar className="w-4 h-4 text-[#C5A059]" />
            </Link>

            {/* Mobile Menu: Profil Madrasah (Warna Seragam, Klik untuk Membuka Sub-menu) */}
            <div>
              <button
                type="button"
                onClick={() => setMobileProfilOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded transition-colors text-left min-h-[44px] ${
                  isProfilActive || activeSection === "profil"
                    ? "bg-[#0F3D2E] text-white font-bold"
                    : "text-[#1E242B] hover:bg-[#F3F1EC]"
                }`}
              >
                <span>Profil Madrasah</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C5A059] transition-transform duration-200 ${
                    mobileProfilOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Sub-menu Profil Baru Muncul Ketika Diklik */}
              {mobileProfilOpen && (
                <div className="pl-3 pr-1 py-1 space-y-1 mt-1 border-l-2 border-[#C5A059]/40 ml-3 animate-fade-down">
                  <Link
                    href="/profil"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded text-xs text-[#55606D] hover:text-[#0F3D2E] hover:bg-[#F3F1EC] font-semibold transition-colors min-h-[38px]"
                  >
                    <Award className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Semua Profil &amp; Kalam Mudir</span>
                  </Link>
                  {profilItems.map((sub) => {
                    const SubIcon = sub.icon;
                    const isSubActive = activeSection === sub.id;
                    return (
                      <Link
                        key={sub.id}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded text-xs transition-colors min-h-[38px] ${
                          isSubActive
                            ? "bg-[#0F3D2E] text-white font-bold"
                            : "text-[#55606D] hover:text-[#0F3D2E] hover:bg-[#F3F1EC]"
                        }`}
                      >
                        <SubIcon className={`w-3.5 h-3.5 ${isSubActive ? "text-[#C5A059]" : "text-[#55606D]"}`} />
                        <span>{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Menu: Siswa & Guru (Warna Seragam, Klik untuk Membuka Sub-menu) */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSiswaGuruOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded transition-colors text-left min-h-[44px] ${
                  isSiswaGuruActive || activeSection === "siswa-guru"
                    ? "bg-[#0F3D2E] text-white font-bold"
                    : "text-[#1E242B] hover:bg-[#F3F1EC]"
                }`}
              >
                <span>Siswa &amp; Guru</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C5A059] transition-transform duration-200 ${
                    mobileSiswaGuruOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Sub-menu Siswa & Guru Baru Muncul Ketika Diklik */}
              {mobileSiswaGuruOpen && (
                <div className="pl-3 pr-1 py-1 space-y-1 mt-1 border-l-2 border-[#C5A059]/40 ml-3 animate-fade-down">
                  <Link
                    href="/siswa-guru"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded text-xs text-[#55606D] hover:text-[#0F3D2E] hover:bg-[#F3F1EC] font-semibold transition-colors min-h-[38px]"
                  >
                    <Users className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Semua Siswa &amp; Guru</span>
                  </Link>
                  {siswaGuruItems.map((sub) => {
                    const SubIcon = sub.icon;
                    const isSubActive = activeSection === sub.id;
                    return (
                      <Link
                        key={sub.id}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded text-xs transition-colors min-h-[38px] ${
                          isSubActive
                            ? "bg-[#0F3D2E] text-white font-bold"
                            : "text-[#55606D] hover:text-[#0F3D2E] hover:bg-[#F3F1EC]"
                        }`}
                      >
                        <SubIcon className={`w-3.5 h-3.5 ${isSubActive ? "text-[#C5A059]" : "text-[#55606D]"}`} />
                        <span>{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/fasilitas"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded transition-colors ${
                activeSection === "fasilitas" ? "bg-[#0F3D2E] text-white font-bold" : "hover:bg-[#F3F1EC]"
              }`}
            >
              Fasilitas Kampus
            </Link>

            <Link
              href="/galeri"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded transition-colors ${
                activeSection === "galeri" ? "bg-[#0F3D2E] text-white font-bold" : "hover:bg-[#F3F1EC]"
              }`}
            >
              Galeri Dokumentasi
            </Link>

            <Link
              href="/kontak"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded transition-colors ${
                activeSection === "kontak" ? "bg-[#0F3D2E] text-white font-bold" : "hover:bg-[#F3F1EC]"
              }`}
            >
              Kontak &amp; Lokasi
            </Link>

            <Link
              href="/ppdb"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-3 py-2.5 rounded text-[#C5A059] font-semibold hover:bg-[#F3F1EC] flex items-center justify-between min-h-[44px]"
            >
              <span>Cek Status Pendaftaran</span>
              <Search className="w-4 h-4" />
            </Link>
          </nav>

          {/* Pengaturan Tema Cepat Mobile */}
          <div className="pt-3 border-t border-[#E5E2DC] flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-[#55606D]">Mode Tampilan:</span>
            <ThemeToggle showLabel={true} />
          </div>

          <div className="pt-2">
            <Link
              href="/ppdb"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded font-semibold text-white bg-[#0F3D2E] hover:bg-[#0A291E] min-h-[44px]"
            >
              <span>Daftar PPDB Online</span>
              <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
