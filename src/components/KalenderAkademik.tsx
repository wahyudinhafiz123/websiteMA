"use client";

import React, { useState, useMemo } from "react";
import {
  Calendar,
  CalendarDays,
  Clock,
  MapPin,
  Search,
  Filter,
  Download,
  BookOpen,
  Award,
  Sparkles,
  FileText,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  CalendarCheck,
  Table as TableIcon,
  LayoutGrid,
  RefreshCw,
  GraduationCap,
} from "lucide-react";
import { Agenda, SiteSettings } from "@/lib/db";

interface KalenderAkademikProps {
  agendas: Agenda[];
  settings?: SiteSettings;
}

const INDO_MONTHS: Record<string, number> = {
  januari: 0, jan: 0,
  februari: 1, feb: 1,
  maret: 2, mar: 2,
  april: 3, apr: 3,
  mei: 4,
  juni: 5, jun: 5,
  juli: 6, jul: 6,
  agustus: 7, agu: 7, ags: 7,
  september: 8, sep: 8,
  oktober: 9, okt: 9,
  november: 10, nov: 10,
  desember: 11, des: 11,
};

const INDO_MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const DAY_NAMES = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Ahad"];

function parseIndonesianDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length >= 3) {
    const day = parseInt(parts[0], 10);
    const month = INDO_MONTHS[parts[1].toLowerCase()];
    const year = parseInt(parts[2], 10);
    if (!isNaN(day) && month !== undefined && !isNaN(year)) {
      return new Date(year, month, day);
    }
  }
  return null;
}

function isAgendaActiveOn(agenda: Agenda, year: number, month: number, day: number): boolean {
  const start = parseIndonesianDate(agenda.startDate);
  if (!start) return false;

  const targetTime = new Date(year, month, day).getTime();
  const startTime = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();

  if (!agenda.endDate) {
    return targetTime === startTime;
  }

  const end = parseIndonesianDate(agenda.endDate);
  if (!end) {
    return targetTime === startTime;
  }

  const endTime = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
  return targetTime >= startTime && targetTime <= endTime;
}

function checkIsKBM(year: number, month: number, day: number, dayAgendas: Agenda[]): boolean {
  const dObj = new Date(year, month, day);
  const dayOfWeek = dObj.getDay(); // 0 is Ahad (Sunday)
  if (dayOfWeek === 0) return false;

  // Jika ada agenda libur resmi santri atau hari besar islam, bukan hari KBM
  const isHoliday = dayAgendas.some(
    (a) => a.category === "Libur" || a.category === "Hari Besar Islam"
  );
  if (isHoliday) return false;

  const tTime = dObj.getTime();

  // Semester Ganjil TA 2026/2027: 20 Juli 2026 s.d. 19 Desember 2026
  const ganjilStart = new Date(2026, 6, 20).getTime();
  const ganjilEnd = new Date(2026, 11, 19).getTime();
  if (tTime >= ganjilStart && tTime <= ganjilEnd) return true;

  // Semester Genap TA 2026/2027: 4 Januari 2027 s.d. 19 Juni 2027
  const genapStart = new Date(2027, 0, 4).getTime();
  const genapEnd = new Date(2027, 5, 19).getTime();
  if (tTime >= genapStart && tTime <= genapEnd) return true;

  return false;
}

export default function KalenderAkademik({ agendas, settings }: KalenderAkademikProps) {
  const [selectedSemester, setSelectedSemester] = useState<string>("Semua");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"calendar" | "cards" | "table">("calendar");

  // State Grid Kalender Bulanan (Default: Juli 2026 - Awal TA)
  const [calendarYear, setCalendarYear] = useState<number>(2026);
  const [calendarMonth, setCalendarMonth] = useState<number>(6); // 6 = Juli
  const [selectedDayDate, setSelectedDayDate] = useState<number | null>(20); // Default ke Hari Pertama Efektif KBM (20 Juli)

  const calendarConfig = settings?.academicCalendar || {
    academicYear: "2026/2027",
    activeSemester: "Ganjil",
    description:
      "Kalender Akademik resmi MA Ihya' As-Sunnah Singkut Tahun Ajaran 2026/2027. Memadukan kurikulum Kementerian Agama dengan kurikulum kepesantrenan terpadu.",
    pdfDownloadUrl: "/docs/kalender-akademik-ma-ihya-2026-2027.pdf",
    pdfFileName: "Kalender_Akademik_MA_Ihya_As-Sunnah_2026_2027.pdf",
    notice:
      "Jadwal kegiatan dapat mengalami penyesuaian mengikuti arahan resmi Kanwil Kementerian Agama Provinsi Jambi dan ketetapan musyawarah dewan asatidz madrasah.",
  };

  const categories = [
    { id: "Semua", label: "Semua Kategori", icon: CalendarDays },
    { id: "Akademik", label: "Akademik & KBM", icon: BookOpen },
    { id: "Ujian", label: "Ujian & Evaluasi", icon: Award },
    { id: "Kepesantrenan", label: "Kepesantrenan", icon: Sparkles },
    { id: "PPDB", label: "PPDB Santri", icon: FileText },
    { id: "Libur", label: "Libur Santri", icon: Clock },
  ];

  const categoryBadgeColors: Record<
    string,
    { bg: string; text: string; border: string; dot: string; darkBg: string }
  > = {
    Akademik: {
      bg: "bg-emerald-50",
      text: "text-emerald-800",
      border: "border-emerald-300",
      dot: "bg-emerald-600",
      darkBg: "dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60",
    },
    Ujian: {
      bg: "bg-amber-50",
      text: "text-amber-800",
      border: "border-amber-300",
      dot: "bg-amber-600",
      darkBg: "dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60",
    },
    Kepesantrenan: {
      bg: "bg-teal-50",
      text: "text-teal-800",
      border: "border-teal-300",
      dot: "bg-teal-600",
      darkBg: "dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800/60",
    },
    PPDB: {
      bg: "bg-blue-50",
      text: "text-blue-800",
      border: "border-blue-300",
      dot: "bg-blue-600",
      darkBg: "dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60",
    },
    Libur: {
      bg: "bg-purple-50",
      text: "text-purple-800",
      border: "border-purple-300",
      dot: "bg-purple-600",
      darkBg: "dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800/60",
    },
    "Hari Besar Islam": {
      bg: "bg-rose-50",
      text: "text-rose-800",
      border: "border-rose-300",
      dot: "bg-rose-600",
      darkBg: "dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60",
    },
  };

  // Filter agendas based on semester, category, and search query
  const filteredAgendas = useMemo(() => {
    return agendas.filter((item) => {
      // Semester filter
      if (selectedSemester !== "Semua") {
        if (item.semester && item.semester !== selectedSemester) {
          return false;
        }
      }

      // Category filter
      if (selectedCategory !== "Semua") {
        if (item.category !== selectedCategory) {
          return false;
        }
      }

      // Search Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = (item.description || "").toLowerCase().includes(q);
        const matchLoc = (item.location || "").toLowerCase().includes(q);
        const matchDate = (item.startDate + " " + (item.endDate || "")).toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchLoc && !matchDate) {
          return false;
        }
      }

      return true;
    });
  }, [agendas, selectedSemester, selectedCategory, searchQuery]);

  // Group agendas by month for cards view
  const groupedByMonth = useMemo(() => {
    const groups: Record<string, Agenda[]> = {};

    filteredAgendas.forEach((item) => {
      const parts = item.startDate.split(" ");
      let monthYear = "Agenda Umum";
      if (parts.length >= 3) {
        monthYear = `${parts[1]} ${parts[2]}`;
      } else if (parts.length === 2) {
        monthYear = `${parts[0]} ${parts[1]}`;
      }

      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }
      groups[monthYear].push(item);
    });

    return groups;
  }, [filteredAgendas]);

  // Calendar Grid Days Calculation with KBM & Sunday flags
  const calendarGrid = useMemo(() => {
    const firstDayRaw = new Date(calendarYear, calendarMonth, 1).getDay();
    // Monday is 0, Sunday is 6
    const startingDay = (firstDayRaw + 6) % 7;
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const prevMonthDays = new Date(calendarYear, calendarMonth, 0).getDate();

    interface CalendarDayCell {
      dayNumber: number;
      month: number;
      year: number;
      isCurrentMonth: boolean;
      dateKey: string;
      isKBM: boolean;
      isSunday: boolean;
      isFriday: boolean;
      agendas: Agenda[];
    }

    const cells: CalendarDayCell[] = [];

    // Previous month trailing days
    for (let i = startingDay - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const prevMonth = calendarMonth === 0 ? 11 : calendarMonth - 1;
      const prevYear = calendarMonth === 0 ? calendarYear - 1 : calendarYear;
      const cellAgendas = filteredAgendas.filter((a) =>
        isAgendaActiveOn(a, prevYear, prevMonth, d)
      );
      const isKBM = checkIsKBM(prevYear, prevMonth, d, cellAgendas);
      const dayOfWeek = new Date(prevYear, prevMonth, d).getDay();
      cells.push({
        dayNumber: d,
        month: prevMonth,
        year: prevYear,
        isCurrentMonth: false,
        dateKey: `${prevYear}-${prevMonth + 1}-${d}`,
        isKBM,
        isSunday: dayOfWeek === 0,
        isFriday: dayOfWeek === 5,
        agendas: cellAgendas,
      });
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const cellAgendas = filteredAgendas.filter((a) =>
        isAgendaActiveOn(a, calendarYear, calendarMonth, d)
      );
      const isKBM = checkIsKBM(calendarYear, calendarMonth, d, cellAgendas);
      const dayOfWeek = new Date(calendarYear, calendarMonth, d).getDay();
      cells.push({
        dayNumber: d,
        month: calendarMonth,
        year: calendarYear,
        isCurrentMonth: true,
        dateKey: `${calendarYear}-${calendarMonth + 1}-${d}`,
        isKBM,
        isSunday: dayOfWeek === 0,
        isFriday: dayOfWeek === 5,
        agendas: cellAgendas,
      });
    }

    // Next month padding days to complete full week
    const remaining = (7 - (cells.length % 7)) % 7;
    for (let d = 1; d <= remaining; d++) {
      const nextMonth = calendarMonth === 11 ? 0 : calendarMonth + 1;
      const nextYear = calendarMonth === 11 ? calendarYear + 1 : calendarYear;
      const cellAgendas = filteredAgendas.filter((a) =>
        isAgendaActiveOn(a, nextYear, nextMonth, d)
      );
      const isKBM = checkIsKBM(nextYear, nextMonth, d, cellAgendas);
      const dayOfWeek = new Date(nextYear, nextMonth, d).getDay();
      cells.push({
        dayNumber: d,
        month: nextMonth,
        year: nextYear,
        isCurrentMonth: false,
        dateKey: `${nextYear}-${nextMonth + 1}-${d}`,
        isKBM,
        isSunday: dayOfWeek === 0,
        isFriday: dayOfWeek === 5,
        agendas: cellAgendas,
      });
    }

    return cells;
  }, [calendarYear, calendarMonth, filteredAgendas]);

  // Selected Day Detail Calculation
  const selectedDayInfo = useMemo(() => {
    if (selectedDayDate === null) return null;
    const targetAgendas = filteredAgendas.filter((a) =>
      isAgendaActiveOn(a, calendarYear, calendarMonth, selectedDayDate)
    );
    const isKBM = checkIsKBM(calendarYear, calendarMonth, selectedDayDate, targetAgendas);
    const dayOfWeek = new Date(calendarYear, calendarMonth, selectedDayDate).getDay();

    return {
      day: selectedDayDate,
      month: calendarMonth,
      year: calendarYear,
      agendas: targetAgendas,
      isKBM,
      isSunday: dayOfWeek === 0,
      isFriday: dayOfWeek === 5,
    };
  }, [calendarYear, calendarMonth, selectedDayDate, filteredAgendas]);

  // Month navigation handlers
  const handlePrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((prev) => prev - 1);
    } else {
      setCalendarMonth((prev) => prev - 1);
    }
    setSelectedDayDate(null);
  };

  const handleNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((prev) => prev + 1);
    } else {
      setCalendarMonth((prev) => prev + 1);
    }
    setSelectedDayDate(null);
  };

  // Academic Months List
  const academicMonths = [
    { year: 2026, month: 6, label: "Juli 2026 (Awal Semester Ganjil)" },
    { year: 2026, month: 7, label: "Agustus 2026" },
    { year: 2026, month: 8, label: "September 2026" },
    { year: 2026, month: 9, label: "Oktober 2026" },
    { year: 2026, month: 10, label: "November 2026" },
    { year: 2026, month: 11, label: "Desember 2026" },
    { year: 2027, month: 0, label: "Januari 2027 (Awal Semester Genap)" },
    { year: 2027, month: 1, label: "Februari 2027" },
    { year: 2027, month: 2, label: "Maret 2027" },
    { year: 2027, month: 3, label: "April 2027" },
    { year: 2027, month: 4, label: "Mei 2027" },
    { year: 2027, month: 5, label: "Juni 2027" },
    { year: 2027, month: 6, label: "Juli 2027" },
  ];

  // Statistics
  const stats = useMemo(() => {
    const total = agendas.length;
    const exams = agendas.filter((a) => a.category === "Ujian").length;
    const holidays = agendas.filter((a) => a.category === "Libur").length;
    const pesantren = agendas.filter((a) => a.category === "Kepesantrenan").length;
    return { total, exams, holidays, pesantren };
  }, [agendas]);

  const resetFilters = () => {
    setSelectedSemester("Semua");
    setSelectedCategory("Semua");
    setSearchQuery("");
    setCalendarYear(2026);
    setCalendarMonth(6);
    setSelectedDayDate(20);
  };

  return (
    <div className="py-8 sm:py-12 bg-[#FAF9F6] text-[#1E242B] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* HERO HEADER SECTION */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0F3D2E] via-[#0A291E] to-[#0c110f] text-white p-6 sm:p-10 border border-[#C5A059]/40 shadow-xl relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(#C5A059 1px, transparent 1px), radial-gradient(#C5A059 1px, #0F3D2E 1px)",
              backgroundSize: "24px 24px",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/50 text-[#C5A059] text-xs font-bold uppercase tracking-wider">
                <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kalender Pendidikan &amp; Kepesantrenan</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-editorial text-white tracking-tight leading-tight">
                Kalender Akademik TA {calendarConfig.academicYear}
              </h1>

              <p className="text-sm sm:text-base text-[#E5E2DC] leading-relaxed">
                {calendarConfig.description}
              </p>

              {/* Badges info */}
              <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
                <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#FAF9F6] border border-white/15 font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span>Semester Aktif: <strong>{calendarConfig.activeSemester}</strong></span>
                </span>

                <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[#FAF9F6] border border-white/15 font-semibold flex items-center gap-1.5">
                  <CalendarCheck className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span>Total {stats.total} Agenda Terjadwal</span>
                </span>
              </div>
            </div>

            {/* Download CTA Card */}
            <div className="shrink-0 bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20 text-center space-y-3 lg:max-w-xs w-full shadow-lg">
              <div className="w-11 h-11 rounded-full bg-[#C5A059] text-[#0A291E] mx-auto flex items-center justify-center shadow-md">
                <Download className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white font-editorial">
                  Unduh Dokumen Kalender
                </h3>
                <p className="text-[11px] text-[#E5E2DC] mt-0.5">
                  Berkas resmi format PDF Tahun Ajaran {calendarConfig.academicYear}
                </p>
              </div>

              {calendarConfig.pdfDownloadUrl ? (
                <a
                  href={calendarConfig.pdfDownloadUrl}
                  download={calendarConfig.pdfFileName || "Kalender_Akademik_MA_Ihya.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold transition-all shadow-md min-h-[44px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Kalender (PDF)</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#B38E46] text-[#0A291E] text-xs font-bold transition-all shadow-md min-h-[44px]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Cetak Kalender Akademik</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] block leading-none">
                {stats.total}
              </span>
              <span className="text-xs text-[#55606D] font-medium mt-1 block">
                Total Agenda Resmi
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-700" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] block leading-none">
                {stats.exams}
              </span>
              <span className="text-xs text-[#55606D] font-medium mt-1 block">
                Agenda Ujian &amp; Asesmen
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-teal-700" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] block leading-none">
                {stats.pesantren}
              </span>
              <span className="text-xs text-[#55606D] font-medium mt-1 block">
                Kegiatan Pesantren
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-800 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-purple-700" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold font-editorial text-[#0F3D2E] block leading-none">
                {stats.holidays}
              </span>
              <span className="text-xs text-[#55606D] font-medium mt-1 block">
                Masa Libur Santri
              </span>
            </div>
          </div>
        </div>

        {/* KONTROL FILTER & PENCARIAN (FONT PUTIH PADA TOMBOL AKTIF) */}
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#E5E2DC] shadow-xs space-y-4">
          {/* Baris Atas: Semester Tabs & Switch Tampilan */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E2DC] pb-4">
            {/* Semester Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] overflow-x-auto max-w-full scrollbar-none">
              {["Semua", "Ganjil", "Genap"].map((sem) => {
                const isActive = selectedSemester === sem;
                return (
                  <button
                    type="button"
                    key={sem}
                    onClick={() => setSelectedSemester(sem)}
                    style={{
                      backgroundColor: isActive ? "#0F3D2E" : "transparent",
                      color: isActive ? "#FFFFFF" : "#1E242B",
                    }}
                    className={`px-3.5 py-2 rounded-md text-xs font-bold transition-all min-h-[44px] flex items-center justify-center shrink-0 ${
                      isActive
                        ? "shadow-sm border border-[#0A291E]"
                        : "hover:bg-[#F3F1EC] hover:text-[#0F3D2E]"
                    }`}
                  >
                    <span>
                      {sem === "Semua" ? "Semua Semester" : `Semester ${sem}`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3 Model Tampilan: Kalender Grid, Kronologis, Tabel */}
            <div className="flex items-center gap-2 max-w-full overflow-x-auto">
              <span className="text-xs text-[#1E242B] font-bold hidden sm:inline shrink-0">
                Tampilan:
              </span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] overflow-x-auto max-w-full scrollbar-none">
                {/* 1. Model Kalender Bulanan */}
                <button
                  type="button"
                  onClick={() => setViewMode("calendar")}
                  style={{
                    backgroundColor: viewMode === "calendar" ? "#0F3D2E" : "transparent",
                    color: viewMode === "calendar" ? "#FFFFFF" : "#1E242B",
                  }}
                  className={`px-3 py-2 rounded-md text-xs font-bold flex items-center gap-1.5 min-h-[44px] transition-all ${
                    viewMode === "calendar"
                      ? "shadow-sm border border-[#0A291E]"
                      : "hover:bg-[#F3F1EC] hover:text-[#0F3D2E]"
                  }`}
                  title="Tampilan Kalender Ringkas (Grid 7 Hari)"
                >
                  <Calendar
                    className={`w-4 h-4 shrink-0 ${viewMode === "calendar" ? "text-white" : "text-[#1E242B]"}`}
                    aria-hidden="true"
                  />
                  <span>
                    Model Kalender
                  </span>
                </button>

                {/* 2. Kronologis */}
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  style={{
                    backgroundColor: viewMode === "cards" ? "#0F3D2E" : "transparent",
                    color: viewMode === "cards" ? "#FFFFFF" : "#1E242B",
                  }}
                  className={`px-3 py-2 rounded-md text-xs font-bold flex items-center gap-1.5 min-h-[44px] transition-all ${
                    viewMode === "cards"
                      ? "shadow-sm border border-[#0A291E]"
                      : "hover:bg-[#F3F1EC] hover:text-[#0F3D2E]"
                  }`}
                  title="Tampilan Kartu Kronologis per Bulan"
                >
                  <LayoutGrid
                    className={`w-4 h-4 shrink-0 ${viewMode === "cards" ? "text-white" : "text-[#1E242B]"}`}
                    aria-hidden="true"
                  />
                  <span>
                    Kronologis
                  </span>
                </button>

                {/* 3. Tabel */}
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  style={{
                    backgroundColor: viewMode === "table" ? "#0F3D2E" : "transparent",
                    color: viewMode === "table" ? "#FFFFFF" : "#1E242B",
                  }}
                  className={`px-3 py-2 rounded-md text-xs font-bold flex items-center gap-1.5 min-h-[44px] transition-all ${
                    viewMode === "table"
                      ? "shadow-sm border border-[#0A291E]"
                      : "hover:bg-[#F3F1EC] hover:text-[#0F3D2E]"
                  }`}
                  title="Tampilan Tabel Data Lengkap"
                >
                  <TableIcon
                    className={`w-4 h-4 shrink-0 ${viewMode === "table" ? "text-white" : "text-[#1E242B]"}`}
                    aria-hidden="true"
                  />
                  <span>
                    Tabel
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Baris Bawah: Filter Kategori & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Kategori Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const IconComp = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      backgroundColor: isSelected ? "#0F3D2E" : "#FFFFFF",
                      color: isSelected ? "#FFFFFF" : "#1E242B",
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-all min-h-[44px] border ${
                      isSelected
                        ? "border-[#0A291E] shadow-sm ring-1 ring-[#C5A059]"
                        : "border-[#CBD5E1] hover:border-[#0F3D2E] hover:bg-[#F3F1EC]"
                    }`}
                  >
                    <IconComp
                      className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-white" : "text-[#0F3D2E]"}`}
                      aria-hidden="true"
                    />
                    <span>
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Input Pencarian */}
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kegiatan, tanggal, lokasi..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#C5A059] min-h-[44px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#55606D] hover:text-[#0F3D2E]"
                >
                  Batal
                </button>
              )}
            </div>
          </div>
        </div>

        {/* STATE EMPTY / HASIL PENCARIAN KOSONG */}
        {filteredAgendas.length === 0 && (
          <div className="p-8 sm:p-12 text-center bg-white rounded-xl border border-[#E5E2DC] shadow-xs space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-700 mx-auto flex items-center justify-center">
              <AlertCircle className="w-7 h-7" aria-hidden="true" />
            </div>
            <div className="max-w-md mx-auto space-y-1">
              <h3 className="text-base font-bold text-[#0F3D2E] font-editorial">
                Tidak Ada Agenda yang Sesuai
              </h3>
              <p className="text-xs text-[#55606D]">
                Tidak ditemukan agenda dengan kata kunci pencarian atau kombinasi filter saat ini.
              </p>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F3D2E] !text-white text-xs font-bold hover:bg-[#0A291E] min-h-[44px]"
            >
              <RefreshCw className="w-3.5 h-3.5 !text-white" aria-hidden="true" />
              <span className="!text-white font-bold">Reset Seluruh Filter</span>
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAMPILAN 1: MODEL KALENDER (KOTAK LEBIH KECIL, RINGKAS & PENANDA HARI KBM) */}
        {/* ========================================================================= */}
        {filteredAgendas.length > 0 && viewMode === "calendar" && (
          <div className="space-y-4 animate-fade-in">
            {/* Header Toolbar Bulan Kalender */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 bg-white rounded-xl border border-[#E5E2DC] shadow-xs">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Bulan sebelumnya"
                  title="Bulan sebelumnya"
                  className="w-10 h-10 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-[#0F3D2E] hover:text-white flex items-center justify-center transition-all group shrink-0"
                >
                  <ChevronLeft className="w-5 h-5 text-[#55606D] group-hover:text-white" />
                </button>

                <div>
                  <h2 className="text-base sm:text-xl font-bold font-editorial text-[#0F3D2E] leading-tight">
                    {INDO_MONTH_NAMES[calendarMonth]} {calendarYear}
                  </h2>
                  <p className="text-[11px] text-[#55606D]">
                    Kalender Akademik MA Ihya&apos; As-Sunnah
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Bulan berikutnya"
                  title="Bulan berikutnya"
                  className="w-10 h-10 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-[#0F3D2E] hover:text-white flex items-center justify-center transition-all group shrink-0"
                >
                  <ChevronRight className="w-5 h-5 text-[#55606D] group-hover:text-white" />
                </button>
              </div>

              {/* Pilihan Cepat Bulan Tahun Ajaran */}
              <div className="flex items-center gap-2">
                <select
                  value={`${calendarYear}-${calendarMonth}`}
                  onChange={(e) => {
                    const [y, m] = e.target.value.split("-").map(Number);
                    setCalendarYear(y);
                    setCalendarMonth(m);
                    setSelectedDayDate(null);
                  }}
                  className="px-3 py-1.5 text-xs font-bold rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#0F3D2E] focus:outline-none focus:border-[#C5A059] min-h-[44px]"
                >
                  {academicMonths.map((item) => (
                    <option key={`${item.year}-${item.month}`} value={`${item.year}-${item.month}`}>
                      {item.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    setCalendarYear(2026);
                    setCalendarMonth(6);
                    setSelectedDayDate(20);
                  }}
                  className="px-3 py-1.5 text-xs font-bold rounded-lg bg-[#F3F1EC] hover:bg-[#0F3D2E] text-[#0F3D2E] hover:!text-white border border-[#E5E2DC] transition-all min-h-[44px] shrink-0"
                >
                  Awal Semester
                </button>
              </div>
            </div>

            {/* Grid Kalender 7 Kolom (Ukuran Lebih Kecil & Ringkas) */}
            <div className="bg-white rounded-xl border border-[#E5E2DC] shadow-xs overflow-hidden">
              {/* Nama-nama Hari (Senin s.d. Ahad) */}
              <div className="grid grid-cols-7 border-b border-[#E5E2DC] bg-[#FAF9F6] text-center">
                {DAY_NAMES.map((name, idx) => {
                  const isJumat = idx === 4;
                  const isAhad = idx === 6;
                  return (
                    <div
                      key={name}
                      className={`py-2 px-1 text-[11px] font-bold uppercase tracking-wider ${
                        isJumat
                          ? "text-emerald-700 bg-emerald-50/60"
                          : isAhad
                          ? "text-rose-700 bg-rose-50/60"
                          : "text-[#55606D]"
                      }`}
                    >
                      <span className="hidden sm:inline">{name}</span>
                      <span className="sm:hidden">{name.slice(0, 3)}</span>
                    </div>
                  );
                })}
              </div>

              {/* Kotak Sel-Sel Tanggal (Kompak: min-h-[50px] sm:min-h-[64px]) */}
              <div className="grid grid-cols-7 divide-x divide-y divide-[#E5E2DC]">
                {calendarGrid.map((cell, idx) => {
                  const isSelected = cell.isCurrentMonth && selectedDayDate === cell.dayNumber;
                  const hasEvents = cell.agendas.length > 0;
                  const isKBM = cell.isCurrentMonth && cell.isKBM;
                  const isSunday = cell.isSunday;

                  return (
                    <div
                      key={`${cell.dateKey}-${idx}`}
                      onClick={() => {
                        if (cell.isCurrentMonth) {
                          setSelectedDayDate(cell.dayNumber);
                        }
                      }}
                      className={`min-h-[50px] sm:min-h-[64px] max-h-[84px] p-1 sm:p-1.5 transition-all cursor-pointer flex flex-col justify-between ${
                        !cell.isCurrentMonth
                          ? "bg-[#FAF9F6]/50 opacity-30 text-[#55606D]"
                          : isSelected
                          ? "bg-[#F7F3E9] ring-2 ring-inset ring-[#0F3D2E] shadow-xs z-10"
                          : hasEvents
                          ? "bg-amber-50/20 hover:bg-[#FAF9F6]"
                          : isKBM
                          ? "bg-emerald-50/30 hover:bg-emerald-50/60"
                          : isSunday
                          ? "bg-rose-50/25 hover:bg-rose-50/50"
                          : "bg-white hover:bg-[#FAF9F6]"
                      }`}
                    >
                      {/* Baris Atas: Nomor Tanggal & Indikator KBM / Acara */}
                      <div className="flex items-center justify-between leading-none">
                        <span
                          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold ${
                            isSelected
                              ? "bg-[#0F3D2E] !text-white"
                              : isSunday && cell.isCurrentMonth
                              ? "text-rose-600 font-bold"
                              : isKBM
                              ? "text-[#0F3D2E] font-bold"
                              : "text-[#1E242B]"
                          }`}
                        >
                          {cell.dayNumber}
                        </span>

                        <div className="flex items-center gap-1">
                          {/* Kode Penanda Hari Aktif KBM */}
                          {isKBM && (
                            <span
                              className="text-[8px] sm:text-[9px] font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-300/80 px-1 py-0.2 rounded"
                              title="Hari Aktif KBM (Kegiatan Belajar Mengajar Efektif)"
                            >
                              KBM
                            </span>
                          )}

                          {/* Indikator Ahad / Libur Mingguan */}
                          {isSunday && cell.isCurrentMonth && (
                            <span
                              className="text-[8px] font-bold text-rose-700 bg-rose-100/70 px-1 py-0.2 rounded hidden sm:inline"
                              title="Libur Mingguan Santri"
                            >
                              Ahad
                            </span>
                          )}

                          {/* Jumlah Agenda Spesifik jika ada */}
                          {hasEvents && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" title={`${cell.agendas.length} Agenda Kegiatan`} />
                          )}
                        </div>
                      </div>

                      {/* Baris Bawah: Event Badge Ringkas (Desktop) & Dot (Mobile) */}
                      <div className="space-y-0.5 mt-0.5 overflow-hidden">
                        {/* Desktop View: Label Kegiatan Ringkas */}
                        <div className="hidden sm:block space-y-0.5">
                          {cell.agendas.slice(0, 1).map((agenda) => {
                            const badge =
                              categoryBadgeColors[agenda.category] || categoryBadgeColors["Akademik"];
                            return (
                              <div
                                key={agenda.id}
                                className={`text-[9px] font-bold px-1 py-0.2 rounded border truncate ${badge.bg} ${badge.text} ${badge.border}`}
                                title={`${agenda.title} (${agenda.category})`}
                              >
                                {agenda.title}
                              </div>
                            );
                          })}
                          {cell.agendas.length > 1 && (
                            <span className="text-[8px] font-bold text-[#55606D] block leading-none">
                              +{cell.agendas.length - 1} lagi
                            </span>
                          )}
                        </div>

                        {/* Mobile View: Titik Warna */}
                        <div className="sm:hidden flex flex-wrap gap-0.5 items-center">
                          {cell.agendas.map((agenda) => {
                            const badge =
                              categoryBadgeColors[agenda.category] || categoryBadgeColors["Akademik"];
                            return (
                              <span
                                key={agenda.id}
                                className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}
                                title={agenda.title}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Panel Rincian Kegiatan Tanggal Terpilih */}
            {selectedDayInfo && (
              <div className="p-4 sm:p-5 bg-white rounded-xl border border-[#E5E2DC] shadow-sm space-y-3 animate-fade-up">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E2DC] pb-2.5">
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="w-4 h-4 text-[#C5A059]" />
                    <h3 className="text-sm sm:text-base font-bold font-editorial text-[#0F3D2E]">
                      Rincian Tanggal {selectedDayInfo.day} {INDO_MONTH_NAMES[selectedDayInfo.month]} {selectedDayInfo.year}
                    </h3>
                  </div>

                  {/* Status Hari: KBM Aktif / Libur / Khusus */}
                  <div className="flex items-center gap-2">
                    {selectedDayInfo.isKBM ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Hari Aktif KBM (Efektif Belajar)</span>
                      </span>
                    ) : selectedDayInfo.isSunday ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold border border-rose-300">
                        <Clock className="w-3.5 h-3.5 text-rose-600" />
                        <span>Libur Mingguan (Ahad / Kunjungan Wali)</span>
                      </span>
                    ) : null}

                    <span className="text-xs text-[#55606D] font-medium">
                      {selectedDayInfo.agendas.length > 0
                        ? `${selectedDayInfo.agendas.length} Kegiatan Terjadwal`
                        : "Tidak ada agenda khusus"}
                    </span>
                  </div>
                </div>

                {selectedDayInfo.agendas.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedDayInfo.agendas.map((agenda) => {
                      const badgeStyle =
                        categoryBadgeColors[agenda.category] || categoryBadgeColors["Akademik"];
                      return (
                        <div
                          key={agenda.id}
                          className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#C5A059] transition-all space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
                            >
                              {agenda.category}
                            </span>
                            {agenda.semester && (
                              <span className="text-[10px] font-semibold text-[#55606D] bg-white px-2 py-0.5 rounded border border-[#E5E2DC]">
                                Sem. {agenda.semester}
                              </span>
                            )}
                          </div>

                          <h4 className="text-xs sm:text-sm font-bold font-editorial text-[#0F3D2E]">
                            {agenda.title}
                          </h4>

                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#C5A059]">
                            <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {agenda.startDate}
                              {agenda.endDate ? ` s.d. ${agenda.endDate}` : ""}
                            </span>
                          </div>

                          {agenda.location && (
                            <div className="flex items-center gap-1.5 text-[11px] text-[#55606D]">
                              <MapPin className="w-3 h-3 shrink-0 text-[#C5A059]" />
                              <span>Lokasi: {agenda.location}</span>
                            </div>
                          )}

                          {agenda.description && (
                            <p className="text-[11px] text-[#55606D] leading-relaxed pt-1 border-t border-[#E5E2DC]">
                              {agenda.description}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-[#55606D] bg-[#FAF9F6] rounded-lg border border-[#E5E2DC]">
                    {selectedDayInfo.isKBM
                      ? `Tanggal ${selectedDayInfo.day} ${INDO_MONTH_NAMES[selectedDayInfo.month]} ${selectedDayInfo.year} merupakan Hari Efektif Belajar Mengajar (KBM) rutin di kelas dan asrama madrasah.`
                      : `Tidak ada agenda kegiatan khusus yang dijadwalkan pada tanggal ${selectedDayInfo.day} ${INDO_MONTH_NAMES[selectedDayInfo.month]} ${selectedDayInfo.year}.`}
                  </div>
                )}
              </div>
            )}

            {/* Keterangan Kode Warna (Legend) */}
            <div className="p-3.5 bg-white rounded-xl border border-[#E5E2DC] shadow-xs space-y-2">
              <span className="text-xs font-bold text-[#0F3D2E] block uppercase tracking-wider">
                Keterangan Kode Warna Kalender:
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                {/* Kode Hari Aktif KBM */}
                <div className="flex items-center gap-1.5 bg-emerald-50/80 px-2.5 py-1 rounded border border-emerald-300/80">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  <span className="text-emerald-900 font-bold text-[11px]">Hari Aktif KBM</span>
                  <span className="text-[10px] text-emerald-700">(Senin s.d. Sabtu Masa Efektif)</span>
                </div>

                {/* Kode Libur Mingguan Ahad */}
                <div className="flex items-center gap-1.5 bg-rose-50/80 px-2.5 py-1 rounded border border-rose-300/80">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
                  <span className="text-rose-900 font-bold text-[11px]">Libur Mingguan (Ahad)</span>
                </div>

                {/* Kategori Agenda */}
                {Object.entries(categoryBadgeColors).map(([catName, style]) => (
                  <div key={catName} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                    <span className="text-[#55606D] font-medium text-[11px]">{catName}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAMPILAN 2: KARTU KRONOLOGIS (TIMELINE PER BULAN)            */}
        {/* ============================================================ */}
        {filteredAgendas.length > 0 && viewMode === "cards" && (
          <div className="space-y-8 animate-fade-in">
            {Object.entries(groupedByMonth).map(([monthYear, items]) => (
              <div key={monthYear} className="space-y-4">
                {/* Header Bulan */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0F3D2E] !text-white text-xs font-bold uppercase tracking-wider shadow-xs">
                    <Calendar className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span className="!text-white font-bold">{monthYear}</span>
                  </div>
                  <div className="h-px flex-1 bg-[#E5E2DC]" aria-hidden="true" />
                  <span className="text-xs text-[#55606D] font-medium">
                    {items.length} Kegiatan
                  </span>
                </div>

                {/* Grid Kartu Kegiatan Bulan Ini */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((agenda) => {
                    const badgeStyle =
                      categoryBadgeColors[agenda.category] || categoryBadgeColors["Akademik"];
                    return (
                      <div
                        key={agenda.id}
                        className="p-5 rounded-xl bg-white border border-[#E5E2DC] hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all flex flex-col justify-between group space-y-4"
                      >
                        <div className="space-y-3">
                          {/* Baris Atas: Kategori & Semester */}
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border} ${badgeStyle.darkBg}`}
                            >
                              {agenda.category}
                            </span>
                            {agenda.semester && (
                              <span className="text-[10px] font-semibold text-[#55606D] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E5E2DC]">
                                Sem. {agenda.semester}
                              </span>
                            )}
                          </div>

                          {/* Judul Kegiatan */}
                          <h4 className="text-base font-bold text-[#0F3D2E] font-editorial group-hover:text-[#C5A059] transition-colors leading-snug">
                            {agenda.title}
                          </h4>

                          {/* Tanggal & Rentang Waktu */}
                          <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059]">
                            <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>
                              {agenda.startDate}
                              {agenda.endDate ? ` s.d. ${agenda.endDate}` : ""}
                            </span>
                          </div>

                          {/* Lokasi Kegiatan */}
                          {agenda.location && (
                            <div className="flex items-center gap-2 text-xs text-[#55606D]">
                              <MapPin className="w-3.5 h-3.5 text-[#55606D] shrink-0" aria-hidden="true" />
                              <span className="truncate">{agenda.location}</span>
                            </div>
                          )}

                          {/* Deskripsi Kegiatan */}
                          {agenda.description && (
                            <p className="text-xs text-[#55606D] leading-relaxed pt-1 border-t border-[#E5E2DC]">
                              {agenda.description}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAMPILAN 3: TABEL DATA LENGKAP                               */}
        {/* ============================================================ */}
        {filteredAgendas.length > 0 && viewMode === "table" && (
          <div className="bg-white rounded-xl border border-[#E5E2DC] shadow-xs overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs divide-y divide-[#E5E2DC]">
                <thead className="bg-[#FAF9F6] text-[#0F3D2E] font-bold">
                  <tr>
                    <th className="px-4 py-3.5 w-12 text-center">No</th>
                    <th className="px-4 py-3.5 w-48">Tanggal Kegiatan</th>
                    <th className="px-4 py-3.5">Nama Agenda / Kegiatan</th>
                    <th className="px-4 py-3.5 w-36">Kategori</th>
                    <th className="px-4 py-3.5 w-28">Semester</th>
                    <th className="px-4 py-3.5 w-48">Lokasi Pelaksanaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2DC] text-[#1E242B]">
                  {filteredAgendas.map((agenda, idx) => {
                    const badgeStyle =
                      categoryBadgeColors[agenda.category] || categoryBadgeColors["Akademik"];
                    return (
                      <tr key={agenda.id} className="hover:bg-[#FAF9F6] transition-colors">
                        <td className="px-4 py-3 text-center text-[#55606D] font-mono">
                          {idx + 1}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#0F3D2E] whitespace-nowrap">
                          {agenda.startDate}
                          {agenda.endDate ? ` - ${agenda.endDate}` : ""}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-bold block text-sm">{agenda.title}</span>
                          {agenda.description && (
                            <span className="text-[11px] text-[#55606D] block mt-0.5 line-clamp-1">
                              {agenda.description}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border} ${badgeStyle.darkBg}`}
                          >
                            {agenda.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-[#55606D]">
                          {agenda.semester ? `Semester ${agenda.semester}` : "-"}
                        </td>
                        <td className="px-4 py-3 text-[#55606D]">
                          {agenda.location || "Kampus MA"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATATAN RESMI MADRASAH */}
        <div className="p-4 sm:p-5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 text-xs">
            <h4 className="font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wide">
              Catatan Resmi Agenda Akademik &amp; Kepesantrenan:
            </h4>
            <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
              {calendarConfig.notice}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
