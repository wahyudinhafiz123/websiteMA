import fs from "fs";
import path from "path";
import { syncToPostgres, loadFromPostgres } from "./postgres";

export interface HeroSlideItem {
  id: string;
  imageUrl: string;
  caption: string;
  title?: string;
}

export interface PPDBFormField {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "radio" | "checkbox" | "file" | "number";
  placeholder?: string;
  helperText?: string;
  required: boolean;
  options?: string[];
  allowedFileTypes?: "image" | "pdf" | "both";
  maxFileSizeMb?: number;
  order: number;
}

export interface PPDBFormDesign {
  formTitle: string;
  formSubtitle: string;
  backgroundColor: string;
  cardBorderColor: string;
  textColorTheme: "auto" | "light" | "dark";
  submitButtonText: string;
  submitButtonColor: string;
  noticeText?: string;
}

export interface FeedbackMessage {
  id: string;
  name: string;
  contact: string; // Email atau No WhatsApp Aktif
  subject: string;
  message: string;
  status: "unread" | "read" | "replied";
  submittedAt: string;
  replyMessage?: string;
  repliedAt?: string;
  repliedBy?: string;
}

export interface SiteSettings {
  logoUrl?: string;
  eyebrowText: string;
  heroHeadline: string;
  heroDescription: string;
  heroImageCaption: string;
  heroImageUrl: string;
  heroSlider?: HeroSlideItem[];
  heroSliderInterval?: number;
  heroOverlayEnabled?: boolean;
  heroOverlayStrength?: "normal" | "medium" | "strong";
  mudirQuote: string;
  mudirName: string;
  mudirTitle: string;
  mudirPhotoUrl: string;
  stats: {
    santriCount: string;
    santriLabel: string;
    teacherCount: string;
    teacherLabel: string;
    tahfidzTarget: string;
    tahfidzLabel: string;
    gradRate: string;
    gradLabel: string;
  };
  contact: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    mapsEmbedUrl: string;
    operationalHours: string;
  };
  ppdb: {
    academicYear: string;
    currentWave: string;
    status: "Buka" | "Tutup";
    startDate: string;
    endDate: string;
    registrationFee: string;
    quota: number;
    infoNotice: string;
    formFields?: PPDBFormField[];
    formDesign?: PPDBFormDesign;
  };
  runningText?: {
    enabled: boolean;
    label: string;
    content: string;
    speed?: "normal" | "slow" | "fast";
  };
  theme?: {
    preset: "green" | "navy" | "maroon" | "teal" | "brown" | "custom";
    primaryColor: string;
    primaryDarkColor: string;
    accentColor: string;
    defaultMode: "light" | "dark" | "system";
  };
  academicCalendar?: {
    academicYear: string;
    activeSemester: "Ganjil" | "Genap" | "Semua";
    description: string;
    pdfDownloadUrl?: string;
    pdfFileName?: string;
    notice?: string;
  };
  facilityMetrics?: {
    areaLabel: string;
    areaValue: string;
    areaDesc: string;
    mosqueLabel: string;
    mosqueValue: string;
    mosqueDesc: string;
    dormLabel: string;
    dormValue: string;
    dormDesc: string;
    labLabel: string;
    labValue: string;
    labDesc: string;
    surveyWhatsappUrl?: string;
    surveyButtonText?: string;
  };
  popupBanner?: PopupBannerConfig;
  maps?: MapsConfig;
}

export interface MapsConfig {
  enabled: boolean;
  title: string;
  subtitle?: string;
  embedUrl: string;
  directUrl: string;
  placeName: string;
  coordinates?: string;
  showFloatingCard?: boolean;
}

export interface PopupBannerConfig {
  enabled: boolean;
  type: "ppdb" | "berita" | "custom";
  badge: string;
  title: string;
  subtitle?: string;
  content: string;
  imageUrl?: string;
  buttonText: string;
  buttonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  showOncePerSession?: boolean;
  updatedAt?: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  fullName: string;
  location: string;
  category: string;
  badge: string;
  description: string;
  accentColor?: string;
  bgColor?: string;
  emblemText?: string;
  emblemType?: "madinah" | "azhar" | "ui" | "itb" | "ugm" | "lipia" | "kemenag" | "uin" | "undip" | "unpad" | "pesantren" | "ptkin" | "custom";
  logoUrl?: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  category: "Berita" | "Prestasi Santri" | "Pengumuman Resmi" | "Kajian & Artikel";
  excerpt: string;
  content: string;
  mediaType?: "image" | "video";
  thumbnailUrl: string;
  images?: string[];
  videoUrl?: string;
  author: string;
  status: "published" | "draft";
  isFeatured: boolean;
  publishedAt: string;
  readTime: string;
  views: number;
}

export function slugifyPostTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
  return base || "warta-madrasah";
}

export function ensureUniquePostSlug(posts: Post[], title: string, excludeId?: string): string {
  const base = slugifyPostTitle(title);
  const used = new Set(
    posts.filter((p) => p.id !== excludeId).map((p) => p.slug)
  );
  if (!used.has(base)) return base;

  let counter = 2;
  while (used.has(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

export interface Staff {
  id: string;
  fullName: string;
  nipNuptk: string;
  position: string;
  department: "Pimpinan" | "Dewan Asatidz" | "Staf Kependidikan";
  subjectTaught: string;
  education: string;
  photoUrl: string;
  sortOrder: number;
}

export interface Agenda {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: string;
  category: "Akademik" | "Ujian" | "Hari Besar Islam" | "PPDB" | "Kepesantrenan" | "Libur";
  semester?: "Ganjil" | "Genap";
  academicYear?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Halaqah & Ibadah" | "Akademik & Sains" | "Ekstrakurikuler" | "Fasilitas Kampus";
  imageUrl: string;
  caption: string;
  date: string;
}

export interface DailyScheduleItem {
  id: string;
  timeRange: string;
  activity: string;
  category: "Ibadah & Tahfidz" | "Akademik & Sains" | "Bahasa & Turats" | "Istirahat & Mandiri";
  description: string;
  location: string;
}

export interface AlumniRecord {
  id: string;
  name: string;
  graduationYear: string;
  originCity: string;
  destination: string;
  faculty: string;
  memorization: string;
  category: "Timur Tengah" | "Perguruan Tinggi Negeri";
  photoUrl: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  capacity?: string;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface PPDBApplication {
  id: string;
  registrationNumber: string;
  fullName: string;
  nisn: string;
  gender: "Laki-laki" | "Perempuan";
  birthPlace: string;
  birthDate: string;
  originSchool: string;
  programChoice: "Takhassus Tahfidz Al-Qur'an" | "Reguler IPA Sains" | "Reguler IPS Keagamaan";
  parentName: string;
  parentPhone: string;
  address: string;
  status: "pending" | "verified" | "accepted" | "revision_needed";
  adminNotes: string;
  submittedAt: string;
  verifiedBy?: string;
  customData?: Record<string, any>;
}

export interface ExtracurricularItem {
  id: string;
  name: string;
  category: "Olahraga Sunnah" | "Akademik & Riset" | "Bahasa & Dakwah" | "Seni & Keterampilan";
  schedule: string;
  coach: string;
  description: string;
  achievements: string[];
  imageUrl: string;
}

export interface StudentStats {
  totalStudents: number;
  maleStudents: number;
  femaleStudents: number;
  totalClasses: number;
  classDistribution: {
    level: string;
    male: number;
    female: number;
    total: number;
    classes: number;
  }[];
  tahfidzAchievements: {
    range: string;
    count: number;
    percentage: number;
    description: string;
  }[];
  programDistribution: {
    program: string;
    count: number;
    percentage: number;
  }[];
  regionalDistribution: {
    region: string;
    percentage: number;
    count: number;
  }[];
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userName: string;
  userRole: "super_admin" | "admin";
  action: string;
  target: string;
  details: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  avatar: string;
  title: string;
}

export interface EducationPillar {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  imageUrl: string;
  iconName?: "book" | "languages" | "scroll" | "atom" | "award" | "graduation";
}

export interface DatabaseSchema {
  settings: SiteSettings;
  posts: Post[];
  staff: Staff[];
  agendas: Agenda[];
  gallery: GalleryItem[];
  dailySchedules: DailyScheduleItem[];
  alumniRecords: AlumniRecord[];
  facilities: FacilityItem[];
  partners: PartnerItem[];
  extracurriculars: ExtracurricularItem[];
  educationPillars: EducationPillar[];
  studentStats: StudentStats;
  ppdbApplications: PPDBApplication[];
  feedbackMessages: FeedbackMessage[];
  activityLogs: ActivityLog[];
}

const defaultData: DatabaseSchema = {
  settings: {
    logoUrl: "",
    eyebrowText: "AKREDITASI B • MADRASAH ALIYAH BERBASIS PESANTREN",
    heroHeadline: "Membentuk Generasi Faqih Fiddin dan Unggul dalam Sains Modern",
    heroDescription:
      "MA Ihya' As-Sunnah Singkut memadukan kurikulum nasional Kementerian Agama dengan pembinaan adab Islami, tahfidz Al-Qur'an bersanad, dan kemahiran bahasa Arab-Inggris aktif di Singkut, Kabupaten Sarolangun, Jambi.",
    heroImageCaption: "Dokumentasi halaqah tahfidz Al-Qur'an pagi santri di Masjid Kampus MA Ihya' As-Sunnah Singkut",
    heroImageUrl: "/images/hero-santri.jpg",
    heroSliderInterval: 5,
    heroSlider: [
      {
        id: "slide-1",
        imageUrl: "/images/hero-santri.jpg",
        title: "Mushaf Tahfidz Al-Qur'an",
        caption: "Dokumentasi halaqah tahfidz Al-Qur'an pagi santri di Masjid Kampus MA Ihya' As-Sunnah Singkut",
      },
      {
        id: "slide-2",
        imageUrl: "/images/hero-santri-halaqah.jpg",
        title: "Halaqah Qur'an Bersanad",
        caption: "Suasana santri menyimak setoran hafalan Al-Qur'an bersama asatidz di halaqah masjid madrasah",
      },
      {
        id: "slide-3",
        imageUrl: "/images/gallery/lab-sains.jpg",
        title: "Praktikum Sains & Riset KSM",
        caption: "Eksplorasi sains modern dan praktikum biologi serta fisika terpadu di laboratorium madrasah",
      },
      {
        id: "slide-4",
        imageUrl: "/images/kajian-adab.jpg",
        title: "Pembinaan Adab & Turats",
        caption: "Pembiasaan adab islami dan pengkajian kitab turats ulama salaf dalam kehidupan asrama 24 jam",
      },
    ],
    mudirQuote:
      "Pendidikan sejati tidak sekadar mencetak lulusan yang cerdas secara kognitif, melainkan menanamkan akidah yang lurus, adab mulia sebelum ilmu, serta kesiapan mental menghadapi tantangan zaman.",
    mudirName: "Ustadz H. Muhammad Ridwan, Lc., M.Pd.",
    mudirTitle: "Kepala MA Ihya' As-Sunnah Singkut",
    mudirPhotoUrl: "/images/staff/kepala-madrasah.jpg",
    stats: {
      santriCount: "480+",
      santriLabel: "Santri Mukim & Mandiri",
      teacherCount: "38",
      teacherLabel: "Asatidz & Guru Tersertifikasi",
      tahfidzTarget: "30 Juz",
      tahfidzLabel: "Target Program Takhassus",
      gradRate: "94%",
      gradLabel: "Lulusan Tembus PTN & Timur Tengah",
    },
    contact: {
      address: "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
      phone: "+62 743 21980",
      whatsapp: "+62 853 8478 0910",
      email: "info@maihyaassunnah.sch.id",
      mapsEmbedUrl: "https://www.google.com/maps?sca_esv=4ba72456d5e3b6d3&biw=1745&bih=866&output=search&q=ponpes+ihya+as+sunnah+singkut&source=lnms&fbs=ACAhTvxF1bsk5UqHyJUqgtSn0Lfm0cVbFLOHwJpyzncccmlXNa65NEt3EsP5VeJaGKY7zYfaeHuRnhsmr_KV7nCdU2Wf31513rgcKuMvQGK94ht5vjItvYPa5e26KtVR2PnR4PXju_iJgQFZts_8yHUL3KxwhNeBAf0W6YE837zXDL5kt281G7MAYsOyK8kdcnObY1Cg_gxC71I4om3bHYATXkdMcJbZQA&entry=mc&ved=1t:200715&ictx=111",
      operationalHours: "Senin - Sabtu: 07.30 - 15.30 WIB",
    },
    ppdb: {
      academicYear: "2026/2027",
      currentWave: "Gelombang 1 (Jalur Prestasi & Reguler)",
      status: "Buka",
      startDate: "1 November 2026",
      endDate: "31 Januari 2027",
      registrationFee: "Rp 250.000",
      quota: 120,
      infoNotice: "Pendaftaran Santri Baru TA 2026/2027 Resmi Dibuka. Kuota asrama putra dan putri terbatas.",
      formFields: [
        {
          id: "field_kk",
          label: "Upload Scan / Foto Kartu Keluarga (KK)",
          type: "file",
          helperText: "Format PDF atau Foto JPG/PNG, ukuran maksimal 5 MB",
          required: true,
          allowedFileTypes: "both",
          maxFileSizeMb: 5,
          order: 1,
        },
        {
          id: "field_ijazah",
          label: "Upload Scan / Foto Ijazah atau Surat Keterangan Lulus (SKL)",
          type: "file",
          helperText: "Format PDF atau Foto JPG/PNG, ukuran maksimal 5 MB",
          required: false,
          allowedFileTypes: "both",
          maxFileSizeMb: 5,
          order: 2,
        },
        {
          id: "field_ukuran_seragam",
          label: "Ukuran Seragam Santri",
          type: "select",
          required: true,
          options: ["S", "M", "L", "XL", "XXL"],
          helperText: "Pilih ukuran seragam harian dan jubah/gamis santri",
          order: 3,
        },
        {
          id: "field_riwayat_tahfidz",
          label: "Riwayat Hafalan Al-Qur'an Sebelumnya",
          type: "radio",
          required: true,
          options: [
            "Belum Ada / Masih Juz Amma",
            "1 - 2 Juz Mutqin",
            "3 - 5 Juz Mutqin",
            "Lebih dari 5 Juz",
          ],
          order: 4,
        },
        {
          id: "field_catatan_kesehatan",
          label: "Riwayat Penyakit Khusus / Catatan Tambahan Santri",
          type: "textarea",
          placeholder: "Tuliskan alergi makanan, obat khusus, atau catatan kesehatan santri bila ada...",
          required: false,
          order: 5,
        },
      ],
      formDesign: {
        formTitle: "Formulir Pendaftaran Calon Santri Baru",
        formSubtitle: "Silakan lengkapi biodata, pilihan program peminatan, dan unggah berkas persyaratan resmi calon santri.",
        backgroundColor: "#FAF9F6",
        cardBorderColor: "#E5E2DC",
        textColorTheme: "auto",
        submitButtonText: "Kirim Formulir Pendaftaran Santri Baru",
        submitButtonColor: "#0F3D2E",
        noticeText: "Pastikan nomor WhatsApp orang tua/wali aktif untuk menerima konfirmasi jadwal tes wawancara dan tes baca Al-Qur'an.",
      },
    },
    runningText: {
      enabled: true,
      label: "Info Terkini",
      content:
        "Pendaftaran Santri Baru TA 2026/2027 Resmi Dibuka. Kuota asrama putra dan putri terbatas. Segera daftarkan putra-putri Anda melalui portal PPDB online madrasah.",
      speed: "normal",
    },
    theme: {
      preset: "green",
      primaryColor: "#0F3D2E",
      primaryDarkColor: "#0A291E",
      accentColor: "#C5A059",
      defaultMode: "light",
    },
    facilityMetrics: {
      areaLabel: "Luas Area Terpadu",
      areaValue: "2.4 Hektar",
      areaDesc: "Kawasan hijau asri & kondusif",
      mosqueLabel: "Kapasitas Masjid",
      mosqueValue: "1.000 Jamaah",
      mosqueDesc: "Masjid Jami dua lantai",
      dormLabel: "Daya Tampung Asrama",
      dormValue: "480 Santri",
      dormDesc: "Kamar tidur bertingkat & lemari",
      labLabel: "Laboratorium & CBT",
      labValue: "100% Siap",
      labDesc: "Lab sains dan komputer terstandar",
      surveyWhatsappUrl: "https://wa.me/6285384780910?text=Bismillah,%20saya%20ingin%20jadwalkan%20kunjungan%20dan%20survei%20fasilitas%20kampus%20MA%20Ihya%20As-Sunnah%20Singkut.",
      surveyButtonText: "Jadwalkan Kunjungan Kampus",
    },
    popupBanner: {
      enabled: true,
      type: "ppdb",
      badge: "PENERIMAAN SANTRI BARU TA 2026/2027",
      title: "Pendaftaran Santri Baru (PPDB) Resmi Dibuka!",
      subtitle: "Kuota Asrama Terbatas",
      content:
        "Madrasah Aliyah Ihya' As-Sunnah Singkut membuka pendaftaran santri baru tahun ajaran 2026/2027. Program unggulan tahfidz 30 juz bersanad mutqin, penguasaan bahasa Arab aktif, kitab turats, dan sains modern. Segera daftarkan putra-putri Anda melalui portal PPDB online madrasah.",
      imageUrl: "/uploads/1795057260581-whatsapp_image_2026-11-19_at_9.jpeg",
      buttonText: "Daftar PPDB Online Sekarang",
      buttonLink: "/ppdb",
      secondaryButtonText: "Konsultasi via WhatsApp",
      secondaryButtonLink:
        "https://wa.me/6285384780910?text=Assalamu%27alaikum%20Panitia%20PPDB%20MA%20Ihya%20As-Sunnah%2C%20saya%20ingin%20tanya%20informasi%20pendaftaran",
      showOncePerSession: true,
    },
    maps: {
      enabled: true,
      title: "Peta Lokasi Kampus & Navigasi Rute",
      subtitle:
        "Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482",
      embedUrl:
        "https://maps.google.com/maps?q=ponpes+ihya+as+sunnah+singkut&t=&z=16&ie=UTF8&iwloc=&output=embed",
      directUrl: "https://www.google.com/maps?sca_esv=4ba72456d5e3b6d3&biw=1745&bih=866&output=search&q=ponpes+ihya+as+sunnah+singkut&source=lnms&fbs=ACAhTvxF1bsk5UqHyJUqgtSn0Lfm0cVbFLOHwJpyzncccmlXNa65NEt3EsP5VeJaGKY7zYfaeHuRnhsmr_KV7nCdU2Wf31513rgcKuMvQGK94ht5vjItvYPa5e26KtVR2PnR4PXju_iJgQFZts_8yHUL3KxwhNeBAf0W6YE837zXDL5kt281G7MAYsOyK8kdcnObY1Cg_gxC71I4om3bHYATXkdMcJbZQA&entry=mc&ved=1t:200715&ictx=111",
      placeName: "MA Ihya' As-Sunnah Singkut",
      coordinates: "-2.5516°, 102.6714°",
      showFloatingCard: true,
    },
  },
  posts: [
    {
      id: "post-1",
      title: "Santri MA Ihya' As-Sunnah Singkut Lolos Seleksi Beasiswa Universitas Islam Madinah",
      slug: "santri-lolos-seleksi-beasiswa-madinah",
      category: "Prestasi Santri",
      excerpt:
        "Dua orang santri angkatan ke-8 berhasil menyelesaikan tes muqabalah dan meraih beasiswa penuh jenjang sarjana di Madinah Al-Munawwarah.",
      content:
        "Alhamdulillah, kabar membanggakan datang dari santri MA Ihya' As-Sunnah Singkut. Ananda M. Farhan Az-Zuhri dan Salman Al-Farisi berhasil lulus seleksi berkas dan muqabalah beasiswa di Universitas Islam Madinah, Arab Saudi untuk tahun akademik mendatang. Keberhasilan ini merupakan buah ketekunan dalam hafalan Al-Qur'an, penguasaan kitab kuning, serta kemampuan berbicara bahasa Arab fush-ha aktif yang dibina secara intensif di asrama madrasah.",
      mediaType: "image",
      thumbnailUrl: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=800&q=80",
      author: "Humas & Publikasi MA",
      status: "published",
      isFeatured: true,
      publishedAt: "12 November 2026",
      readTime: "3 menit",
      views: 482,
    },
    {
      id: "post-video-1",
      title: "Video Dokumentasi: Suasana Halaqah Tahfidz dan Pembelajaran Sains Santri",
      slug: "video-dokumentasi-halaqah-dan-sains-santri",
      category: "Berita",
      excerpt:
        "Simak rekaman video dokumentasi kegiatan fardhiyah tahfidz subuh, qira'at Al-Qur'an, dan praktikum sains santri di laboratorium.",
      content:
        "Video ini merangkum keseharian santri MA Ihya' As-Sunnah Singkut mulai dari halaqah Al-Qur'an bakda Subuh, kajian kitab kuning bersama asatidz, hingga pembelajaran riset terpadu di laboratorium sains.",
      mediaType: "video",
      thumbnailUrl: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      author: "Tim Media & Kreatif Santri",
      status: "published",
      isFeatured: false,
      publishedAt: "14 November 2026",
      readTime: "Video 4 menit",
      views: 520,
    },
    {
      id: "post-2",
      title: "Jadwal Pelaksanaan Penilaian Akhir Semester (PAS) Ganjil Tahun Ajaran 2026/2027",
      slug: "jadwal-penilaian-akhir-semester-ganjil-2026",
      category: "Pengumuman Resmi",
      excerpt:
        "Informasi teknis dan tata tertib PAS Ganjil untuk mata pelajaran Diniyah Pesantren dan Kurikulum Nasional Kemenag.",
      content:
        "Diberitahukan kepada seluruh santriwan, santriwati, dan wali santri MA Ihya' As-Sunnah Singkut bahwa Penilaian Akhir Semester (PAS) Ganjil akan diselenggarakan mulai tanggal 1 hingga 12 Desember 2026. Ujian terbagi menjadi dua sesi utama, yaitu Ujian Syafahi (Lisan Bahasa Arab & Inggris) dan Ujian Tahriri (Tulis). Seluruh santri diwajibkan menyelesaikan administrasi pendidikan sebelum tanggal 25 November 2026.",
      mediaType: "image",
      thumbnailUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      author: "Bagian Akademik & Kurikulum",
      status: "published",
      isFeatured: false,
      publishedAt: "8 November 2026",
      readTime: "4 menit",
      views: 315,
    },
    {
      id: "post-3",
      title: "Urgensi Menjaga Adab Sebelum Menuntut Ilmu di Era Disrupsi Digital",
      slug: "urgensi-adab-sebelum-menuntut-ilmu-era-digital",
      category: "Kajian & Artikel",
      excerpt:
        "Refleksi nasihat para ulama salaf tentang pentingnya tazkiyatun nafs dan ketundukan hati di hadapan guru dan kalam ilahi.",
      content:
        "Imam Malik rahimahullah berpesan kepada seorang pemuda Quraisy: 'Pelajarilah adab sebelum engkau mempelajari suatu ilmu.' Nasihat abadi ini menjadi pijakan utama MA Ihya' As-Sunnah Singkut dalam membimbing santri. Di tengah derasnya arus digital, kecerdasan tanpa ketawadukan hanya melahirkan kesombongan intelektual. Madrasah menempatkan adab talaqqi dan penghormatan terhadap asatidz di atas segalanya.",
      mediaType: "image",
      thumbnailUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
      author: "Ustadz H. Muhammad Ridwan, Lc., M.Pd.",
      status: "published",
      isFeatured: false,
      publishedAt: "3 November 2026",
      readTime: "5 menit",
      views: 620,
    },
    {
      id: "post-4",
      title: "Kontingen Sains MA Ihya' As-Sunnah Raih Juara 1 KSM Fisika Terintegrasi Tingkat Kabupaten",
      slug: "juara-1-ksm-fisika-terintegrasi-kabupaten",
      category: "Prestasi Santri",
      excerpt:
        "Prestasi gemilang ditorehkan ananda Aisyah Humaira dalam Kompetisi Sains Madrasah (KSM) Kementerian Agama.",
      content:
        "Dalam ajang Kompetisi Sains Madrasah tingkat Kabupaten Sarolangun, perwakilan MA Ihya' As-Sunnah Singkut berhasil mengamankan peringkat pertama pada cabang Fisika Terintegrasi. Prestasi ini membuktikan bahwa santri pesantren tidak hanya mahir membaca kitab turats, melainkan juga tangguh dan kompetitif dalam disiplin ilmu sains modern.",
      mediaType: "image",
      thumbnailUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      author: "Pembina Olimpiade Sains",
      status: "published",
      isFeatured: false,
      publishedAt: "28 Oktober 2026",
      readTime: "3 menit",
      views: 290,
    },
  ],
  staff: [
    {
      id: "staff-1",
      fullName: "Ustadz H. Muhammad Ridwan, Lc., M.Pd.",
      nipNuptk: "198104122010011008",
      position: "Kepala Madrasah Aliyah",
      department: "Pimpinan",
      subjectTaught: "Ushul Fiqh & Balaghah",
      education: "S1 Universitas Al-Azhar Kairo, S2 Manajemen Pendidikan Islam",
      photoUrl: "/images/staff/ridwan.jpg",
      sortOrder: 1,
    },
    {
      id: "staff-2",
      fullName: "Ustadz Ahmad Fauzi, S.Pd.I., M.Ag.",
      nipNuptk: "198509202012011012",
      position: "Wakil Kepala Bidang Kurikulum",
      department: "Pimpinan",
      subjectTaught: "Tafsir & Hadits Ahkam",
      education: "S1 UIN STS Jambi, S2 Ilmu Al-Qur'an & Tafsir",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      sortOrder: 2,
    },
    {
      id: "staff-3",
      fullName: "Ustadz Abdullah Hafizh, Al-Hafizh",
      nipNuptk: "201802151003",
      position: "Koordinator Program Takhassus Tahfidz",
      department: "Dewan Asatidz",
      subjectTaught: "Tahsin, Tahfidz 30 Juz & Qira'at",
      education: "Sanad Mutqin Qira'at Ashim Riwayah Hafs",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      sortOrder: 3,
    },
    {
      id: "staff-4",
      fullName: "Ustadzah Siti Aminah, S.Si., M.Pd.",
      nipNuptk: "199003182015022004",
      position: "Ketua Laboratorium Sains & Guru Fisika",
      department: "Dewan Asatidz",
      subjectTaught: "Fisika & Riset Sains Madrasah",
      education: "S1 Fisika Universitas Andalas, S2 Pendidikan Sains",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      sortOrder: 4,
    },
    {
      id: "staff-5",
      fullName: "Ustadz Burhanuddin, S.Pd.I.",
      nipNuptk: "198811052014011006",
      position: "Wakil Kepala Bidang Kesiswaan",
      department: "Pimpinan",
      subjectTaught: "Bahasa Arab & Nahwu Sharaf",
      education: "S1 Pendidikan Bahasa Arab Ma'had Abu Bakar Solo",
      photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      sortOrder: 5,
    },
    {
      id: "staff-6",
      fullName: "Ustadz Dr. Fathurrahman, M.Ed.",
      nipNuptk: "198402112011011015",
      position: "Koordinator Program Bahasa Asing & Bimbingan PTN",
      department: "Dewan Asatidz",
      subjectTaught: "Bahasa Inggris Akademik & TOEFL Preparation",
      education: "S1 UIN Jakarta, S2 & S3 Educational Leadership Curtin University",
      photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      sortOrder: 6,
    },
    {
      id: "staff-7",
      fullName: "Ustadzah Nurul Hidayah, S.Pd., Al-Hafizhah",
      nipNuptk: "201905202008",
      position: "Pengasuh Asrama Putri & Musyrifah Tahfidz",
      department: "Dewan Asatidz",
      subjectTaught: "Tahfidz Al-Qur'an & Fiqh An-Nisa",
      education: "Sanad Mutqin 30 Juz Pesantren Tahfidz Solo, S1 PAI",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      sortOrder: 7,
    },
    {
      id: "staff-8",
      fullName: "Ustadz Rahmat Hidayat, M.Sc.",
      nipNuptk: "199208142016011009",
      position: "Pembina Olimpiade Matematika & Sains Terpadu",
      department: "Dewan Asatidz",
      subjectTaught: "Matematika Peminatan & Kalkulus Dasar",
      education: "S1 Matematika Universitas Gadjah Mada, S2 Matematika Terapan ITB",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      sortOrder: 8,
    },
  ],
  agendas: [
    {
      id: "agenda-1",
      title: "Tasmi' Akbar Hafalan Al-Qur'an Juz 28, 29, dan 30",
      description: "Ujian sima'an sekali duduk oleh 45 santri program takhassus di hadapan para penguji bersanad.",
      startDate: "18 November 2026",
      location: "Masjid Jami' Ihya' As-Sunnah",
      category: "Akademik",
    },
    {
      id: "agenda-2",
      title: "Penilaian Akhir Semester (PAS) Ganjil TA 2026/2027",
      description: "Evaluasi capaian belajar kurikulum terpadu Kemenag dan kepesantrenan seluruh tingkat kelas.",
      startDate: "1 Desember 2026",
      endDate: "12 Desember 2026",
      location: "Gedung Belajar Ibnu Sina & Ruang CBT",
      category: "Ujian",
    },
    {
      id: "agenda-3",
      title: "Batas Akhir Penyerahan Berkas PPDB Gelombang 1",
      description: "Penutupan jalur pendaftaran santri baru gelombang awal dan verifikasi berkas tahap pertama.",
      startDate: "31 Januari 2027",
      location: "Sekretariat Panitia PPDB Singkut",
      category: "PPDB",
    },
  ],
  dailySchedules: [
    {
      id: "sch-1",
      timeRange: "03.30 - 05.00 WIB",
      activity: "Qiyamullail, Sholat Subuh & Wirid Ma'tsurat",
      category: "Ibadah & Tahfidz",
      description: "Bangun malam untuk sholat tahajud berjama'ah, doa fajar, sholat Subuh dan dzikir pagi bersama asatidz.",
      location: "Masjid Jami' Kampus",
    },
    {
      id: "sch-2",
      timeRange: "05.15 - 06.30 WIB",
      activity: "Halaqah Ziyadah Tahfidz Al-Qur'an Pagi",
      category: "Ibadah & Tahfidz",
      description: "Setoran hafalan baru (ziyadah) dan tahsin huruf dengan bimbingan talaqqi musyrif bersanad.",
      location: "Selasar Masjid & Asrama",
    },
    {
      id: "sch-3",
      timeRange: "06.30 - 07.15 WIB",
      activity: "Sarapan Pagi, Piket Mandiri & Persiapan Kelas",
      category: "Istirahat & Mandiri",
      description: "Sarapan bergizi di ruang makan madrasah, kedisiplinan merapikan asrama, dan persiapan seragam resmi.",
      location: "Ruang Makan & Gedung Asrama",
    },
    {
      id: "sch-4",
      timeRange: "07.30 - 12.00 WIB",
      activity: "KBM Kurikulum Kemenag & Sains Terpadu",
      category: "Akademik & Sains",
      description: "Pembelajaran reguler Matematika, Fisika, Biologi, Kimia, Bahasa Inggris, serta riset laboratorium.",
      location: "Ruang Kelas & Laboratorium IPA",
    },
    {
      id: "sch-5",
      timeRange: "12.00 - 13.30 WIB",
      activity: "Sholat Dzuhur Berjama'ah, Makan Siang & Qailulah",
      category: "Istirahat & Mandiri",
      description: "Istirahat siang sunnah (qailulah) untuk memulihkan kesegaran mental dan jasmani santri.",
      location: "Masjid & Asrama",
    },
    {
      id: "sch-6",
      timeRange: "13.45 - 15.15 WIB",
      activity: "Muhadatsah Bahasa Arab & Kajian Nahwu Sharaf",
      category: "Bahasa & Turats",
      description: "Praktik berbicara fush-ha aktif harian, pendalaman tata bahasa Arab, dan hafalan mufrodat tematik.",
      location: "Gedung Bahasa Al-Kindi",
    },
    {
      id: "sch-7",
      timeRange: "15.30 - 17.00 WIB",
      activity: "Sholat Ashar, Olahraga Sunnah & Ekstrakurikuler",
      category: "Istirahat & Mandiri",
      description: "Latihan memanah berkuda, bela diri thifan, futsal santri, atau perawatan kebun mandiri.",
      location: "Lapangan Olahraga Kampus",
    },
    {
      id: "sch-8",
      timeRange: "18.00 - 20.30 WIB",
      activity: "Sholat Maghrib, Isya, dan Halaqah Muroja'ah Akbar",
      category: "Ibadah & Tahfidz",
      description: "Pengulangan hafalan lama (tikrar muroja'ah) bersama rekan setoran untuk menjaga kemutqinan 30 juz.",
      location: "Masjid Jami'",
    },
    {
      id: "sch-9",
      timeRange: "20.30 - 21.30 WIB",
      activity: "Kajian Kitab Adab & Mudzakarah Pelajaran",
      category: "Bahasa & Turats",
      description: "Kajian kitab kuning bersama dewan asatidz dan belajar mandiri sebelum istirahat malam.",
      location: "Asrama Santri",
    },
    {
      id: "sch-10",
      timeRange: "21.45 - 03.30 WIB",
      activity: "Apel Malam, Pengecekan Absensi & Istirahat Malam",
      category: "Istirahat & Mandiri",
      description: "Pemeriksaan kamar oleh musyrif asrama, pembacaan doa tidur, dan istirahat malam teratur.",
      location: "Asrama Santri",
    },
  ],
  alumniRecords: [
    {
      id: "alm-1",
      name: "Muhammad Farhan Az-Zuhri",
      graduationYear: "Angkatan 2025",
      originCity: "Sarolangun, Jambi",
      destination: "Universitas Islam Madinah (KSA)",
      faculty: "Fakultas Syari'ah (Beasiswa Penuh)",
      memorization: "30 Juz Mutqin Bersanad",
      category: "Timur Tengah",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "alm-2",
      name: "Salman Al-Farisi",
      graduationYear: "Angkatan 2025",
      originCity: "Muaro Jambi",
      destination: "Universitas Islam Madinah (KSA)",
      faculty: "Fakultas Da'wah wa Ushuluddin",
      memorization: "30 Juz Mutqin Bersanad",
      category: "Timur Tengah",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "alm-3",
      name: "Ahmad Royhan Hidayat",
      graduationYear: "Angkatan 2024",
      originCity: "Bangko, Merangin",
      destination: "Al-Azhar University, Kairo Mesir",
      faculty: "Fakultas Dirasat Islamiyah wal Arabiyah",
      memorization: "25 Juz Mutqin",
      category: "Timur Tengah",
      photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "alm-4",
      name: "Aisyah Humaira Putri",
      graduationYear: "Angkatan 2026",
      originCity: "Singkut, Sarolangun",
      destination: "Universitas Gadjah Mada (UGM)",
      faculty: "Fakultas Farmasi (SNBP Prestasi)",
      memorization: "15 Juz Mutqin",
      category: "Perguruan Tinggi Negeri",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "alm-5",
      name: "Zaki Mubarak Al-Habsyi",
      graduationYear: "Angkatan 2024",
      originCity: "Kota Jambi",
      destination: "Universitas Indonesia (UI)",
      faculty: "Teknik Elektro (Jalur Prestasi Olimpiade)",
      memorization: "30 Juz Mutqin",
      category: "Perguruan Tinggi Negeri",
      photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "alm-6",
      name: "Fathimah Az-Zahra",
      graduationYear: "Angkatan 2025",
      originCity: "Lubuklinggau, Sumsel",
      destination: "UIN Sulthan Thaha Saifuddin Jambi",
      faculty: "Pendidikan Bahasa Arab (PBA)",
      memorization: "30 Juz Mutqin Bersanad",
      category: "Perguruan Tinggi Negeri",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    },
  ],
  facilities: [
    {
      id: "fac-1",
      name: "Masjid Jami' Pesantren",
      category: "Pusat Ibadah & Halaqah",
      description: "Pusat kegiatan spiritual dan talaqqi Al-Qur'an santri berkapasitas 1.000 jama'ah dengan arsitektur sejuk dan tenang.",
      features: ["Kapasitas 1.000 jama'ah", "Selasar halaqah tahfidz", "Pendingin ruangan & sound system jernih"],
      imageUrl: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "fac-2",
      name: "Gedung Asrama Putra & Putri Representatif",
      category: "Akomodasi Santri",
      description: "Hunian asrama bersih dan tertib dengan ranjang susun kokoh, lemari individu santri, dan pengawasan musyrif 24 jam.",
      features: ["Loker dan ranjang individu", "Kamar mandi sanitasi bersih", "Pengawasan asatidz asrama"],
      imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "fac-3",
      name: "Laboratorium Sains Terpadu (Fisika, Biologi, Kimia)",
      category: "Fasilitas Riset & Sains",
      description: "Ruang eksperimen ilmiah dilengkapi mikroskop binokuler, kit optik fisika, dan peralatan kimia standar Kemenag.",
      features: ["Peralatan praktikum lengkap", "Alat peraga anatomi & model atom", "Bimbingan riset KSM"],
      imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "fac-4",
      name: "Laboratorium Komputer & CBT Center",
      category: "Teknologi & Ujian",
      description: "Fasilitas komputer modern dengan koneksi LAN berkecepatan tinggi untuk ujian asesmen nasional dan pembelajaran digital.",
      features: ["40 unit komputer terhubung jaringan", "Server CBT tersertifikasi", "Koneksi internet fiber optik"],
      imageUrl: "https://images.unsplash.com/photo-1633545505446-586bf83717f0?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "fac-5",
      name: "Perpustakaan Khazanah Turats & Buku Modern",
      category: "Sumber Belajar",
      description: "Ribuan judul kitab kuning referensi mu'tabarah, tafsir, hadits, ensiklopedia sains, dan jurnal akademik.",
      features: ["Koleksi ribuan kitab rujukan", "Ruang baca berkarpet nyaman", "Area katalog digital"],
      imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "fac-6",
      name: "Sarana Olahraga Sunnah & Lapangan Terpadu",
      category: "Kebugaran & Ekstrakurikuler",
      description: "Fasilitas olahraga santri meliputi lintasan memanah standar, lapangan futsal, bola voli, dan bulu tangkis.",
      features: ["Area panahan jarak 20m & 30m", "Lapangan serbaguna cor semen halus", "Peralatan olahraga lengkap"],
      imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    },
  ],
  partners: [
    {
      id: "uim",
      name: "Univ. Islam Madinah",
      fullName: "Islamic University of Madinah",
      location: "Madinah Al-Munawwarah, Arab Saudi",
      category: "Timur Tengah",
      badge: "Beasiswa Penuh S1",
      description: "Jalur beasiswa resmi muqabalah jenjang sarjana ilmu syariah dan hadits nabawi.",
      accentColor: "#0A7A44",
      bgColor: "#E8F5E9",
      emblemText: "UIM",
      emblemType: "madinah",
    },
    {
      id: "azhar",
      name: "Universitas Al-Azhar",
      fullName: "Al-Azhar University Cairo",
      location: "Kairo, Mesir",
      category: "Timur Tengah",
      badge: "Rekomendasi Muadalah",
      description: "Afiliasi kurikulum turots dan rujukan beasiswa keislaman tertua di dunia.",
      accentColor: "#154E82",
      bgColor: "#EBF3FB",
      emblemText: "AZHAR",
      emblemType: "azhar",
    },
    {
      id: "ui",
      name: "Universitas Indonesia",
      fullName: "Universitas Indonesia (UI)",
      location: "Depok, Jawa Barat",
      category: "PTN Unggulan",
      badge: "Jalur Prestasi SNBP",
      description: "Persiapan tembus jurusan sains modern, kedokteran, dan ilmu sosial terapan.",
      accentColor: "#EAB308",
      bgColor: "#FEF9E7",
      emblemText: "UI",
      emblemType: "ui",
    },
    {
      id: "itb",
      name: "Institut Teknologi Bandung",
      fullName: "Institut Teknologi Bandung (ITB)",
      location: "Bandung, Jawa Barat",
      category: "PTN Unggulan",
      badge: "Jalur Sains & Olimpiade",
      description: "Bimbingan riset sains, olimpiade matematika, dan komputasi terpadu santri.",
      accentColor: "#0284C7",
      bgColor: "#E6F0FA",
      emblemText: "ITB",
      emblemType: "itb",
    },
    {
      id: "ugm",
      name: "Universitas Gadjah Mada",
      fullName: "Universitas Gadjah Mada (UGM)",
      location: "Yogyakarta, D.I. Yogyakarta",
      category: "PTN Unggulan",
      badge: "Bibit Unggul Tahfidz",
      description: "Peluang penelusuran bibit unggul berprestasi dan santri hafizh Al-Qur'an.",
      accentColor: "#1D4ED8",
      bgColor: "#EBF1F8",
      emblemText: "UGM",
      emblemType: "ugm",
    },
    {
      id: "lipia",
      name: "LIPIA Jakarta",
      fullName: "Lembaga Ilmu Pengetahuan Islam & Arab",
      location: "Jakarta Selatan, DKI Jakarta",
      category: "Timur Tengah",
      badge: "Cabang Univ. Riyadh",
      description: "Perkuliahan beasiswa bahasa Arab fush-ha dan syariah standar Timur Tengah.",
      accentColor: "#0F766E",
      bgColor: "#E8F3EE",
      emblemText: "LIPIA",
      emblemType: "lipia",
    },
    {
      id: "kemenag",
      name: "Kementerian Agama RI",
      fullName: "Kementerian Agama Republik Indonesia",
      location: "Jakarta & Kanwil Jambi",
      category: "Lembaga & Kedinasan",
      badge: "Pembina Kurikulum",
      description: "Penyelenggara kurikulum madrasah nasional terakreditasi dan evaluasi resmi.",
      accentColor: "#059669",
      bgColor: "#E6F4EC",
      emblemText: "KEMENAG",
      emblemType: "kemenag",
    },
    {
      id: "uin-jambi",
      name: "UIN STS Jambi",
      fullName: "UIN Sulthan Thaha Saifuddin Jambi",
      location: "Muaro Jambi, Jambi",
      category: "PTN Unggulan",
      badge: "Mitra Kampus Regional",
      description: "Kerjasama penguatan moderasi beragama, PPL kependidikan, dan riset madrasah.",
      accentColor: "#0D9488",
      bgColor: "#E7F3F6",
      emblemText: "UIN-J",
      emblemType: "uin",
    },
    {
      id: "uin-jkt",
      name: "UIN Syarif Hidayatullah",
      fullName: "UIN Syarif Hidayatullah Jakarta",
      location: "Ciputat, Tangerang Selatan",
      category: "PTN Unggulan",
      badge: "Integrasi Ilmu & Agama",
      description: "Kelanjutan studi dirasah islamiyah, sains teknologi, kedokteran, dan psikologi.",
      accentColor: "#15803D",
      bgColor: "#EAF2EF",
      emblemText: "UIN-JKT",
      emblemType: "uin",
    },
    {
      id: "undip",
      name: "Universitas Diponegoro",
      fullName: "Universitas Diponegoro (UNDIP)",
      location: "Semarang, Jawa Tengah",
      category: "PTN Unggulan",
      badge: "Jalur Hafizh Al-Qur'an",
      description: "Jalur khusus penerimaan santri hafizh Al-Qur'an 30 juz berprestasi nasional.",
      accentColor: "#0369A1",
      bgColor: "#E6EDF2",
      emblemText: "UNDIP",
      emblemType: "undip",
    },
    {
      id: "unpad",
      name: "Universitas Padjadjaran",
      fullName: "Universitas Padjadjaran (UNPAD)",
      location: "Jatinangor, Jawa Barat",
      category: "PTN Unggulan",
      badge: "Seleksi Mandiri Prestasi",
      description: "Pilihan utama alumni MA untuk fakultas kedokteran, sains, dan humaniora.",
      accentColor: "#B91C1C",
      bgColor: "#F9ECEC",
      emblemText: "UNPAD",
      emblemType: "unpad",
    },
    {
      id: "pesantren-mitra",
      name: "Jejaring Pesantren Salaf",
      fullName: "Jejaring Mudir & Asatidz Salafiyah",
      location: "Sumatera & Pulau Jawa",
      category: "Pesantren Mitra",
      badge: "Talaqqi Sanad Mutqin",
      description: "Kolaborasi muadalah kutubus sittah dan pengujian tasmi' akbar sanad tahfidz.",
      accentColor: "#047857",
      bgColor: "#F4F1EA",
      emblemText: "SANAD",
      emblemType: "pesantren",
    },
  ],
  extracurriculars: [
    {
      id: "ekskul-1",
      name: "Panahan Sunnah (Archery Club)",
      category: "Olahraga Sunnah",
      schedule: "Selasa & Sabtu Sore (16.00 - 17.30 WIB)",
      coach: "Ustadz Burhanuddin, S.Pd.I. (Pelatih Berlisensi FESPASI)",
      description: "Melatih ketenangan batin, fokus mata, dan kekuatan fisik santri sesuai sunnah Rasulullah shallallahu 'alaihi wa sallam.",
      achievements: [
        "Juara 1 Panahan Tradisional Antar-Pesantren Provinsi Jambi 2025",
        "Juara 2 Barebow Tingkat Pelajar se-Sumatera 2026",
      ],
      imageUrl: "https://images.unsplash.com/photo-1776847651772-9f036096cf89?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ekskul-2",
      name: "Bela Diri Thifan Po-Khan Santri",
      category: "Olahraga Sunnah",
      schedule: "Senin & Kamis Ba'da Ashar (16.00 - 17.15 WIB)",
      coach: "Pendekar Ustadz Rahmat Hidayat, M.Sc.",
      description: "Seni bela diri muslim kuno untuk perlindungan diri, kebugaran jasmani, ketahanan stamina, dan penempaan adab kesatria.",
      achievements: [
        "Penampilan Terbaik Peragaan Seni Bela Diri Santri se-Sarolangun",
        "Sertifikasi Kebugaran Santri Mandiri 2026",
      ],
      imageUrl: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ekskul-3",
      name: "Klub Riset Sains & Olimpiade KSM",
      category: "Akademik & Riset",
      schedule: "Rabu Sore & Bimbingan Malam Khusus",
      coach: "Ustadz Dr. Fathurrahman, M.Ed. & Tim Laboratorium Sains",
      description: "Wadah eksplorasi ilmiah bidang Matematika, Fisika, Biologi, dan Kimia terintegrasi nilai keislaman untuk persiapan KSM Kemenag.",
      achievements: [
        "Medali Perak Kompetisi Sains Madrasah (KSM) Nasional 2025",
        "Juara 1 Olimpiade Fisika Terpadu se-Provinsi Jambi 2026",
      ],
      imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ekskul-4",
      name: "Muhadharah Tiga Bahasa (Arab, Inggris, Indonesia)",
      category: "Bahasa & Dakwah",
      schedule: "Malam Ahad Ba'da Isya (Klub Khutbah & Orasi)",
      coach: "Ustadz Abdullah Al-Manshur, B.A. & Dewan Asatidz Lughah",
      description: "Pelatihan orasi publik, khutbah Jum'at, debat ilmiah, dan presentasi akademik dalam 3 bahasa untuk mencetak dai yang fasih dan berwawasan luas.",
      achievements: [
        "Juara 1 Lomba Pidato Bahasa Arab Festival Timur Tengah 2025",
        "Peringkat 3 English Public Speaking Championship 2026",
      ],
      imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ekskul-5",
      name: "Khat Kaligrafi Islam & Desain Media Dakwah",
      category: "Seni & Keterampilan",
      schedule: "Ahad Pagi (08.00 - 10.00 WIB)",
      coach: "Ustadz H. Muhammad Ridwan, Lc. & Instruktur Khat",
      description: "Pembelajaran kaidah khat naskhi, tsuluts, riq'ah, serta desain grafis digital untuk syiar dakwah tauhid yang indah dan profesional.",
      achievements: [
        "Karya Terbaik Pameran Kaligrafi Kontemporer Pesantren 2025",
        "Pengelola Buletin Dakwah Jum'at Ihya' As-Sunnah",
      ],
      imageUrl: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ekskul-6",
      name: "Kepanduan Pramuka Santri & Pecinta Alam",
      category: "Seni & Keterampilan",
      schedule: "Sabtu Pagi & Ekspedisi Semesteran",
      coach: "Ustadz Burhanuddin, S.Pd.I.",
      description: "Pendidikan kepemimpinan lapangan, baris-berbaris, pionering, pertolongan pertama gawat darurat, dan tadabbur alam ciptaan Allah.",
      achievements: [
        "Juara Umum Kemah Ukhuwah Santri Kabupaten Sarolangun 2025",
        "Pionering Terkreatif Tingkat Penegak Madrasah Aliyah",
      ],
      imageUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80",
    },
  ],
  studentStats: {
    totalStudents: 486,
    maleStudents: 274,
    femaleStudents: 212,
    totalClasses: 17,
    classDistribution: [
      { level: "Kelas X (Aliyah 1)", male: 96, female: 76, total: 172, classes: 6 },
      { level: "Kelas XI (Aliyah 2)", male: 92, female: 72, total: 164, classes: 6 },
      { level: "Kelas XII (Aliyah 3)", male: 86, female: 64, total: 150, classes: 5 },
    ],
    tahfidzAchievements: [
      { range: "30 Juz Mutqin Bersanad", count: 38, percentage: 8, description: "Tuntas tasmi' 30 juz sekali duduk dan lulus ujian sanad mutqin." },
      { range: "20 - 29 Juz", count: 86, percentage: 18, description: "Sedang menyelesaikan putaran akhir ziyadah dan muroja'ah intensif." },
      { range: "10 - 19 Juz", count: 184, percentage: 38, description: "Menguasai hafalan mutqin juz tengah dengan mutaba'ah harian." },
      { range: "5 - 9 Juz (Tahap Awal)", count: 178, percentage: 36, description: "Santri baru kelas X dan pemantapan tahsin kaidah makharijul huruf." },
    ],
    programDistribution: [
      { program: "Takhassus Tahfidz Al-Qur'an 30 Juz", count: 194, percentage: 40 },
      { program: "Reguler IPA Sains & Riset KSM", count: 170, percentage: 35 },
      { program: "Reguler IPS Keagamaan & Turats", count: 122, percentage: 25 },
    ],
    regionalDistribution: [
      { region: "Provinsi Jambi (Sarolangun, Merangin, Bungo, Kota Jambi)", percentage: 42, count: 204 },
      { region: "Provinsi Sumatera Selatan (Lubuklinggau, Musi Rawas, Palembang)", percentage: 26, count: 126 },
      { region: "Provinsi Riau (Pekanbaru, Kampar, Dumai)", percentage: 14, count: 68 },
      { region: "Provinsi Sumatera Barat (Padang, Solok, Dharmasraya)", percentage: 11, count: 54 },
      { region: "Provinsi Bengkulu, Lampung & Lainnya", percentage: 7, count: 34 },
    ],
  },
  gallery: [
    {
      id: "gal-1",
      title: "Halaqah Subuh Santri Penghafal Al-Qur'an",
      category: "Halaqah & Ibadah",
      imageUrl: "/images/hero-santri.jpg",
      caption: "Bimbingan setoran hafalan fardhiyah dan mutaba'ah harian bersama musyrif asrama.",
      date: "Oktober 2026",
    },
    {
      id: "gal-2",
      title: "Praktikum Sains di Laboratorium Terpadu",
      category: "Akademik & Sains",
      imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      caption: "Eksplorasi optik dan mikroskop elektron bersama pembina riset madrasah.",
      date: "September 2026",
    },
    {
      id: "gal-3",
      title: "Latihan Memanah dan Bela Diri Thifan",
      category: "Ekstrakurikuler",
      imageUrl: "https://images.unsplash.com/photo-1776847651772-9f036096cf89?auto=format&fit=crop&w=800&q=80",
      caption: "Olahraga sunnah untuk melatih konsentrasi, ketenangan emosional, dan kekuatan fisik.",
      date: "Oktober 2026",
    },
    {
      id: "gal-4",
      title: "Perpustakaan Khazanah Turats dan Digital Corner",
      category: "Fasilitas Kampus",
      imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
      caption: "Ruang baca yang tenang dilengkapi ribuan jilid kitab kuning dan jurnal akademik.",
      date: "Agustus 2026",
    },
  ],
  ppdbApplications: [
    {
      id: "ppdb-001",
      registrationNumber: "PPDB-2026-0148",
      fullName: "Muhammad Zaki Al-Fatih",
      nisn: "0098123456",
      gender: "Laki-laki",
      birthPlace: "Sarolangun",
      birthDate: "2010-05-14",
      originSchool: "MTs Negeri 1 Sarolangun",
      programChoice: "Takhassus Tahfidz Al-Qur'an",
      parentName: "H. Hendra Wijaya",
      parentPhone: "081274556677",
      address: "Jl. Lintas Sumatera Km. 09, Singkut, Sarolangun",
      status: "verified",
      adminNotes: "Berkas lengkap dan telah memenuhi syarat administrasi.",
      submittedAt: "2026-11-13 14:20",
      verifiedBy: "Wahyudin Hafiz, S.Pd",
    },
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
      adminNotes: "Foto scan Kartu Keluarga buram, mohon unggah ulang melalui formulir perbaikan.",
      submittedAt: "2026-11-10 09:30",
      verifiedBy: "Wahyudin Hafiz, S.Pd",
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
      adminNotes: "Lulus tes seleksi baca Al-Qur'an dan wawancara komitmen orang tua santri.",
      submittedAt: "2026-11-05 11:00",
      verifiedBy: "Ustadz H. Muhammad Ridwan",
    },
  ],
  feedbackMessages: [
    {
      id: "fb-1",
      name: "Bapak Hendra Wijaya",
      contact: "081278901234",
      subject: "Konsultasi Asrama & Halaqah Tahfidz",
      message: "Assalamu'alaikum, saya wali murid dari Muara Bungo ingin menanyakan syarat pendaftaran program takhassus tahfidz dan fasilitas asrama santri baru angkatan 2026/2027.",
      status: "replied",
      submittedAt: "17 Nov 2026, 08:30 WIB",
      replyMessage: "Wa'alaikumussalam Warahmatullah Bapak Hendra. Program takhassus tahfidz menerima santri mukim dengan target 30 juz bersanad. Berkas formulir dapat diisi langsung melalui portal PPDB kami. Kami nantikan kedatangan silaturahmi Bapak ke kampus madrasah.",
      repliedAt: "17 Nov 2026, 10:15 WIB",
      repliedBy: "Siti Aminah, S.Pd.",
    },
    {
      id: "fb-2",
      name: "Ibu Nurul Hidayati",
      contact: "nurul.hidayati@gmail.com",
      subject: "Jadwal Kunjungan Kampus & Survey Sarana",
      message: "Selamat pagi, apakah diperbolehkan bagi orang tua calon santri untuk survey lokasi asrama dan laboratorium sains pada hari Sabtu ini?",
      status: "unread",
      submittedAt: "18 Nov 2026, 14:10 WIB",
    },
    {
      id: "fb-3",
      name: "Rian Pratama",
      contact: "085266112233",
      subject: "Beasiswa Prestasi Tahfidz Al-Qur'an",
      message: "Assalamu'alaikum, apakah calon santri yang sudah hafal 5 juz memiliki jalur beasiswa khusus SPP di MA Ihya' As-Sunnah?",
      status: "unread",
      submittedAt: "19 Nov 2026, 07:45 WIB",
    },
  ],
  activityLogs: [
    {
      id: "log-1",
      timestamp: "14 Nov 2026, 10:15 WIB",
      userName: "Wahyudin Hafiz, S.Pd",
      userRole: "super_admin",
      action: "Memperbarui Pengaturan",
      target: "Hero & Teks Beranda",
      details: "Memperbarui headline utama dan pengumuman PPDB 2026/2027.",
    },
    {
      id: "log-2",
      timestamp: "13 Nov 2026, 15:30 WIB",
      userName: "Siti Aminah, S.Pd.",
      userRole: "admin",
      action: "Verifikasi Berkas",
      target: "PPDB-2026-0147",
      details: "Menyetujui kelengkapan berkas santri Aisyah Humaira Putri.",
    },
    {
      id: "log-3",
      timestamp: "12 Nov 2026, 09:20 WIB",
      userName: "Siti Aminah, S.Pd.",
      userRole: "admin",
      action: "Publikasi Artikel",
      target: "Warta Prestasi Santri",
      details: "Mempublikasikan artikel kelulusan beasiswa Universitas Islam Madinah.",
    },
  ],
  educationPillars: [
    {
      id: "tahfidz",
      num: "01",
      title: "Tahfidz Al-Qur'an 30 Juz dan Qira'at",
      subtitle: "Sanad Riwayat Mutqin & Tasmi' Akbar",
      description:
        "Program takhassus dan reguler dengan bimbingan musyrif bersanad. Santri dibimbing menghafal, menjaga mutaba'ah harian, serta diuji dalam tasmi' akbar sekali duduk setiap semester.",
      points: [
        "Metode Talaqqi bersanad riwayat Hafs 'an Ashim",
        "Target lulusan minimal 5 juz (reguler) hingga 30 juz (takhassus)",
        "Ujian Tasmi' terbuka di hadapan wali santri dan asatidz",
        "Pemberian sanad qira'at bagi santri yang mutqin dan teruji",
      ],
      imageUrl: "/images/hero-santri-halaqah.jpg",
      iconName: "book",
    },
    {
      id: "bahasa",
      num: "02",
      title: "Bahasa Arab dan Inggris Aktif",
      subtitle: "Komunikasi Sehari-hari di Lingkungan Asrama",
      description:
        "Penerapan bilingual system di asrama dan madrasah. Santri dilatih percakapan bahasa Arab fush-ha dan bahasa Inggris praktis untuk menunjang studi literatur internasional dan dakwah global.",
      points: [
        "Pekan disiplin bahasa resmi asrama (Yaumul Lughah)",
        "Kajian qawa'id nahwu dan sharaf secara aplikatif",
        "Latihan pidato (muhadharah) tiga bahasa: Arab, Inggris, Indonesia",
        "Persiapan tes kemampuan bahasa TOAFL dan TOEFL",
      ],
      imageUrl: "/images/prestasi-madinah.jpg",
      iconName: "languages",
    },
    {
      id: "turats",
      num: "03",
      title: "Kajian Kitab Turats dan Penempaan Adab",
      subtitle: "Aqidah Salaf, Fiqh, dan Tazkiyatun Nafs",
      description:
        "Santri mendalami warisan keilmuan ulama klasik melalui kajian kitab mu'tabarah. Pembelajaran menekankan adab penuntut ilmu, keikhlasan niat, dan akhlak mulia dalam muamalah sosial.",
      points: [
        "Kajian Kitab Tauhid, Aqidah Wasithiyyah, dan Ushul Tsalatsah",
        "Pendalaman Fiqh Ibadah dan Muamalah berlandaskan dalil shahih",
        "Kitab Adab Ta'lim wa Muta'allim dan Riyadhus Shalihin",
        "Halaqah tarbiyah ruhiyyah dan sholat berjama'ah tepat waktu",
      ],
      imageUrl: "/images/kajian-adab.jpg",
      iconName: "scroll",
    },
    {
      id: "sains",
      num: "04",
      title: "Olimpiade Sains dan Persiapan PTN / Luar Negeri",
      subtitle: "Integrasi Kurikulum Kemenag & Riset Terpadu",
      description:
        "Pembinaan bakat akademik modern santri pada bidang Matematika, Fisika, Biologi, Kimia, Ekonomi, dan Geografi. Dilengkapi laboratorium representatif untuk riset sains madrasah.",
      points: [
        "Klub Sains dan Pembinaan Khusus Kompetisi Sains Madrasah (KSM)",
        "Laboratorium Terpadu Komputer (CBT) dan IPA",
        "Bimbingan intensif persiapan SNBT, UTBK, dan tes perguruan tinggi kedinasan",
        "Program khusus persiapan muqabalah beasiswa Universitas Islam Madinah dan Mesir",
      ],
      imageUrl: "/images/gallery/lab-sains.jpg",
      iconName: "atom",
    },
  ],
};

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function ensureDirectoryExistence(filePath: string) {
  const dirname = path.dirname(filePath);
  if (!fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
}

export function getDatabase(): DatabaseSchema {
  try {
    ensureDirectoryExistence(DB_PATH);
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), "utf8");
      return defaultData;
    }
    let content = fs.readFileSync(DB_PATH, "utf8");
    if (content.charCodeAt(0) === 0xfeff) {
      content = content.slice(1);
    }
    const parsed = JSON.parse(content.trim()) as DatabaseSchema;
    
    // Auto-migrate missing fields without overwriting intentionally edited or emptied arrays
    let needsSave = false;
    if (!Array.isArray(parsed.dailySchedules)) {
      parsed.dailySchedules = defaultData.dailySchedules;
      needsSave = true;
    }
    if (!Array.isArray(parsed.alumniRecords)) {
      parsed.alumniRecords = defaultData.alumniRecords;
      needsSave = true;
    }
    if (!Array.isArray(parsed.facilities)) {
      parsed.facilities = defaultData.facilities;
      needsSave = true;
    }
    if (!Array.isArray(parsed.staff)) {
      parsed.staff = defaultData.staff;
      needsSave = true;
    }
    if (!Array.isArray(parsed.extracurriculars)) {
      parsed.extracurriculars = defaultData.extracurriculars;
      needsSave = true;
    } else {
      parsed.extracurriculars.forEach((e) => {
        if (!Array.isArray(e.achievements)) {
          const defaultMatch = defaultData.extracurriculars.find((d) => d.id === e.id);
          e.achievements = defaultMatch?.achievements || [];
          needsSave = true;
        }
      });
    }
    if (!parsed.studentStats) {
      parsed.studentStats = defaultData.studentStats;
      needsSave = true;
    }
    if (!parsed.settings.ppdb.formFields || parsed.settings.ppdb.formFields.length === 0) {
      parsed.settings.ppdb.formFields = defaultData.settings.ppdb.formFields;
      needsSave = true;
    }
    if (!Array.isArray(parsed.partners)) {
      parsed.partners = defaultData.partners;
      needsSave = true;
    }
    if (!Array.isArray(parsed.feedbackMessages)) {
      parsed.feedbackMessages = defaultData.feedbackMessages;
      needsSave = true;
    }
    if (!Array.isArray(parsed.educationPillars)) {
      parsed.educationPillars = defaultData.educationPillars;
      needsSave = true;
    }
    if (!parsed.settings.facilityMetrics) {
      parsed.settings.facilityMetrics = defaultData.settings.facilityMetrics;
      needsSave = true;
    }
    if (!parsed.settings.ppdb.formDesign) {
      parsed.settings.ppdb.formDesign = defaultData.settings.ppdb.formDesign;
      needsSave = true;
    }
    if (!parsed.settings.popupBanner) {
      parsed.settings.popupBanner = defaultData.settings.popupBanner;
      needsSave = true;
    }
    if (!parsed.settings.maps) {
      parsed.settings.maps = defaultData.settings.maps;
      needsSave = true;
    }
    if (needsSave) {
      saveDatabase(parsed);
    }
    return parsed;
  } catch (err) {
    console.error("Error reading database, falling back to defaults:", err);
    return defaultData;
  }
}

export function saveDatabase(data: DatabaseSchema): boolean {
  try {
    ensureDirectoryExistence(DB_PATH);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");

    // Asynchronously synchronize changes into PostgreSQL if available
    if (process.env.DATABASE_URL) {
      syncToPostgres(data).catch((err) => {
        console.warn("[PostgreSQL] Background sync failed:", err?.message || err);
      });
    }

    return true;
  } catch (err) {
    console.error("Error saving database:", err);
    return false;
  }
}

/**
 * Synchronizes local JSON file from remote PostgreSQL database if connected.
 */
export async function syncDatabaseFromPostgres(): Promise<boolean> {
  try {
    const remoteData = await loadFromPostgres();
    if (remoteData) {
      ensureDirectoryExistence(DB_PATH);
      fs.writeFileSync(DB_PATH, JSON.stringify(remoteData, null, 2), "utf8");
      console.log("[Database Sync] Berhasil menyinkronkan data langsung dari database server PostgreSQL!");
      return true;
    }
    return false;
  } catch (err: any) {
    console.error("[Database Sync] Gagal sinkronisasi dari PostgreSQL:", err?.message || err);
    return false;
  }
}

export const ADMIN_ACCOUNTS: Record<string, { pass: string; user: AdminUser }> = {
  "superadmin@maihya.sch.id": {
    pass: "super123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "superadmin@maihya.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "superadmin@maihyaassunnah.sch.id": {
    pass: "super123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "superadmin@maihyaassunnah.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "superadmin": {
    pass: "super123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "superadmin@maihya.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "wahyudin": {
    pass: "super123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "wahyudinhafiz@maihya.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "wahyudinhafiz": {
    pass: "super123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "wahyudinhafiz@maihya.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "wahyudinhafiz@maihya.sch.id": {
    pass: "super123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "wahyudinhafiz@maihya.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "admin@maihyaassunnah.sch.id": {
    pass: "admin123",
    user: {
      id: "usr-1",
      name: "Wahyudin Hafiz, S.Pd",
      email: "admin@maihyaassunnah.sch.id",
      role: "super_admin",
      avatar: "/images/staff/wahyudin.jpg",
      title: "Kepala IT & Super Administrator",
    },
  },
  "admin@maihya.sch.id": {
    pass: "admin123",
    user: {
      id: "usr-2",
      name: "Siti Aminah, S.Pd.",
      email: "admin@maihya.sch.id",
      role: "admin",
      avatar: "/images/staff/aminah.jpg",
      title: "Staf Humas & Operator Konten (Admin)",
    },
  },
  "admin": {
    pass: "admin123",
    user: {
      id: "usr-2",
      name: "Siti Aminah, S.Pd.",
      email: "admin@maihya.sch.id",
      role: "admin",
      avatar: "/images/staff/aminah.jpg",
      title: "Staf Humas & Operator Konten (Admin)",
    },
  },
};
