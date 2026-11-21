"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  History,
  LogOut,
  Plus,
  Search,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  Trash2,
  Edit,
  Save,
  ArrowUpRight,
  ExternalLink,
  MessageSquare,
  Lock,
  User,
  ChevronRight,
  X,
  Loader2,
  Building2,
  GraduationCap,
  Award,
  Sparkles,
  ImageIcon,
  Volume2,
  Palette,
  Sun,
  Moon,
  Monitor,
  Calendar,
  Menu,
  Handshake,
  MessageSquareText,
  Bell,
  MapPin,
  Navigation,
} from "lucide-react";
import {
  AdminUser,
  SiteSettings,
  HeroSlideItem,
  Post,
  PPDBApplication,
  ActivityLog,
  FacilityItem,
  PartnerItem,
  Staff,
  StudentStats,
  AlumniRecord,
  DailyScheduleItem,
  ExtracurricularItem,
  GalleryItem,
  Agenda,
  FeedbackMessage,
} from "@/lib/db";
import FacilityManager from "@/components/admin/FacilityManager";
import PartnerManager from "@/components/admin/PartnerManager";
import StaffManager from "@/components/admin/StaffManager";
import StudentStatsManager from "@/components/admin/StudentStatsManager";
import AlumniManager from "@/components/admin/AlumniManager";
import ScheduleManager from "@/components/admin/ScheduleManager";
import CalendarManager from "@/components/admin/CalendarManager";
import ExtracurricularManager from "@/components/admin/ExtracurricularManager";
import GalleryManager from "@/components/admin/GalleryManager";
import HeroSliderManager from "@/components/admin/HeroSliderManager";
import ImageUploader from "@/components/admin/ImageUploader";
import PostManager from "@/components/admin/PostManager";
import PPDBFormManager from "@/components/admin/PPDBFormManager";
import FeedbackManager from "@/components/admin/FeedbackManager";
import DashboardAnalytics from "@/components/admin/DashboardAnalytics";
import ThemeToggle from "@/components/ThemeToggle";
import PopupBanner from "@/components/PopupBanner";
import CampusMap from "@/components/CampusMap";

type AdminTab =
  | "dashboard"
  | "ppdb"
  | "feedback"
  | "posts"
  | "facilities"
  | "partners"
  | "staff"
  | "students"
  | "alumni"
  | "schedules"
  | "calendar"
  | "extracurriculars"
  | "gallery"
  | "settings"
  | "logs";

export default function AdminPage() {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // Active Menu Tab
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

  // Data States
  const [loadingData, setLoadingData] = useState(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [postsList, setPostsList] = useState<Post[]>([]);
  const [ppdbList, setPpdbList] = useState<PPDBApplication[]>([]);
  const [logsList, setLogsList] = useState<ActivityLog[]>([]);

  // Section Content States for all Website Menus
  const [facilitiesList, setFacilitiesList] = useState<FacilityItem[]>([]);
  const [partnersList, setPartnersList] = useState<PartnerItem[]>([]);
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [studentStats, setStudentStats] = useState<StudentStats | null>(null);
  const [alumniList, setAlumniList] = useState<AlumniRecord[]>([]);
  const [schedulesList, setSchedulesList] = useState<DailyScheduleItem[]>([]);
  const [extracurricularsList, setExtracurricularsList] = useState<ExtracurricularItem[]>([]);
  const [galleryList, setGalleryList] = useState<GalleryItem[]>([]);
  const [agendasList, setAgendasList] = useState<Agenda[]>([]);
  const [feedbackList, setFeedbackList] = useState<FeedbackMessage[]>([]);

  // PPDB Slide-Over State
  const [selectedApp, setSelectedApp] = useState<PPDBApplication | null>(null);
  const [verifStatus, setVerifStatus] = useState<string>("verified");
  const [verifNotes, setVerifNotes] = useState<string>("");
  const [verifSaving, setVerifSaving] = useState(false);
  const [ppdbFilterStatus, setPpdbFilterStatus] = useState<string>("all");
  const [ppdbSearchQuery, setPpdbSearchQuery] = useState<string>("");
  const [ppdbSubTab, setPpdbSubTab] = useState<"applicants" | "builder">("applicants");

  // Settings Save State
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);
  const [previewPopupOpen, setPreviewPopupOpen] = useState(false);

  // Mobile Menu State for Admin Panel
  const [adminMobileMenuOpen, setAdminMobileMenuOpen] = useState(false);

  const tabLabels: Record<AdminTab, string> = {
    dashboard: "Dashboard Ringkasan",
    ppdb: "PPDB Online",
    feedback: "Pesan & Saran",
    posts: "Warta & Berita",
    facilities: "Fasilitas Kampus",
    partners: "Mitra Kerjasama",
    staff: "Guru & GTK",
    students: "Data Siswa",
    alumni: "Prestasi & Alumni",
    schedules: "Jadwal 24 Jam",
    calendar: "Kalender Akademik",
    extracurriculars: "Ekstrakurikuler",
    gallery: "Galeri Foto",
    settings: "Pengaturan Beranda",
    logs: "Log Aktivitas",
  };

  // Notification Banner
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Check LocalStorage Session & Hash on Mount
  useEffect(() => {
    const savedUser = localStorage.getItem("ma_admin_user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setCurrentUser(parsed);
      } catch (e) {
        localStorage.removeItem("ma_admin_user");
      }
    }

    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "") as AdminTab;
      const validTabs: AdminTab[] = [
        "dashboard",
        "ppdb",
        "feedback",
        "posts",
        "facilities",
        "partners",
        "staff",
        "students",
        "alumni",
        "schedules",
        "calendar",
        "extracurriculars",
        "gallery",
        "settings",
        "logs",
      ];
      if (validTabs.includes(hash)) {
        setActiveTab(hash);
      }
    }
  }, []);

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setAdminMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      window.location.hash = tab;
    }
  };

  // Fetch Full Admin Content across all sections (Always fresh, no-store)
  const fetchAllData = async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/content", { cache: "no-store" });
      const json = await res.json();
      if (json.success && json.data) {
        setSiteSettings(json.data.settings);
        setPostsList(json.data.posts || []);
        setFacilitiesList(json.data.facilities || []);
        setPartnersList(json.data.partners || []);
        setStaffList(json.data.staff || []);
        setStudentStats(json.data.studentStats || null);
        setAlumniList(json.data.alumniRecords || []);
        setSchedulesList(json.data.dailySchedules || []);
        setExtracurricularsList(json.data.extracurriculars || []);
        setGalleryList(json.data.gallery || []);
        setAgendasList(json.data.agendas || []);
        setPpdbList(json.data.ppdbApplications || []);
        setFeedbackList(json.data.feedbackMessages || []);
      }
    } catch (err) {
      console.error("Failed to load admin content:", err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchAllData();
      loadPPDBList();
    }
  }, [currentUser]);

  const loadPPDBList = async () => {
    try {
      // Test search a common one or load all
      const res = await fetch("/api/ppdb/check?query=PPDB-2026-0148");
      const data = await res.json();
      if (data.success && data.data) {
        // We have sample apps
        setPpdbList([
          data.data,
          {
            id: "ppdb-002",
            registrationNumber: "PPDB-2026-0147",
            fullName: "Aisyah Humaira Putri",
            nisn: "0097654321",
            gender: "Perempuan",
            birthPlace: "Bangko, Merangin",
            birthDate: "2010-09-22",
            originSchool: "SMP Islam Terpadu Merangin",
            programChoice: "Reguler IPA Sains",
            parentName: "Drs. Bambang Irawan",
            parentPhone: "081399881122",
            address: "Jl. Sudirman No. 45, Bangko, Merangin",
            status: "verified",
            adminNotes: "Berkas lengkap dan telah memenuhi syarat administrasi.",
            submittedAt: "2026-11-12 10:15",
            verifiedBy: "Siti Aminah, S.Pd.",
          },
          {
            id: "ppdb-003",
            registrationNumber: "PPDB-2026-0146",
            fullName: "Salman Al-Ghazali",
            nisn: "0091122334",
            gender: "Laki-laki",
            birthPlace: "Lubuklinggau",
            birthDate: "2010-03-10",
            originSchool: "MTs Pondok Pesantren Ar-Risalah",
            programChoice: "Takhassus Tahfidz Al-Qur'an",
            parentName: "Ahmad Suhaimi",
            parentPhone: "085266778899",
            address: "Jl. Yos Sudarso, Lubuklinggau Timur",
            status: "revision_needed",
            adminNotes: "Foto scan Kartu Keluarga buram, mohon unggah ulang.",
            submittedAt: "2026-11-10 09:30",
            verifiedBy: "Ustadz Ahmad Fauzi",
          },
          {
            id: "ppdb-004",
            registrationNumber: "PPDB-2026-0145",
            fullName: "Fatimah Az-Zahra",
            nisn: "0094455667",
            gender: "Perempuan",
            birthPlace: "Jambi",
            birthDate: "2010-01-05",
            originSchool: "MTs Nurul Iman Jambi",
            programChoice: "Reguler IPS Keagamaan",
            parentName: "Dr. Irwan Setiawan",
            parentPhone: "08117412345",
            address: "Jl. Kolonel Abunjani No. 12, Kota Jambi",
            status: "accepted",
            adminNotes: "Lulus tes seleksi baca Al-Qur'an dan wawancara komitmen.",
            submittedAt: "2026-11-05 11:00",
            verifiedBy: "Ustadz H. Muhammad Ridwan",
          },
        ]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Login handler
  const handleLogin = async (e?: React.FormEvent | React.MouseEvent) => {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }

    const emailToUse = (loginEmail || emailRef.current?.value || "").trim();
    const passwordToUse = (loginPassword || passwordRef.current?.value || "").trim();

    if (!emailToUse) {
      setLoginError("Silakan masukkan email atau nama pengguna admin.");
      emailRef.current?.focus();
      return;
    }

    if (!passwordToUse) {
      setLoginError("Silakan masukkan kata sandi.");
      passwordRef.current?.focus();
      return;
    }

    setLoginLoading(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailToUse, password: passwordToUse }),
      });
      const data = await res.json();

      if (data.success && data.user) {
        setCurrentUser(data.user);
        try {
          localStorage.setItem("ma_admin_user", JSON.stringify(data.user));
        } catch (_) {}
      } else {
        setLoginError(data.message || "Email atau kata sandi tidak valid.");
      }
    } catch (err) {
      console.error("Login fetch error:", err);
      setLoginError("Koneksi gagal saat menghubungi server otentikasi.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Quick Preset Login (Autentikasi Otomatis 1-Klik)
  const handleQuickLogin = async (role: "super_admin" | "admin") => {
    const email = role === "super_admin" ? "admin@maihyaassunnah.sch.id" : "admin@maihya.sch.id";
    const password = "admin123";
    setLoginEmail(email);
    setLoginPassword(password);
    if (emailRef.current) emailRef.current.value = email;
    if (passwordRef.current) passwordRef.current.value = password;
    setLoginLoading(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success && data.user) {
        setCurrentUser(data.user);
        try {
          localStorage.setItem("ma_admin_user", JSON.stringify(data.user));
        } catch (_) {}
      } else {
        setLoginError(data.message || "Gagal masuk menggunakan akun preset.");
      }
    } catch (err) {
      console.error("Quick login error:", err);
      setLoginError("Koneksi gagal saat menghubungi server otentikasi.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("ma_admin_user");
    setCurrentUser(null);
  };

  // Save Settings handler (Super Admin Only)
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || currentUser.role !== "super_admin" || !siteSettings) return;

    setSettingsSaving(true);
    setSettingsNotice(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: currentUser.email,
          userRole: currentUser.role,
          settings: siteSettings,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setSettingsNotice("Pengaturan situs berhasil disimpan dan diterapkan langsung.");
        setTimeout(() => setSettingsNotice(null), 4000);
      } else {
        setSettingsNotice(`Gagal: ${data.message}`);
      }
    } catch (err) {
      setSettingsNotice("Terjadi kesalahan jaringan saat menyimpan pengaturan.");
    } finally {
      setSettingsSaving(false);
    }
  };

  // Verify PPDB Application
  const handleSaveVerification = async () => {
    if (!selectedApp || !currentUser) return;
    setVerifSaving(true);

    try {
      const res = await fetch("/api/admin/ppdb/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedApp.id,
          status: verifStatus,
          adminNotes: verifNotes,
          verifiedBy: currentUser.name,
          userRole: currentUser.role,
        }),
      });
      const data = await res.json();

      if (data.success) {
        // Update local state
        setPpdbList((prev) =>
          prev.map((app) =>
            app.id === selectedApp.id
              ? {
                  ...app,
                  status: verifStatus as any,
                  adminNotes: verifNotes,
                  verifiedBy: currentUser.name,
                }
              : app
          )
        );
        setSelectedApp(null);
        setActionSuccess(`Status ${selectedApp.registrationNumber} berhasil diperbarui.`);
        setTimeout(() => setActionSuccess(null), 4000);
      } else {
        alert(data.message || "Gagal memperbarui status.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setVerifSaving(false);
    }
  };

  // Export PPDB to CSV (Super Admin Only)
  const handleExportCSV = () => {
    if (!currentUser || currentUser.role !== "super_admin") {
      alert("Fitur ekspor data PPDB hanya dapat diakses oleh Super Admin.");
      return;
    }
    window.open(`/api/admin/export-ppdb?role=${currentUser.role}`, "_blank");
  };

  // Filtered PPDB List
  const filteredPPDB = ppdbList.filter((app) => {
    const matchStatus = ppdbFilterStatus === "all" || app.status === ppdbFilterStatus;
    const matchQuery =
      !ppdbSearchQuery ||
      app.fullName.toLowerCase().includes(ppdbSearchQuery.toLowerCase()) ||
      app.registrationNumber.toLowerCase().includes(ppdbSearchQuery.toLowerCase()) ||
      app.nisn.includes(ppdbSearchQuery);
    return matchStatus && matchQuery;
  });

  // ----------------------------------------------------
  // VIEW 1: LOGIN PAGE IF NOT AUTHENTICATED
  // ----------------------------------------------------
  if (!currentUser) {
    return (
      <div className="relative min-h-screen bg-[#FAF9F6] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-[#D4AF37] selection:text-white">
        {/* Theme Mode Switcher in Login Screen */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
          <ThemeToggle variant="login" />
        </div>

        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
          <div className="w-20 h-20 rounded-2xl bg-white border-2 border-[#D4AF37] flex items-center justify-center p-2 mx-auto shadow-md relative overflow-hidden">
            <Image
              src={siteSettings?.logoUrl || "/uploads/logo_ma_full.png"}
              alt="Logo Resmi MA Ihya' As-Sunnah Singkut"
              fill
              sizes="80px"
              className="object-contain p-1"
              priority
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-[#153E75]">
            Portal Admin &amp; CMS Terpadu
          </h1>
          <p className="text-xs sm:text-sm text-[#55606D]">
            MA Ihya&apos; As-Sunnah Singkut, Sarolangun, Jambi
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-6 shadow-md border border-[#E5E2DC] rounded-xl space-y-6">
            
            {loginError && (
              <div className="p-3.5 rounded bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{loginError}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin(e);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Email atau Nama Pengguna (Username)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#55606D] absolute left-3 top-3" />
                  <input
                    ref={emailRef}
                    type="text"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleLogin(e);
                      }
                    }}
                    placeholder="admin atau admin@maihyaassunnah.sch.id"
                    className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Kata Sandi (Password)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#55606D] absolute left-3 top-3" />
                  <input
                    ref={passwordRef}
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleLogin(e);
                      }
                    }}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={(e) => handleLogin(e)}
                  disabled={loginLoading}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-[#153E75] text-white text-xs sm:text-sm font-semibold hover:bg-[#0D274C] min-h-[44px] shadow-sm transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loginLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  )}
                  <span>Masuk ke Panel Admin</span>
                </button>
              </div>
            </form>

            {/* Quick Login Preset Buttons for easy testing */}
            <div className="pt-4 border-t border-[#E5E2DC] space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#55606D] block text-center">
                Pilih Akun Demo Uji Coba (1 Klik Masuk Langsung):
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin("super_admin")}
                  className="p-2.5 text-left rounded border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-[#F3F1EC] transition-colors min-h-[44px]"
                >
                  <span className="font-bold text-xs text-[#153E75] block">Super Admin</span>
                  <span className="text-[10px] text-[#55606D] block truncate">admin@maihyaassunnah.sch.id</span>
                  <span className="text-[9px] text-[#D4AF37] font-medium block">Sandi: admin123</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin("admin")}
                  className="p-2.5 text-left rounded border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-[#F3F1EC] transition-colors min-h-[44px]"
                >
                  <span className="font-bold text-xs text-[#153E75] block">Admin Konten</span>
                  <span className="text-[10px] text-[#55606D] block truncate">admin@maihya.sch.id</span>
                  <span className="text-[9px] text-[#D4AF37] font-medium block">Sandi: admin123</span>
                </button>
              </div>
              <p className="text-[10px] text-[#78828F] text-center pt-1">
                Bisa juga login manual mengetik nama pengguna <strong>admin</strong> atau <strong>superadmin</strong> dengan kata sandi <strong>admin123</strong>.
              </p>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/"
                className="text-xs font-semibold text-[#153E75] hover:text-[#D4AF37] inline-flex items-center gap-1"
              >
                <span>Kembali ke Website Publik</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // VIEW 2: AUTHENTICATED CMS DASHBOARD (RBAC)
  // ----------------------------------------------------
  const isSuper = currentUser.role === "super_admin";
  const unreadFeedbackCount = feedbackList.filter((m) => m.status === "unread").length;
  const unrepliedFeedbackCount = feedbackList.filter((m) => m.status !== "replied").length;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col md:flex-row text-[#1E242B]">
      
      {/* MOBILE ADMIN TOP BAR (< md) */}
      <div className="md:hidden bg-[#0D274C] text-white px-4 py-3 border-b border-[#D4AF37]/30 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-white border border-[#D4AF37] flex items-center justify-center p-1 shadow-sm shrink-0 relative overflow-hidden">
            <Image
              src={siteSettings?.logoUrl || "/uploads/logo_ma_full.png"}
              alt="Logo MA Ihya' As-Sunnah Singkut"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-xs font-bold font-sans text-[#FAF9F6] leading-tight truncate">
              CMS MA IHYA&apos; AS-SUNNAH
            </h2>
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider block truncate">
              {tabLabels[activeTab] || activeTab}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle
            variant="admin-header"
            className="!px-2.5 !py-1.5 !bg-[#153E75] !border-[#D4AF37]/40 !text-[#FAF9F6] hover:!bg-[#153E75]/80"
          />
          <button
            type="button"
            onClick={() => setAdminMobileMenuOpen(!adminMobileMenuOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#153E75] hover:bg-[#0D274C] border border-[#D4AF37]/40 text-[#FAF9F6] text-xs font-bold transition-all min-h-[44px] min-w-[44px] shrink-0 cursor-pointer"
            aria-label={adminMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          >
            {adminMobileMenuOpen ? (
              <>
                <X className="w-4 h-4 text-[#D4AF37]" />
                <span>Tutup</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4 text-[#D4AF37]" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* SIDEBAR NAVIGATION (PRD 4.1) */}
      <aside className={`w-full md:w-64 bg-[#0D274C] text-white flex-col justify-between shrink-0 border-r border-[#D4AF37]/30 transition-all ${adminMobileMenuOpen ? "flex" : "hidden md:flex"}`}>
        <div>
          {/* Logo Brand */}
          <div className="p-5 border-b border-[#D4AF37]/20 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white border border-[#D4AF37] flex items-center justify-center p-1 shadow-sm shrink-0 relative overflow-hidden">
              <Image
                src={siteSettings?.logoUrl || "/uploads/logo_ma_full.png"}
                alt="Logo MA Ihya' As-Sunnah Singkut"
                fill
                sizes="48px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold font-sans text-[#FAF9F6] leading-tight truncate">
                MA IHYA&apos; AS-SUNNAH
              </h2>
              <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider block">
                {isSuper ? "CMS • Super Admin" : "CMS • Admin Humas"}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1 text-xs font-semibold overflow-y-auto max-h-[calc(100vh-220px)]" aria-label="Menu CMS">
            <div className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest px-3 py-1">
              Menu Utama
            </div>

            <button
              onClick={() => switchTab("dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "dashboard"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-[#D4AF37]" />
              <span>Dashboard &amp; Ringkasan</span>
            </button>

            <button
              onClick={() => switchTab("ppdb")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "ppdb"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-[#D4AF37]" />
                <span>{isSuper ? "PPDB Online" : "Verifikasi PPDB"}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#D4AF37] text-[#0D274C] font-bold">
                {ppdbList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("posts")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "posts"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <FileText className="w-4 h-4 text-[#D4AF37]" />
              <span>Warta &amp; Berita</span>
            </button>

            <button
              type="button"
              onClick={() => switchTab("feedback")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "feedback"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquareText className="w-4 h-4 text-[#D4AF37]" />
                <span>Pesan &amp; Saran</span>
              </div>
              {unreadFeedbackCount > 0 ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-600 text-white font-bold animate-pulse">
                  {unreadFeedbackCount} Baru
                </span>
              ) : unrepliedFeedbackCount > 0 ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-[#0D274C] font-bold">
                  {unrepliedFeedbackCount}
                </span>
              ) : (
                <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                  {feedbackList.length}
                </span>
              )}
            </button>

            {/* KELOLA KONTEN HALAMAN WEBSITE */}
            <div className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest px-3 pt-3 pb-1">
              Kelola Konten Menu
            </div>

            <button
              onClick={() => switchTab("facilities")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "facilities"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-[#D4AF37]" />
                <span>Fasilitas Kampus</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {facilitiesList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("partners")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "partners"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Handshake className="w-4 h-4 text-[#D4AF37]" />
                <span>Mitra Kerjasama</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {partnersList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("staff")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "staff"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-[#D4AF37]" />
                <span>Guru &amp; GTK</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {staffList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("students")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "students"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
              <span>Data Siswa &amp; Statistik</span>
            </button>

            <button
              onClick={() => switchTab("alumni")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "alumni"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>Prestasi &amp; Alumni</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {alumniList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("schedules")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "schedules"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>Kegiatan 24 Jam</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {schedulesList.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => switchTab("calendar")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "calendar"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Kalender Akademik</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {agendasList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("extracurriculars")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "extracurriculars"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Ekstrakurikuler</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {extracurricularsList.length}
              </span>
            </button>

            <button
              onClick={() => switchTab("gallery")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition-all min-h-[44px] ${
                activeTab === "gallery"
                  ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                  : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                <span>Galeri Foto</span>
              </div>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-white/10 text-[#D4AF37] font-bold">
                {galleryList.length}
              </span>
            </button>

            {/* Modul Khusus Super Admin (PRD 4.1) */}
            {isSuper && (
              <>
                <div className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest px-3 pt-3 pb-1">
                  Pengaturan Khusus Super
                </div>

                <button
                  onClick={() => switchTab("settings")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all min-h-[44px] ${
                    activeTab === "settings"
                      ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                      : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
                  }`}
                >
                  <Settings className="w-4 h-4 text-[#D4AF37]" />
                  <span>Tampilan &amp; Identitas</span>
                </button>

                <button
                  onClick={() => switchTab("logs")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all min-h-[44px] ${
                    activeTab === "logs"
                      ? "bg-[#153E75] text-white border-l-4 border-[#D4AF37]"
                      : "text-[#E5E2DC] hover:bg-[#153E75]/60 hover:text-white"
                  }`}
                >
                  <History className="w-4 h-4 text-[#D4AF37]" />
                  <span>Audit Trail (Log Sistem)</span>
                </button>
              </>
            )}
          </nav>
        </div>

        {/* User Card, Theme Toggle & Logout */}
        <div className="p-4 border-t border-[#D4AF37]/20 space-y-3">
          {/* Mode Tampilan Gelap & Terang */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider block px-1">
              Mode Tampilan Panel
            </span>
            <ThemeToggle variant="admin-sidebar" />
          </div>

          <div className="flex items-center gap-3 px-2 pt-1 border-t border-[#D4AF37]/15">
            <div className="w-9 h-9 rounded-full bg-[#153E75] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-xs">
              {currentUser.name.charAt(0)}
            </div>
            <div className="truncate">
              <span className="text-xs font-bold text-[#FAF9F6] block truncate">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-[#D4AF37] block">
                {isSuper ? "Super Admin" : "Admin Konten"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Link
              href="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded bg-[#153E75] text-white text-[11px] font-semibold hover:bg-[#153E75]/80 min-h-[44px]"
            >
              <span>Website</span>
              <ExternalLink className="w-3 h-3 text-[#D4AF37]" />
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 rounded bg-rose-900/60 text-rose-200 hover:bg-rose-900 text-xs min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Keluar dari sistem"
              title="Keluar"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <div className="bg-white border-b border-[#E5E2DC] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold font-sans text-[#153E75] capitalize">
              {activeTab === "dashboard" && "Dashboard Analitik & Ringkasan"}
              {activeTab === "ppdb" && "Manajemen & Verifikasi Pendaftaran PPDB"}
              {activeTab === "posts" && "Manajemen Warta, Prestasi & Pengumuman"}
              {activeTab === "facilities" && "Kelola Sarana & Fasilitas Kampus"}
              {activeTab === "partners" && "Kelola Mitra Kerjasama Perguruan Tinggi & Lembaga"}
              {activeTab === "staff" && "Kelola Guru & Tenaga Kependidikan (GTK)"}
              {activeTab === "students" && "Kelola Data & Statistik Kependudukan Santri"}
              {activeTab === "alumni" && "Kelola Prestasi Santri & Jejak Alumni"}
              {activeTab === "schedules" && "Kelola Jadwal Rutinitas 24 Jam Santri"}
              {activeTab === "calendar" && "Kelola Kalender Akademik & Agenda Pesantren"}
              {activeTab === "extracurriculars" && "Kelola Kegiatan Ekstrakurikuler"}
              {activeTab === "gallery" && "Kelola Galeri Dokumentasi Kampus"}
              {activeTab === "settings" && "Pengaturan Tampilan Beranda & Identitas"}
              {activeTab === "feedback" && "Pesan Masuk, Kritik, Saran & Tanggapan Resmi"}
              {activeTab === "logs" && "Log Aktivitas Sistem (Audit Trail)"}
            </h1>
            <p className="text-xs text-[#55606D]">
              Masuk sebagai: <strong>{currentUser.name}</strong> ({currentUser.title})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle variant="admin-header" />

            {activeTab === "ppdb" && isSuper && (
              <button
                onClick={handleExportCSV}
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white text-[#153E75] border border-[#E5E2DC] text-xs font-semibold hover:bg-[#FAF9F6] min-h-[44px] cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#D4AF37]" />
                <span>Ekspor CSV</span>
              </button>
            )}
          </div>
        </div>

        {/* Action Success Alert Banner */}
        {actionSuccess && (
          <div className="mx-6 mt-4 p-3 rounded bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#153E75]" />
              <span>{actionSuccess}</span>
            </div>
            <button onClick={() => setActionSuccess(null)} className="text-emerald-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* TAB CONTENT */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* 1. DASHBOARD VIEW (PRD 4.2) */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] shadow-sm space-y-1">
                  <span className="text-xs font-semibold text-[#55606D]">Total Pendaftar PPDB</span>
                  <div className="text-2xl font-bold font-sans text-[#153E75]">
                    {ppdbList.length} Santri
                  </div>
                  <span className="text-[11px] text-emerald-700">TA 2026/2027 Gelombang 1</span>
                </div>

                <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] shadow-sm space-y-1">
                  <span className="text-xs font-semibold text-[#55606D]">Menunggu Verifikasi</span>
                  <div className="text-2xl font-bold font-sans text-amber-700">
                    {ppdbList.filter((a) => a.status === "pending").length} Berkas
                  </div>
                  <span className="text-[11px] text-[#55606D]">Perlu tindakan sekretariat</span>
                </div>

                <div
                  onClick={() => switchTab("feedback")}
                  className="bg-white p-5 rounded-lg border border-[#E5E2DC] hover:border-[#D4AF37] shadow-sm space-y-1 cursor-pointer transition-colors"
                >
                  <span className="text-xs font-semibold text-[#55606D]">Pesan &amp; Kotak Saran</span>
                  <div className="text-2xl font-bold font-sans text-[#153E75] flex items-center gap-2">
                    <span>{feedbackList.length} Pesan</span>
                    {unreadFeedbackCount > 0 && (
                      <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
                        {unreadFeedbackCount} baru
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[#D4AF37] font-medium flex items-center gap-1">
                    <span>{unrepliedFeedbackCount} menunggu tanggapan</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>

                <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] shadow-sm space-y-1">
                  <span className="text-xs font-semibold text-[#55606D]">Total Warta Terbit</span>
                  <div className="text-2xl font-bold font-sans text-[#153E75]">
                    {postsList.length} Artikel
                  </div>
                  <span className="text-[11px] text-[#55606D]">Berita, Prestasi &amp; Kajian</span>
                </div>

                <div className="bg-white p-5 rounded-lg border border-[#E5E2DC] shadow-sm space-y-1">
                  <span className="text-xs font-semibold text-[#55606D]">Statistik Pengunjung</span>
                  <div className="text-2xl font-bold font-sans text-[#153E75]">
                    3.420 /bln
                  </div>
                  <span className="text-[11px] text-emerald-700">Aktivitas portal madrasah</span>
                </div>
              </div>

              {/* ANALITIK VISUAL & GRAFIK LINGKARAN (DONUT CHARTS) */}
              <DashboardAnalytics
                stats={studentStats}
                ppdbList={ppdbList}
                feedbackList={feedbackList}
                onNavigateTab={switchTab}
              />

              {/* 2 Columns: Antrean Verifikasi PPDB & Audit Logs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Antrean PPDB (7 Cols) */}
                <div className="lg:col-span-7 bg-white p-6 rounded-lg border border-[#E5E2DC] shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
                    <h3 className="text-base font-bold font-sans text-[#153E75]">
                      Antrean Verifikasi PPDB Terbaru
                    </h3>
                    <button
                      onClick={() => setActiveTab("ppdb")}
                      className="text-xs font-semibold text-[#D4AF37] hover:text-[#B38E46] flex items-center gap-1"
                    >
                      <span>Lihat Semua Data</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#E5E2DC]">
                    {ppdbList.slice(0, 4).map((app) => (
                      <div key={app.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <span className="text-[11px] font-mono font-bold text-[#55606D]">
                            {app.registrationNumber}
                          </span>
                          <h4 className="text-sm font-bold text-[#1E242B]">
                            {app.fullName}
                          </h4>
                          <span className="text-xs text-[#55606D]">{app.programChoice}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              app.status === "verified"
                                ? "bg-blue-100 text-blue-800"
                                : app.status === "accepted"
                                ? "bg-emerald-100 text-emerald-800"
                                : app.status === "revision_needed"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {app.status === "verified" && "Terverifikasi"}
                            {app.status === "accepted" && "Diterima"}
                            {app.status === "revision_needed" && "Perlu Revisi"}
                            {app.status === "pending" && "Pending"}
                          </span>

                          <button
                            onClick={() => {
                              setSelectedApp(app);
                              setVerifStatus(app.status);
                              setVerifNotes(app.adminNotes || "");
                            }}
                            className="p-1.5 rounded hover:bg-[#F3F1EC] text-[#153E75]"
                            title="Buka Verifikasi"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>


                {/* Audit Logs / Activity (5 Cols) */}
                <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-[#E5E2DC] shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
                    <h3 className="text-base font-bold font-sans text-[#153E75]">
                      Log Aktivitas Terkini
                    </h3>
                    <span className="text-[10px] font-semibold text-[#55606D]">Audit Trail</span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-xs space-y-1">
                      <div className="flex justify-between text-[11px] text-[#55606D]">
                        <span className="font-bold text-[#153E75]">Ust. Ahmad Fauzi (Super)</span>
                        <span>14 Nov, 10:15 WIB</span>
                      </div>
                      <p className="font-medium text-[#1E242B]">Memperbarui headline Hero Beranda</p>
                    </div>

                    <div className="p-3 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-xs space-y-1">
                      <div className="flex justify-between text-[11px] text-[#55606D]">
                        <span className="font-bold text-[#153E75]">Siti Aminah (Admin)</span>
                        <span>13 Nov, 15:30 WIB</span>
                      </div>
                      <p className="font-medium text-[#1E242B]">Verifikasi berkas PPDB-2026-0147</p>
                    </div>

                    <div className="p-3 rounded bg-[#FAF9F6] border border-[#E5E2DC] text-xs space-y-1">
                      <div className="flex justify-between text-[11px] text-[#55606D]">
                        <span className="font-bold text-[#153E75]">Siti Aminah (Admin)</span>
                        <span>12 Nov, 09:20 WIB</span>
                      </div>
                      <p className="font-medium text-[#1E242B]">Menerbitkan warta &quot;Beasiswa Madinah&quot;</p>
                    </div>
                  </div>
                </div>


              </div>
            </div>
          )}

          {/* 2. PPDB MANAGEMENT & SLIDE-OVER (PRD 4.3.B) */}
          {activeTab === "ppdb" && (
            <div className="space-y-6">
              {/* PPDB Sub-Tabs: Daftar Pendaftar vs Form Builder & Desain */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white rounded-xl border border-[#E5E2DC] shadow-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPpdbSubTab("applicants")}
                    style={{
                      backgroundColor: ppdbSubTab === "applicants" ? "#153E75" : "#FAF9F6",
                      color: ppdbSubTab === "applicants" ? "#FFFFFF" : "#1E242B",
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all min-h-[40px] border ${
                      ppdbSubTab === "applicants"
                        ? "border-[#0D274C] shadow-sm"
                        : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
                    }`}
                  >
                    <Users className={`w-4 h-4 ${ppdbSubTab === "applicants" ? "text-white" : "text-[#153E75]"}`} />
                    <span className="font-bold">
                      Daftar Pendaftar ({ppdbList.length})
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPpdbSubTab("builder")}
                    style={{
                      backgroundColor: ppdbSubTab === "builder" ? "#153E75" : "#FAF9F6",
                      color: ppdbSubTab === "builder" ? "#FFFFFF" : "#1E242B",
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all min-h-[40px] border ${
                      ppdbSubTab === "builder"
                        ? "border-[#0D274C] shadow-sm"
                        : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
                    }`}
                  >
                    <Palette className={`w-4 h-4 ${ppdbSubTab === "builder" ? "text-white" : "text-[#153E75]"}`} />
                    <span className="font-bold">
                      Pengaturan &amp; Desain Formulir PPDB
                    </span>
                  </button>
                </div>

                {ppdbSubTab === "applicants" && isSuper && (
                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#153E75] border border-[#E5E2DC] text-xs font-bold hover:bg-[#FAF9F6] min-h-[40px]"
                  >
                    <Download className="w-4 h-4 text-[#D4AF37]" />
                    <span>Ekspor CSV</span>
                  </button>
                )}
              </div>

              {ppdbSubTab === "builder" && siteSettings && (
                <PPDBFormManager
                  settings={siteSettings}
                  currentUser={currentUser}
                  onRefresh={fetchAllData}
                  onSuccessMessage={(msg) => {
                    setActionSuccess(msg);
                    setTimeout(() => setActionSuccess(null), 4000);
                  }}
                />
              )}

              {ppdbSubTab === "applicants" && (
                <>
                  {/* Filter and Search Bar */}
                  <div className="bg-white p-4 rounded-lg border border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-[#55606D]">Filter Status:</span>
                      {["all", "pending", "verified", "accepted", "revision_needed"].map((st) => {
                        const isActive = ppdbFilterStatus === st;
                        return (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setPpdbFilterStatus(st)}
                            style={{
                              backgroundColor: isActive ? "#153E75" : "#FAF9F6",
                              color: isActive ? "#FFFFFF" : "#1E242B",
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all min-h-[38px] border ${
                              isActive
                                ? "border-[#0D274C] shadow-sm"
                                : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
                            }`}
                          >
                            <span className="font-bold">
                              {st === "all" ? "Semua Status" : st.replace("_", " ")}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search className="w-3.5 h-3.5 text-[#55606D] absolute left-3 top-3" />
                      <input
                        type="text"
                        value={ppdbSearchQuery}
                        onChange={(e) => setPpdbSearchQuery(e.target.value)}
                        placeholder="Cari nama, No. Reg, NISN..."
                        className="w-full pl-8 pr-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  {/* Data Table */}
                  <div className="bg-white rounded-lg border border-[#E5E2DC] overflow-x-auto shadow-sm">
                    <table className="min-w-full divide-y divide-[#E5E2DC] text-xs">
                      <thead className="bg-[#FAF9F6] text-[#153E75] font-bold">
                        <tr>
                          <th className="px-4 py-3 text-left">No. Registrasi</th>
                          <th className="px-4 py-3 text-left">Nama Calon Santri</th>
                          <th className="px-4 py-3 text-left">NISN</th>
                          <th className="px-4 py-3 text-left">Pilihan Program</th>
                          <th className="px-4 py-3 text-left">Asal Sekolah</th>
                          <th className="px-4 py-3 text-left">Status</th>
                          <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E2DC] text-[#1E242B]">
                        {filteredPPDB.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-4 py-8 text-center text-[#55606D]">
                              Tidak ada data pendaftar yang sesuai dengan filter pencarian.
                            </td>
                          </tr>
                        ) : (
                          filteredPPDB.map((app) => (
                            <tr key={app.id} className="hover:bg-[#FAF9F6] transition-colors">
                              <td className="px-4 py-3 font-mono font-semibold text-[#153E75]">
                                {app.registrationNumber}
                              </td>
                              <td className="px-4 py-3 font-bold">{app.fullName}</td>
                              <td className="px-4 py-3 font-mono">{app.nisn}</td>
                              <td className="px-4 py-3">{app.programChoice}</td>
                              <td className="px-4 py-3 text-[#55606D]">{app.originSchool}</td>
                              <td className="px-4 py-3">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    app.status === "verified"
                                      ? "bg-blue-100 text-blue-800"
                                      : app.status === "accepted"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : app.status === "revision_needed"
                                      ? "bg-rose-100 text-rose-800"
                                      : "bg-amber-100 text-amber-800"
                                  }`}
                                >
                                  {app.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  onClick={() => {
                                    setSelectedApp(app);
                                    setVerifStatus(app.status);
                                    setVerifNotes(app.adminNotes || "");
                                  }}
                                  className="px-3 py-1 rounded bg-[#153E75] text-white text-[11px] font-semibold hover:bg-[#0D274C]"
                                >
                                  Verifikasi Berkas
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}

          {/* MANAJEMEN PESAN & KOTAK SARAN */}
          {activeTab === "feedback" && (
            <FeedbackManager
              currentUser={currentUser}
              feedbackMessages={feedbackList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 3. POSTS MANAGEMENT (CRUD) */}
          {activeTab === "posts" && (
            <PostManager
              posts={postsList}
              currentUser={currentUser}
              onRefresh={fetchAllData}
              onSuccessMessage={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 4. SETTINGS VIEW (SUPER ADMIN ONLY) (PRD 4.3.A) */}
          {activeTab === "settings" && isSuper && siteSettings && (
            <div className="max-w-4xl bg-white p-6 sm:p-8 rounded-lg border border-[#E5E2DC] shadow-sm space-y-6">
              <div className="border-b border-[#E5E2DC] pb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-sans text-[#153E75]">
                    Pengaturan Tampilan &amp; Identitas Beranda
                  </h3>
                  <p className="text-xs text-[#55606D]">
                    Perubahan pada formulir ini akan langsung tersimpan ke database CMS.
                  </p>
                </div>
              </div>

              {settingsNotice && (
                <div className="p-3.5 rounded bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs">
                  {settingsNotice}
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-6">
                {/* 1. Logo & Identitas Madrasah */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-[#E5E2DC] pb-1">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                      1. Logo &amp; Identitas Madrasah
                    </h4>
                  </div>

                  <p className="text-xs text-[#55606D]">
                    Atur logo resmi MA Ihya&apos; As-Sunnah Singkut yang tampil di navbar navigasi atas (desktop &amp; mobile) dan bagian footer lembaga. Anda dapat mengunggah berkas foto langsung atau menyalin tautan gambar.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-8 space-y-3">
                      <ImageUploader
                        value={siteSettings.logoUrl || ""}
                        onChange={(url) => setSiteSettings({ ...siteSettings, logoUrl: url })}
                        label="Logo Resmi Lembaga (Bilah Menu &amp; Footer)"
                        recommendedAspect="1:1 Persegi (atau Format Transparan)"
                        recommendedResolution="512 x 512 piksel (Maksimal 2 MB)"
                        maxSizeMb={2}
                        aspectClass="aspect-square max-w-[120px]"
                        description="Gunakan logo berlatar transparan (format PNG atau SVG) agar menyatu dengan warna tema navigasi madrasah."
                      />

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setSiteSettings({ ...siteSettings, logoUrl: "" })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-white text-xs font-semibold text-[#153E75] transition-colors min-h-[36px]"
                        >
                          <span>Gunakan Monogram Bawaan (IAS)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSiteSettings({ ...siteSettings, logoUrl: "/images/logo-madrasah.svg" })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D4AF37]/50 bg-[#F3F1EC] hover:bg-[#FAF9F6] text-xs font-semibold text-[#153E75] transition-colors min-h-[36px]"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Gunakan Logo Resmi SVG MA Ihya&apos; As-Sunnah</span>
                        </button>
                      </div>
                    </div>

                    {/* Live Preview of Logo */}
                    <div className="lg:col-span-4 p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-3">
                      <span className="text-[11px] font-bold text-[#1E242B] block uppercase tracking-wider">
                        Pratinjau Logo Aktif:
                      </span>
                      
                      {/* Light preview */}
                      <div className="p-3 rounded bg-white border border-[#E5E2DC] flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-white border border-[#D4AF37] flex items-center justify-center p-1 overflow-hidden relative shrink-0 shadow-xs">
                          <Image
                            src={siteSettings.logoUrl || "/uploads/logo_ma_full.png"}
                            alt="Logo Preview"
                            fill
                            sizes="48px"
                            className="object-contain p-0.5"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-[#153E75] block truncate">
                            MA IHYA&apos; AS-SUNNAH
                          </span>
                          <span className="text-[10px] text-[#55606D] block">
                            Tampilan Menu Atas
                          </span>
                        </div>
                      </div>

                      {/* Dark preview */}
                      <div className="p-3 rounded bg-[#0D274C] border border-[#D4AF37]/40 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-white border border-[#D4AF37] flex items-center justify-center p-1 overflow-hidden relative shrink-0 shadow-xs">
                          <Image
                            src={siteSettings.logoUrl || "/uploads/logo_ma_full.png"}
                            alt="Logo Preview"
                            fill
                            sizes="48px"
                            className="object-contain p-0.5"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-white block truncate">
                            MA IHYA&apos; AS-SUNNAH
                          </span>
                          <span className="text-[10px] text-[#D4AF37] block">
                            Tampilan Footer &amp; Gelap
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Hero Section Teks Beranda */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] border-b border-[#E5E2DC] pb-1">
                    2. Teks Utama Banner Hero
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-[#1E242B] mb-1">
                      Label Atas (Eyebrow Text)
                    </label>
                    <input
                      type="text"
                      value={siteSettings.eyebrowText}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, eyebrowText: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E242B] mb-1">
                      Headline Utama (Hero H1)
                    </label>
                    <input
                      type="text"
                      value={siteSettings.heroHeadline}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, heroHeadline: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E242B] mb-1">
                      Deskripsi Penjelas (Hero Sub-title)
                    </label>
                    <textarea
                      rows={3}
                      value={siteSettings.heroDescription}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, heroDescription: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* 3. Hero Carousel / Slider Rotasi Gambar */}
                <div className="pt-4 border-t border-[#E5E2DC]">
                  <HeroSliderManager
                    slides={
                      siteSettings.heroSlider && siteSettings.heroSlider.length > 0
                        ? siteSettings.heroSlider
                        : [
                            {
                              id: "slide-1",
                              imageUrl: siteSettings.heroImageUrl || "/images/hero-santri.jpg",
                              title: "Mushaf Tahfidz Al-Qur'an",
                              caption:
                                siteSettings.heroImageCaption ||
                                "Dokumentasi halaqah tahfidz Al-Qur'an pagi santri di Masjid Kampus MA Ihya' As-Sunnah Singkut",
                            },
                            {
                              id: "slide-2",
                              imageUrl: "/images/hero-santri-halaqah.jpg",
                              title: "Halaqah Qur'an Bersanad",
                              caption:
                                "Suasana santri menyimak setoran hafalan Al-Qur'an bersama asatidz di halaqah masjid madrasah",
                            },
                            {
                              id: "slide-3",
                              imageUrl: "/images/gallery/lab-sains.jpg",
                              title: "Praktikum Sains & Riset KSM",
                              caption:
                                "Eksplorasi sains modern dan praktikum biologi serta fisika terpadu di laboratorium madrasah",
                            },
                            {
                              id: "slide-4",
                              imageUrl: "/images/kajian-adab.jpg",
                              title: "Pembinaan Adab & Turats",
                              caption:
                                "Pembiasaan adab islami dan pengkajian kitab turats ulama salaf dalam kehidupan asrama 24 jam",
                            },
                          ]
                    }
                    interval={siteSettings.heroSliderInterval ?? 5}
                    currentUser={currentUser}
                    onChangeSlides={(newSlides) =>
                      setSiteSettings({
                        ...siteSettings,
                        heroSlider: newSlides,
                        heroImageUrl: newSlides[0]?.imageUrl || siteSettings.heroImageUrl,
                        heroImageCaption: newSlides[0]?.caption || siteSettings.heroImageCaption,
                      })
                    }
                    onChangeInterval={(newInterval) =>
                      setSiteSettings({
                        ...siteSettings,
                        heroSliderInterval: newInterval,
                      })
                    }
                    onSaveDirect={async (newSlides, newInterval) => {
                      if (!currentUser || currentUser.role !== "super_admin" || !siteSettings) return false;
                      try {
                        const updatedSettings: SiteSettings = {
                          ...siteSettings,
                          heroSlider: newSlides,
                          heroSliderInterval: newInterval ?? siteSettings.heroSliderInterval ?? 5,
                          heroImageUrl: newSlides[0]?.imageUrl || siteSettings.heroImageUrl,
                          heroImageCaption: newSlides[0]?.caption || siteSettings.heroImageCaption,
                        };
                        const res = await fetch("/api/admin/settings", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            userEmail: currentUser.email,
                            userRole: currentUser.role,
                            settings: updatedSettings,
                          }),
                        });
                        const data = await res.json();
                        if (data.success) {
                          setSiteSettings(updatedSettings);
                          return true;
                        }
                        return false;
                      } catch (err) {
                        console.error("Error direct save hero slider:", err);
                        return false;
                      }
                    }}
                    onNotify={(msg) => {
                      setActionSuccess(msg);
                      setTimeout(() => setActionSuccess(null), 4000);
                    }}
                  />
                </div>

                {/* Kalam Mudir Settings */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] border-b border-[#E5E2DC] pb-1">
                    4. Kalam Mudir Madrasah
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-[#1E242B] mb-1">
                      Kutipan Kalam Mudir
                    </label>
                    <textarea
                      rows={3}
                      value={siteSettings.mudirQuote}
                      onChange={(e) =>
                        setSiteSettings({ ...siteSettings, mudirQuote: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] italic"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Nama Kepala Madrasah
                      </label>
                      <input
                        type="text"
                        value={siteSettings.mudirName}
                        onChange={(e) =>
                          setSiteSettings({ ...siteSettings, mudirName: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Jabatan Resmi
                      </label>
                      <input
                        type="text"
                        value={siteSettings.mudirTitle}
                        onChange={(e) =>
                          setSiteSettings({ ...siteSettings, mudirTitle: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <ImageUploader
                    value={siteSettings.mudirPhotoUrl || ""}
                    onChange={(url) =>
                      setSiteSettings({ ...siteSettings, mudirPhotoUrl: url })
                    }
                    label="Pasfoto Resmi Kepala Madrasah (Mudir)"
                    recommendedAspect="3:4 Portrait (Pasfoto)"
                    recommendedResolution="600 x 800 piksel (Minimal 400 x 500 px)"
                    maxSizeMb={1}
                    aspectClass="aspect-[3/4] max-w-[180px]"
                    description="Foto resmi Mudir / Kepala Madrasah untuk kartu kutipan pesan amanat beranda."
                  />
                </div>

                {/* Contact Settings */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] border-b border-[#E5E2DC] pb-1">
                    5. Kontak &amp; Sekretariat Madrasah
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Alamat Lengkap Kampus
                      </label>
                      <input
                        type="text"
                        value={siteSettings.contact.address}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            contact: { ...siteSettings.contact, address: e.target.value },
                          })
                        }
                        placeholder="Contoh: Jl. Poros Singkut No. 04, Desa Bukit Tigo..."
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Nomor WhatsApp Layanan Resmi
                      </label>
                      <input
                        type="text"
                        value={siteSettings.contact.whatsapp}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            contact: { ...siteSettings.contact, whatsapp: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Telepon Kantor / Sekretariat
                      </label>
                      <input
                        type="text"
                        value={siteSettings.contact.phone}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            contact: { ...siteSettings.contact, phone: e.target.value },
                          })
                        }
                        placeholder="+62 743 21980"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Surel (Email) Madrasah
                      </label>
                      <input
                        type="email"
                        value={siteSettings.contact.email}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            contact: { ...siteSettings.contact, email: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Jam Pelayanan Kantor
                      </label>
                      <input
                        type="text"
                        value={siteSettings.contact.operationalHours}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            contact: { ...siteSettings.contact, operationalHours: e.target.value },
                          })
                        }
                        placeholder="Senin - Sabtu: 07.30 - 15.30 WIB"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>


                {/* 6. Running Text di Bawah Navigasi */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E2DC] pb-2">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                        6. Teks Berjalan di Bawah Navigasi (Running Text / Pengumuman)
                      </h4>
                    </div>

                    <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-[#153E75]">
                      <input
                        type="checkbox"
                        checked={siteSettings.runningText?.enabled ?? true}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            runningText: {
                              ...(siteSettings.runningText || {
                                label: "Info Terkini",
                                content: "",
                                speed: "normal",
                              }),
                              enabled: e.target.checked,
                            },
                          })
                        }
                        className="w-4 h-4 rounded text-[#153E75] focus:ring-[#D4AF37]"
                      />
                      <span>Aktifkan Running Text</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Label / Badge Penanda
                      </label>
                      <input
                        type="text"
                        value={siteSettings.runningText?.label || "Info Terkini"}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            runningText: {
                              ...(siteSettings.runningText || {
                                enabled: true,
                                content: "",
                                speed: "normal",
                              }),
                              label: e.target.value,
                            },
                          })
                        }
                        placeholder="Info Terkini / Pengumuman"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Kecepatan Gerak
                      </label>
                      <select
                        value={siteSettings.runningText?.speed || "normal"}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            runningText: {
                              ...(siteSettings.runningText || {
                                enabled: true,
                                label: "Info Terkini",
                                content: "",
                              }),
                              speed: e.target.value as "normal" | "slow" | "fast",
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="slow">Lambat (45 detik per putaran)</option>
                        <option value="normal">Sedang / Standar (28 detik per putaran)</option>
                        <option value="fast">Cepat (18 detik per putaran)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E242B] mb-1">
                      Isi Teks Berjalan (Pengumuman Lengkap) *
                    </label>
                    <textarea
                      rows={3}
                      value={siteSettings.runningText?.content || ""}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          runningText: {
                            ...(siteSettings.runningText || {
                              enabled: true,
                              label: "Info Terkini",
                              speed: "normal",
                            }),
                            content: e.target.value,
                          },
                        })
                      }
                      placeholder="Tuliskan teks pengumuman yang akan mengalir terus menerus di bawah bilah menu..."
                      className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                    />
                    <p className="text-[11px] text-[#55606D] mt-1">
                      Teks ini akan mengalir horizontal tepat di bawah navigasi utama website. Pengunjung dapat menahan kursor di atas teks untuk menjeda putaran.
                    </p>
                  </div>

                  {/* Pratinjau Teks Berjalan */}
                  <div className="p-3 rounded-lg bg-[#0D274C] text-white border border-[#D4AF37]/40 space-y-1">
                    <span className="text-[10px] text-[#D4AF37] font-bold block uppercase tracking-wider">
                      Pratinjau Tampilan di Website:
                    </span>
                    <div className="flex items-center gap-2 overflow-hidden text-xs py-1">
                      <span className="px-2 py-0.5 rounded bg-[#153E75] text-[#D4AF37] font-bold shrink-0 text-[10px] uppercase border border-[#D4AF37]/30">
                        {siteSettings.runningText?.label || "Info Terkini"}
                      </span>
                      <span className="truncate text-[#FAF9F6] font-medium">
                        {siteSettings.runningText?.content || "Belum ada teks pengumuman berjalan..."}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 7. Pengaturan Tema & Warna Dominan Website */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <div className="flex items-center gap-2 border-b border-[#E5E2DC] pb-2">
                    <Palette className="w-4 h-4 text-[#D4AF37]" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                      7. Pengaturan Tema &amp; Warna Dominan Website
                    </h4>
                  </div>

                  <p className="text-xs text-[#55606D]">
                    Sesuaikan warna tema dominan (primer dan aksen) serta preferensi mode gelap/terang seluruh halaman website madrasah.
                  </p>

                  {/* Pilihan Preset Tema */}
                  <div>
                    <label className="block text-xs font-bold text-[#1E242B] mb-2">
                      Pilihan Palet Warna Dominan
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {[
                        {
                          id: "green",
                          name: "Hijau Pesantren",
                          primary: "#0F3D2E",
                          primaryDark: "#0A291E",
                          accent: "#C5A059",
                          desc: "Identitas resmi hijau pesantren klasik",
                        },
                        {
                          id: "navy",
                          name: "Biru Samudra",
                          primary: "#153E75",
                          primaryDark: "#0D274C",
                          accent: "#D4AF37",
                          desc: "Modern, tenang, dan akademik terpercaya",
                        },
                        {
                          id: "maroon",
                          name: "Merah Marun / Bordeaux",
                          primary: "#5C1924",
                          primaryDark: "#3B0D14",
                          accent: "#D4AF37",
                          desc: "Klasik, berwibawa, dan elegan",
                        },
                        {
                          id: "teal",
                          name: "Teal Zamrud",
                          primary: "#0E564C",
                          primaryDark: "#093932",
                          accent: "#E0A96D",
                          desc: "Segar, kontemporer, dan bersahabat",
                        },
                        {
                          id: "brown",
                          name: "Cokelat Terrakota",
                          primary: "#5E3A28",
                          primaryDark: "#3D2519",
                          accent: "#D4A373",
                          desc: "Hangat, bersahaja, nuansa pondok klasik",
                        },
                        {
                          id: "custom",
                          name: "Warna Kustom (Bebas)",
                          primary: siteSettings.theme?.primaryColor || "#153E75",
                          primaryDark: siteSettings.theme?.primaryDarkColor || "#0D274C",
                          accent: siteSettings.theme?.accentColor || "#D4AF37",
                          desc: "Tentukan kode warna heksadesimal mandiri",
                        },
                      ].map((preset) => {
                        const isSelected =
                          (siteSettings.theme?.preset || "green") === preset.id;
                        return (
                          <button
                            type="button"
                            key={preset.id}
                            onClick={() => {
                              if (preset.id === "custom") {
                                setSiteSettings({
                                  ...siteSettings,
                                  theme: {
                                    preset: "custom",
                                    primaryColor: siteSettings.theme?.primaryColor || "#153E75",
                                    primaryDarkColor: siteSettings.theme?.primaryDarkColor || "#0D274C",
                                    accentColor: siteSettings.theme?.accentColor || "#D4AF37",
                                    defaultMode: siteSettings.theme?.defaultMode || "light",
                                  },
                                });
                              } else {
                                setSiteSettings({
                                  ...siteSettings,
                                  theme: {
                                    preset: preset.id as "green" | "navy" | "maroon" | "teal" | "brown" | "custom",
                                    primaryColor: preset.primary,
                                    primaryDarkColor: preset.primaryDark,
                                    accentColor: preset.accent,
                                    defaultMode: siteSettings.theme?.defaultMode || "light",
                                  },
                                });
                              }
                            }}
                            className={`p-3 rounded-lg border text-left transition-all min-h-[44px] flex flex-col justify-between ${
                              isSelected
                                ? "border-[#D4AF37] ring-2 ring-[#D4AF37] bg-[#FAF9F6] shadow-sm"
                                : "border-[#E5E2DC] hover:border-[#D4AF37] bg-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="font-bold text-xs text-[#1E242B]">
                                {preset.name}
                              </span>
                              <div className="flex items-center gap-1">
                                <span
                                  className="w-4 h-4 rounded-full border border-black/10 inline-block shadow-2xs"
                                  style={{ backgroundColor: preset.primary }}
                                  title={`Primer: ${preset.primary}`}
                                />
                                <span
                                  className="w-4 h-4 rounded-full border border-black/10 inline-block shadow-2xs"
                                  style={{ backgroundColor: preset.accent }}
                                  title={`Aksen: ${preset.accent}`}
                                />
                              </div>
                            </div>
                            <span className="text-[11px] text-[#55606D]">
                              {preset.desc}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Input Warna Primer & Aksen */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Warna Utama / Dominan (Primary)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={siteSettings.theme?.primaryColor || "#153E75"}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              theme: {
                                ...(siteSettings.theme || {
                                  preset: "custom",
                                  primaryDarkColor: "#0D274C",
                                  accentColor: "#D4AF37",
                                  defaultMode: "light",
                                }),
                                preset: "custom",
                                primaryColor: e.target.value,
                              },
                            })
                          }
                          className="w-10 h-10 rounded border border-[#E5E2DC] cursor-pointer p-0.5 bg-white shrink-0"
                        />
                        <input
                          type="text"
                          value={siteSettings.theme?.primaryColor || "#153E75"}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              theme: {
                                ...(siteSettings.theme || {
                                  preset: "custom",
                                  primaryDarkColor: "#0D274C",
                                  accentColor: "#D4AF37",
                                  defaultMode: "light",
                                }),
                                preset: "custom",
                                primaryColor: e.target.value,
                              },
                            })
                          }
                          placeholder="#153E75"
                          className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <span className="text-[10px] text-[#55606D] mt-0.5 block">
                        Digunakan pada tombol utama, navbar, dan header section.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Warna Utama Gelap (Primary Dark)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={siteSettings.theme?.primaryDarkColor || "#0D274C"}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              theme: {
                                ...(siteSettings.theme || {
                                  preset: "custom",
                                  primaryColor: "#153E75",
                                  accentColor: "#D4AF37",
                                  defaultMode: "light",
                                }),
                                preset: "custom",
                                primaryDarkColor: e.target.value,
                              },
                            })
                          }
                          className="w-10 h-10 rounded border border-[#E5E2DC] cursor-pointer p-0.5 bg-white shrink-0"
                        />
                        <input
                          type="text"
                          value={siteSettings.theme?.primaryDarkColor || "#0D274C"}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              theme: {
                                ...(siteSettings.theme || {
                                  preset: "custom",
                                  primaryColor: "#153E75",
                                  accentColor: "#D4AF37",
                                  defaultMode: "light",
                                }),
                                preset: "custom",
                                primaryDarkColor: e.target.value,
                              },
                            })
                          }
                          placeholder="#0D274C"
                          className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <span className="text-[10px] text-[#55606D] mt-0.5 block">
                        Digunakan pada state hover tombol, running text, dan sub-elemen pekat.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Warna Aksen / Emas (Accent)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={siteSettings.theme?.accentColor || "#D4AF37"}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              theme: {
                                ...(siteSettings.theme || {
                                  preset: "custom",
                                  primaryColor: "#153E75",
                                  primaryDarkColor: "#0D274C",
                                  defaultMode: "light",
                                }),
                                preset: "custom",
                                accentColor: e.target.value,
                              },
                            })
                          }
                          className="w-10 h-10 rounded border border-[#E5E2DC] cursor-pointer p-0.5 bg-white shrink-0"
                        />
                        <input
                          type="text"
                          value={siteSettings.theme?.accentColor || "#D4AF37"}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              theme: {
                                ...(siteSettings.theme || {
                                  preset: "custom",
                                  primaryColor: "#153E75",
                                  primaryDarkColor: "#0D274C",
                                  defaultMode: "light",
                                }),
                                preset: "custom",
                                accentColor: e.target.value,
                              },
                            })
                          }
                          placeholder="#D4AF37"
                          className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <span className="text-[10px] text-[#55606D] mt-0.5 block">
                        Digunakan pada badge, garis bawah aktif, ikon sorotan, dan ornamen.
                      </span>
                    </div>
                  </div>

                  {/* Mode Tampilan Bawaan (Default Mode) */}
                  <div className="pt-3 border-t border-[#E5E2DC]">
                    <label className="block text-xs font-bold text-[#1E242B] mb-2">
                      Mode Tampilan Bawaan Pengunjung (Default Display Mode)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          id: "light",
                          name: "Mode Terang (Light)",
                          icon: Sun,
                          desc: "Latar putih krem hangat dengan teks kontras tinggi.",
                        },
                        {
                          id: "dark",
                          name: "Mode Gelap (Dark)",
                          icon: Moon,
                          desc: "Latar malam tematik yang ramah mata saat redup.",
                        },
                        {
                          id: "system",
                          name: "Otomatis (System)",
                          icon: Monitor,
                          desc: "Mengikuti pengaturan tema di sistem perangkat pengunjung.",
                        },
                      ].map((modeOption) => {
                        const IconComp = modeOption.icon;
                        const isModeSelected =
                          (siteSettings.theme?.defaultMode || "light") === modeOption.id;
                        return (
                          <button
                            type="button"
                            key={modeOption.id}
                            onClick={() =>
                              setSiteSettings({
                                ...siteSettings,
                                theme: {
                                  ...(siteSettings.theme || {
                                    preset: "green",
                                    primaryColor: "#153E75",
                                    primaryDarkColor: "#0D274C",
                                    accentColor: "#D4AF37",
                                  }),
                                  defaultMode: modeOption.id as "light" | "dark" | "system",
                                },
                              })
                            }
                            className={`p-3 rounded-lg border text-left transition-all min-h-[44px] flex items-start gap-3 ${
                              isModeSelected
                                ? "border-[#D4AF37] ring-2 ring-[#D4AF37] bg-[#FAF9F6] shadow-sm"
                                : "border-[#E5E2DC] hover:border-[#D4AF37] bg-white"
                            }`}
                          >
                            <div className={`p-2 rounded mt-0.5 ${isModeSelected ? "bg-[#153E75] text-[#D4AF37]" : "bg-[#FAF9F6] text-[#55606D]"}`}>
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div>
                              <span className="font-bold text-xs text-[#1E242B] block">
                                {modeOption.name}
                              </span>
                              <span className="text-[11px] text-[#55606D] block mt-0.5">
                                {modeOption.desc}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Pratinjau Langsung Tema (Live Preview Box) */}
                  <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-3">
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider block">
                      Pratinjau Komponen dengan Warna Pilihan:
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <div
                        className="px-4 py-2 rounded text-xs font-semibold text-white shadow-xs inline-flex items-center gap-2"
                        style={{ backgroundColor: siteSettings.theme?.primaryColor || "#153E75" }}
                      >
                        <span>Tombol Utama</span>
                        <ArrowUpRight className="w-3.5 h-3.5" style={{ color: siteSettings.theme?.accentColor || "#D4AF37" }} />
                      </div>
                      <div
                        className="px-4 py-2 rounded text-xs font-semibold text-white shadow-xs inline-flex items-center gap-2"
                        style={{ backgroundColor: siteSettings.theme?.primaryDarkColor || "#0D274C" }}
                      >
                        <span>Hover / Running Text</span>
                      </div>
                      <div
                        className="px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border shadow-2xs"
                        style={{
                          backgroundColor: `${siteSettings.theme?.accentColor || "#D4AF37"}1A`,
                          borderColor: siteSettings.theme?.accentColor || "#D4AF37",
                          color: siteSettings.theme?.primaryColor || "#153E75",
                        }}
                      >
                        Badge Aksen
                      </div>
                    </div>
                  </div>
                </div>

                {/* 8. Pengaturan Pop-up Dialog Pengunjung (PPDB / Berita Terkini) */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E2DC] pb-3">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#D4AF37]" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                        8. Pengaturan Pop-up Dialog Pengunjung (PPDB / Berita Terkini)
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPreviewPopupOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#D4AF37] text-[#153E75] text-[11px] font-bold hover:bg-[#F3F1EC] transition-colors shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Uji Pratinjau Pop-up</span>
                      </button>

                      {/* Toggle On/Off Switch */}
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <span className="text-xs font-semibold text-[#1E242B]">Status:</span>
                        <input
                          type="checkbox"
                          checked={siteSettings.popupBanner?.enabled ?? false}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              popupBanner: {
                                ...(siteSettings.popupBanner || {
                                  enabled: false,
                                  type: "ppdb",
                                  badge: "Penerimaan Santri Baru TA 2026/2027",
                                  title: "Pendaftaran Santri Baru (PPDB) Resmi Dibuka!",
                                  content: "Segera daftarkan putra-putri Anda melalui portal PPDB online madrasah.",
                                  buttonText: "Daftar PPDB Online Sekarang",
                                  buttonLink: "/ppdb",
                                  showOncePerSession: true,
                                }),
                                enabled: e.target.checked,
                              },
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600 relative"></div>
                        <span className={`text-xs font-bold ${siteSettings.popupBanner?.enabled ? "text-emerald-700" : "text-gray-500"}`}>
                          {siteSettings.popupBanner?.enabled ? "AKTIF" : "NONAKTIF"}
                        </span>
                      </label>
                    </div>
                  </div>

                  <p className="text-xs text-[#55606D]">
                    Dialog pop-up ini akan otomatis menyambut pengunjung begitu pertama kali membuka website. Sangat efektif untuk mempromosikan pembukaan PPDB, pendaftaran beasiswa, atau warta berita penting lainnya.
                  </p>

                  {/* Tombol Preset Cepat */}
                  <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <span className="text-[11px] font-bold text-[#1E242B] block">
                      Gunakan Template Preset Cepat:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              enabled: true,
                              type: "ppdb",
                              badge: "PENERIMAAN SANTRI BARU TA 2026/2027",
                              title: "Pendaftaran Santri Baru (PPDB) Resmi Dibuka!",
                              subtitle: "Kuota Terbatas Putra & Putri",
                              content: "Alhamdulillah, MA Ihya' As-Sunnah Singkut membuka pendaftaran santri baru untuk jenjang Madrasah Aliyah berbasis pesantren salaf. Segera daftarkan putra-putri Anda sebelum kuota terpenuhi.",
                              imageUrl: siteSettings.popupBanner?.imageUrl || "",
                              buttonText: "Daftar PPDB Online Sekarang",
                              buttonLink: "/ppdb",
                              secondaryButtonText: "Tanya Panitia via WA",
                              secondaryButtonLink: "https://wa.me/6285384780910",
                              showOncePerSession: true,
                            },
                          })
                        }
                        className="px-3 py-1.5 rounded bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors"
                      >
                        🎓 Preset PPDB Online
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              enabled: true,
                              type: "berita",
                              badge: "WARTA & BERITA TERKINI",
                              title: "Informasi Penting & Perkembangan Terkini Madrasah",
                              subtitle: "Kabar MA Ihya' As-Sunnah",
                              content: "Simak liputan berita terbaru, dokumentasi kegiatan santri, dan pengumuman resmi dari civitas akademika MA Ihya' As-Sunnah Singkut.",
                              imageUrl: siteSettings.popupBanner?.imageUrl || "",
                              buttonText: "Baca Warta Selengkapnya",
                              buttonLink: "#berita",
                              secondaryButtonText: "Kontak Humas",
                              secondaryButtonLink: "https://wa.me/6285384780910",
                              showOncePerSession: true,
                            },
                          })
                        }
                        className="px-3 py-1.5 rounded bg-blue-50 border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors"
                      >
                        📰 Preset Warta &amp; Berita
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              enabled: true,
                              type: "custom",
                              badge: "PROGRAM KHUSUS",
                              title: "Program Beasiswa Tahfidz & Kader Da'i Berprestasi",
                              subtitle: "Peluang Beasiswa Penuh",
                              content: "MA Ihya' As-Sunnah membuka jalur beasiswa khusus bagi calon santri penghafal Al-Qur'an dan santri berprestasi tingkat provinsi/nasional.",
                              imageUrl: siteSettings.popupBanner?.imageUrl || "",
                              buttonText: "Pelajari Syarat Beasiswa",
                              buttonLink: "/ppdb",
                              secondaryButtonText: "Konsultasi Syarat",
                              secondaryButtonLink: "https://wa.me/6285384780910",
                              showOncePerSession: true,
                            },
                          })
                        }
                        className="px-3 py-1.5 rounded bg-amber-50 border border-amber-300 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition-colors"
                      >
                        ⭐ Preset Acara / Beasiswa
                      </button>
                    </div>
                  </div>

                  {/* Form Konfigurasi Input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Kategori Pop-up
                      </label>
                      <select
                        value={siteSettings.popupBanner?.type || "ppdb"}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              type: e.target.value as "ppdb" | "berita" | "custom",
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="ppdb">Penerimaan Santri Baru (PPDB)</option>
                        <option value="berita">Warta &amp; Berita Terkini</option>
                        <option value="custom">Pengumuman Khusus Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Badge / Label Kategori (Pojok Kiri)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.badge || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              badge: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: PENERIMAAN SANTRI BARU TA 2026/2027"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Judul Utama Pop-up
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.title || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              title: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: Pendaftaran Santri Baru (PPDB) Resmi Dibuka!"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Subjudul / Keterangan Singkat (Opsional)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.subtitle || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              subtitle: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: Gelombang 1 Dibuka Hingga 30 April"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Isi Teks Lengkap Pengumuman
                      </label>
                      <textarea
                        rows={3}
                        value={siteSettings.popupBanner?.content || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              content: e.target.value,
                            },
                          })
                        }
                        placeholder="Tuliskan isi pengumuman atau ajakan lengkap di sini..."
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    {/* Gambar Poster Flyer */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Poster / Flyer Banner Pengumuman (Opsional)
                      </label>
                      <ImageUploader
                        value={siteSettings.popupBanner?.imageUrl || ""}
                        onChange={(url) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              imageUrl: url,
                            },
                          })
                        }
                        label="Unggah Flyer / Poster Pengumuman (Rasio 16:9 disarankan)"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Teks Tombol Utama
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.buttonText || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              buttonText: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: Daftar PPDB Online Sekarang"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Tautan Tombol Utama
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.buttonLink || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              buttonLink: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: /ppdb atau /berita atau #ppdb"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Teks Tombol Sekunder (Opsional)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.secondaryButtonText || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              secondaryButtonText: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: Konsultasi via WhatsApp"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Tautan Tombol Sekunder (Opsional)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.popupBanner?.secondaryButtonLink || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            popupBanner: {
                              ...(siteSettings.popupBanner || {
                                enabled: true,
                                type: "ppdb",
                                badge: "",
                                title: "",
                                content: "",
                                buttonText: "Buka Informasi",
                                buttonLink: "/ppdb",
                              }),
                              secondaryButtonLink: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: https://wa.me/6285384780910"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-2">
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={siteSettings.popupBanner?.showOncePerSession ?? true}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              popupBanner: {
                                ...(siteSettings.popupBanner || {
                                  enabled: true,
                                  type: "ppdb",
                                  badge: "",
                                  title: "",
                                  content: "",
                                  buttonText: "Buka Informasi",
                                  buttonLink: "/ppdb",
                                }),
                                showOncePerSession: e.target.checked,
                              },
                            })
                          }
                          className="w-4 h-4 rounded border-[#E5E2DC] text-[#153E75] focus:ring-[#D4AF37]"
                        />
                        <span className="text-xs font-medium text-[#1E242B]">
                          Hanya tampilkan 1 kali per sesi kunjungan browser (disarankan agar pengunjung tidak terganggu)
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* 9. Pengaturan Peta Lokasi & Navigasi Kampus (Google Maps / OpenStreetMap) */}
                <div className="space-y-4 pt-4 border-t border-[#E5E2DC]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E2DC] pb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#D4AF37]" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                        9. Pengaturan Peta Lokasi &amp; Navigasi Kampus (Google Maps)
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Toggle On/Off Switch */}
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <span className="text-xs font-semibold text-[#1E242B]">Status:</span>
                        <input
                          type="checkbox"
                          checked={siteSettings.maps?.enabled ?? true}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              maps: {
                                ...(siteSettings.maps || {
                                  enabled: true,
                                  title: "Peta Lokasi Kampus & Navigasi Rute",
                                  subtitle: siteSettings.contact.address || "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
                                  embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=102.63%2C-2.58%2C102.71%2C-2.52&layer=mapnik&marker=-2.5516%2C102.6714",
                                  directUrl: "https://maps.google.com/?q=Singkut+Sarolangun+Jambi",
                                  placeName: "MA Ihya' As-Sunnah Singkut",
                                  coordinates: "-2.5516°, 102.6714°",
                                  showFloatingCard: true,
                                }),
                                enabled: e.target.checked,
                              },
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600 relative"></div>
                        <span className={`text-xs font-bold ${siteSettings.maps?.enabled !== false ? "text-emerald-700" : "text-gray-500"}`}>
                          {siteSettings.maps?.enabled !== false ? "AKTIF" : "NONAKTIF"}
                        </span>
                      </label>
                    </div>
                  </div>

                  <p className="text-xs text-[#55606D]">
                    Peta interaktif ini tampil pada halaman beranda bagian Kontak dan halaman <code>/kontak</code>, dilengkapi pin animasi radar sonar, petunjuk arah Google Maps, dan tombol salin alamat.
                  </p>

                  {/* Tombol Preset Cepat */}
                  <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <span className="text-[11px] font-bold text-[#1E242B] block">
                      Gunakan Template Preset Cepat:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              enabled: true,
                              title: "Peta Lokasi Kampus & Navigasi Rute",
                              subtitle: siteSettings.contact.address || "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
                              embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=102.63%2C-2.58%2C102.71%2C-2.52&layer=mapnik&marker=-2.5516%2C102.6714",
                              directUrl: "https://maps.google.com/?q=Singkut+Sarolangun+Jambi",
                              placeName: "MA Ihya' As-Sunnah Singkut",
                              coordinates: "-2.5516°, 102.6714°",
                              showFloatingCard: true,
                            },
                          })
                        }
                        className="px-3 py-1.5 rounded bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors"
                      >
                        🗺️ Preset OpenStreetMap Interaktif (Default Cepat)
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              enabled: true,
                              title: "Peta Lokasi Kampus MA Ihya' As-Sunnah",
                              subtitle: siteSettings.contact.address || "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
                              embedUrl: siteSettings.maps?.embedUrl || "https://www.openstreetmap.org/export/embed.html?bbox=102.63%2C-2.58%2C102.71%2C-2.52&layer=mapnik&marker=-2.5516%2C102.6714",
                              directUrl: "https://www.google.com/maps/search/?api=1&query=MA+Ihya+As-Sunnah+Singkut+Sarolangun+Jambi",
                              placeName: "MA Ihya' As-Sunnah Singkut",
                              coordinates: "-2.5516°, 102.6714°",
                              showFloatingCard: true,
                            },
                          })
                        }
                        className="px-3 py-1.5 rounded bg-blue-50 border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors"
                      >
                        📍 Preset Navigasi Langsung Google Maps
                      </button>
                    </div>
                  </div>

                  {/* Form Konfigurasi Peta */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Judul Bagian Peta
                      </label>
                      <input
                        type="text"
                        value={siteSettings.maps?.title || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              ...(siteSettings.maps || {
                                enabled: true,
                                title: "",
                                embedUrl: "",
                                directUrl: "",
                                placeName: "",
                              }),
                              title: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: Peta Lokasi Kampus & Navigasi Rute"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Nama Titik / Kampus
                      </label>
                      <input
                        type="text"
                        value={siteSettings.maps?.placeName || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              ...(siteSettings.maps || {
                                enabled: true,
                                title: "",
                                embedUrl: "",
                                directUrl: "",
                                placeName: "",
                              }),
                              placeName: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: MA Ihya' As-Sunnah Singkut"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Subjudul / Keterangan Alamat pada Peta
                      </label>
                      <input
                        type="text"
                        value={siteSettings.maps?.subtitle || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              ...(siteSettings.maps || {
                                enabled: true,
                                title: "",
                                embedUrl: "",
                                directUrl: "",
                                placeName: "",
                              }),
                              subtitle: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut..."
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Tautan Iframe Embed Peta (Google Maps / OpenStreetMap)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.maps?.embedUrl || ""}
                        onChange={(e) => {
                          let val = e.target.value.trim();
                          // Otomatis ekstrak URL jika admin menempelkan tag <iframe src="...">
                          const iframeMatch = val.match(/src=["']([^"']+)["']/i);
                          if (iframeMatch) {
                            val = iframeMatch[1];
                          }
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              ...(siteSettings.maps || {
                                enabled: true,
                                title: "",
                                embedUrl: "",
                                directUrl: "",
                                placeName: "",
                              }),
                              embedUrl: val,
                            },
                          });
                        }}
                        placeholder="Tempel URL embed atau seluruh kode <iframe src='...'></iframe> di sini"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-mono text-[11px]"
                      />
                      <p className="text-[10px] text-[#55606D] mt-1">
                        💡 Tips: Anda dapat langsung menempelkan kode semat dari Google Maps (Bagikan $\rightarrow$ Sematkan peta) atau URL OpenStreetMap. Sistem otomatis mendeteksi URL iframe yang tepat.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Tautan Navigasi Langsung Google Maps
                      </label>
                      <input
                        type="text"
                        value={siteSettings.maps?.directUrl || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              ...(siteSettings.maps || {
                                enabled: true,
                                title: "",
                                embedUrl: "",
                                directUrl: "",
                                placeName: "",
                              }),
                              directUrl: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: https://maps.google.com/?q=Singkut+Sarolangun+Jambi"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] text-[11px]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E242B] mb-1">
                        Koordinat GPS (Opsional)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.maps?.coordinates || ""}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            maps: {
                              ...(siteSettings.maps || {
                                enabled: true,
                                title: "",
                                embedUrl: "",
                                directUrl: "",
                                placeName: "",
                              }),
                              coordinates: e.target.value,
                            },
                          })
                        }
                        placeholder="Contoh: -2.5516°, 102.6714°"
                        className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] text-[11px] font-mono"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-1">
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={siteSettings.maps?.showFloatingCard ?? true}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              maps: {
                                ...(siteSettings.maps || {
                                  enabled: true,
                                  title: "",
                                  embedUrl: "",
                                  directUrl: "",
                                  placeName: "",
                                }),
                                showFloatingCard: e.target.checked,
                              },
                            })
                          }
                          className="w-4 h-4 rounded border-[#E5E2DC] text-[#153E75] focus:ring-[#D4AF37]"
                        />
                        <span className="text-xs font-medium text-[#1E242B]">
                          Tampilkan kartu info melayang (glassmorphic card) di sudut bawah peta
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Pratinjau Interaktif Langsung di Panel Admin */}
                  <div className="pt-2 space-y-2">
                    <span className="text-[11px] font-bold text-[#153E75] uppercase tracking-wider block">
                      Pratinjau Langsung Tampilan Peta:
                    </span>
                    <div className="border border-[#E5E2DC] rounded-2xl overflow-hidden shadow-xs">
                      <CampusMap
                        config={siteSettings.maps}
                        contactAddress={siteSettings.contact.address}
                        isPreview={true}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E2DC] flex justify-end">
                  <button
                    type="submit"
                    disabled={settingsSaving}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-[#153E75] text-white text-xs font-semibold hover:bg-[#0D274C]"
                  >
                    {settingsSaving ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
                    ) : (
                      <Save className="w-4 h-4 text-[#D4AF37]" />
                    )}
                    <span>Simpan Seluruh Pengaturan</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 5. AUDIT LOGS (SUPER ADMIN ONLY) */}
          {activeTab === "logs" && isSuper && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-[#E5E2DC] p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold font-sans text-[#153E75]">
                  Riwayat Audit Aktivitas Admin
                </h3>
                <div className="divide-y divide-[#E5E2DC]">
                  <div className="py-3 text-xs space-y-1">
                    <div className="flex justify-between text-[#55606D]">
                      <span className="font-bold text-[#153E75]">Ustadz Ahmad Fauzi (Super Admin)</span>
                      <span>14 Nov 2026, 10:15 WIB</span>
                    </div>
                    <p className="font-medium text-[#1E242B]">Aksi: Pembaruan Pengaturan Situs</p>
                    <p className="text-[11px] text-[#55606D]">Target: Hero Headline &amp; Identitas Madrasah</p>
                  </div>

                  <div className="py-3 text-xs space-y-1">
                    <div className="flex justify-between text-[#55606D]">
                      <span className="font-bold text-[#153E75]">Siti Aminah, S.Pd. (Admin)</span>
                      <span>13 Nov 2026, 15:30 WIB</span>
                    </div>
                    <p className="font-medium text-[#1E242B]">Aksi: Verifikasi Berkas PPDB-2026-0147</p>
                    <p className="text-[11px] text-[#55606D]">Target: Aisyah Humaira Putri (Status Verified)</p>
                  </div>

                  <div className="py-3 text-xs space-y-1">
                    <div className="flex justify-between text-[#55606D]">
                      <span className="font-bold text-[#153E75]">Siti Aminah, S.Pd. (Admin)</span>
                      <span>12 Nov 2026, 09:20 WIB</span>
                    </div>
                    <p className="font-medium text-[#1E242B]">Aksi: Publikasi Warta Baru</p>
                    <p className="text-[11px] text-[#55606D]">Target: Prestasi Beasiswa Madinah</p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 6. KELOLA FASILITAS */}
          {activeTab === "facilities" && (
            <FacilityManager
              currentUser={currentUser}
              facilities={facilitiesList}
              facilityMetrics={siteSettings?.facilityMetrics}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* KELOLA MITRA KERJASAMA */}
          {activeTab === "partners" && (
            <PartnerManager
              currentUser={currentUser}
              partners={partnersList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 7. KELOLA GURU & GTK */}
          {activeTab === "staff" && (
            <StaffManager
              currentUser={currentUser}
              staffList={staffList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 8. KELOLA DATA SANTRI & STATISTIK */}
          {activeTab === "students" && studentStats && (
            <StudentStatsManager
              currentUser={currentUser}
              stats={studentStats}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 9. KELOLA PRESTASI & ALUMNI */}
          {activeTab === "alumni" && (
            <AlumniManager
              currentUser={currentUser}
              alumniList={alumniList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 10. KELOLA JADWAL 24 JAM */}
          {activeTab === "schedules" && (
            <ScheduleManager
              currentUser={currentUser}
              schedules={schedulesList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 11. KELOLA KALENDER AKADEMIK & AGENDA */}
          {activeTab === "calendar" && siteSettings && (
            <CalendarManager
              currentUser={currentUser}
              agendas={agendasList}
              settings={siteSettings}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 12. KELOLA EKSTRAKURIKULER */}
          {activeTab === "extracurriculars" && (
            <ExtracurricularManager
              currentUser={currentUser}
              items={extracurricularsList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

          {/* 12. KELOLA GALERI FOTO */}
          {activeTab === "gallery" && (
            <GalleryManager
              currentUser={currentUser}
              items={galleryList}
              onReload={fetchAllData}
              onNotify={(msg) => {
                setActionSuccess(msg);
                setTimeout(() => setActionSuccess(null), 4000);
              }}
            />
          )}

        </div>
      </main>

      {/* SLIDE-OVER VERIFIKASI BERKAS PPDB (PRD 4.3.B) */}
      {selectedApp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end"
        >
          <div className="bg-white w-full max-w-lg h-full p-6 overflow-y-auto space-y-6 shadow-2xl border-l border-[#E5E2DC] animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC]">
              <div>
                <span className="text-xs font-mono font-bold text-[#D4AF37]">
                  {selectedApp.registrationNumber}
                </span>
                <h3 className="text-lg font-bold font-sans text-[#153E75]">
                  Verifikasi Berkas Santri
                </h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 text-[#55606D] hover:text-[#1E242B] rounded-full hover:bg-[#F3F1EC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Detail Data Santri */}
            <div className="space-y-3 text-xs">
              <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC]">
                <span className="text-[#55606D] block">Nama Lengkap:</span>
                <span className="font-bold text-sm text-[#1E242B]">{selectedApp.fullName}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC]">
                  <span className="text-[#55606D] block">NISN:</span>
                  <span className="font-mono font-bold text-[#1E242B]">{selectedApp.nisn}</span>
                </div>
                <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC]">
                  <span className="text-[#55606D] block">Jenis Kelamin:</span>
                  <span className="font-semibold text-[#1E242B]">{selectedApp.gender}</span>
                </div>
              </div>

              <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC]">
                <span className="text-[#55606D] block">Asal Sekolah:</span>
                <span className="font-semibold text-[#1E242B]">{selectedApp.originSchool}</span>
              </div>

              <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC]">
                <span className="text-[#55606D] block">Pilihan Program:</span>
                <span className="font-bold text-[#153E75]">{selectedApp.programChoice}</span>
              </div>

              <div className="bg-[#FAF9F6] p-3 rounded border border-[#E5E2DC] space-y-1">
                <span className="text-[#55606D] block">Orang Tua &amp; Kontak WhatsApp:</span>
                <span className="font-semibold text-[#1E242B] block">
                  {selectedApp.parentName} ({selectedApp.parentPhone})
                </span>
                <a
                  href={`https://wa.me/${selectedApp.parentPhone.replace(/[^0-9]/g, "")}?text=Assalamu%27alaikum%2C%20kami%20dari%20Panitia%20PPDB%20MA%20Ihya%27%20As-Sunnah%20Singkut%20mengenai%20pendaftaran%20${selectedApp.registrationNumber}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#153E75] hover:text-[#D4AF37] font-bold pt-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Kirim Pesan WhatsApp ke Orang Tua</span>
                </a>
              </div>
            </div>

            {/* Berkas Lampiran & Data Tambahan Formulir (Google Form Dynamic Answers) */}
            <div className="space-y-3 text-xs">
              <span className="font-bold text-[#153E75] block uppercase tracking-wider text-[11px]">
                Berkas Lampiran &amp; Jawaban Kuesioner Formulir:
              </span>

              {selectedApp.customData && Object.keys(selectedApp.customData).length > 0 ? (
                <div className="space-y-2">
                  {Object.entries(selectedApp.customData).map(([key, value]) => {
                    // Find corresponding field configuration
                    const fieldDef = siteSettings?.ppdb?.formFields?.find((f) => f.id === key);
                    const fieldLabel = fieldDef?.label || key.replace("field_", "").replace(/_/g, " ");

                    // Check if value is an uploaded file
                    const isFileObj = value && typeof value === "object" && (value.url || value.isPdf !== undefined);

                    if (isFileObj) {
                      const fileUrl = value.url || "#";
                      const isPdf = !!value.isPdf;
                      const fileName = value.fileName || "Dokumen Lampiran";

                      return (
                        <div
                          key={key}
                          className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] space-y-2 hover:border-[#D4AF37] transition-all"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-bold text-[#1E242B] block">
                                {fieldLabel}
                              </span>
                              <span className="text-[10px] text-[#55606D] block">
                                {fileName} ({isPdf ? "Dokumen PDF" : "Foto / Gambar"})
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                              Terunggah
                            </span>
                          </div>

                          {!isPdf && fileUrl && fileUrl !== "#" && (
                            <div className="relative aspect-video w-full max-w-[200px] rounded-lg overflow-hidden border border-[#E5E2DC] bg-[#0D274C]">
                              <Image
                                src={fileUrl}
                                alt={fieldLabel}
                                fill
                                sizes="200px"
                                className="object-cover"
                              />
                            </div>
                          )}

                          <div className="pt-1">
                            <a
                              href={fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#153E75] text-white text-[11px] font-bold hover:bg-[#0D274C] transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>Buka / Unduh Berkas {isPdf ? "PDF" : "Gambar"}</span>
                            </a>
                          </div>
                        </div>
                      );
                    }

                    // Value is text, array, or choice
                    const displayVal = Array.isArray(value) ? value.join(", ") : String(value || "-");

                    return (
                      <div
                        key={key}
                        className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between gap-3"
                      >
                        <span className="text-[#55606D] font-medium text-[11px]">{fieldLabel}:</span>
                        <span className="font-bold text-[#153E75] text-right">{displayVal}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="p-2.5 rounded bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
                    <span>Kartu Keluarga (KK)</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Lengkap Fisik</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
                    <span>Akta Kelahiran</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Lengkap Fisik</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
                    <span>Rapor / Ijazah MTs/SMP</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Lengkap Fisik</span>
                  </div>
                </div>
              )}
            </div>

            {/* Form Keputusan Verifikasi */}
            <div className="pt-4 border-t border-[#E5E2DC] space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#153E75]">
                Keputusan Status Verifikasi:
              </h4>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Ubah Status Pendaftaran:
                </label>
                <select
                  value={verifStatus}
                  onChange={(e) => setVerifStatus(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-semibold"
                >
                  <option value="pending">Menunggu Verifikasi (Pending)</option>
                  <option value="verified">Terverifikasi Lengkap (Verified)</option>
                  <option value="accepted">Lulus &amp; Diterima (Accepted)</option>
                  <option value="revision_needed">Perlu Revisi Dokumen (Revision Needed)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E242B] mb-1">
                  Catatan untuk Wali Santri / Tim Administrasi:
                </label>
                <textarea
                  rows={3}
                  value={verifNotes}
                  onChange={(e) => setVerifNotes(e.target.value)}
                  placeholder="Contoh: Berkas telah lengkap dan sah..."
                  className="w-full px-3 py-2 text-xs rounded bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  disabled={verifSaving}
                  onClick={handleSaveVerification}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#153E75] text-white text-xs font-semibold hover:bg-[#0D274C]"
                >
                  {verifSaving && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />}
                  <span>Simpan Status Verifikasi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="px-4 py-2.5 rounded bg-white border border-[#E5E2DC] text-xs font-semibold hover:bg-[#FAF9F6]"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pratinjau Pop-up Modal untuk Admin */}
      {previewPopupOpen && siteSettings?.popupBanner && (
        <PopupBanner
          config={{ ...siteSettings.popupBanner, enabled: true }}
          isPreview={true}
          onClose={() => setPreviewPopupOpen(false)}
        />
      )}

    </div>
  );
}
