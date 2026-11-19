-- Database Schema and Initial Data for MA Ihya' As-Sunnah Singkut
-- Generated on 2026-11-19T03:58:31.702Z

-- 1. Site Settings
CREATE TABLE IF NOT EXISTS site_settings (
    id VARCHAR(50) PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Student Statistics
CREATE TABLE IF NOT EXISTS student_stats (
    id VARCHAR(50) PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. PPDB Applications
CREATE TABLE IF NOT EXISTS ppdb_applications (
    id VARCHAR(100) PRIMARY KEY,
    registration_number VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    nisn VARCHAR(50),
    gender VARCHAR(20),
    birth_place VARCHAR(100),
    birth_date VARCHAR(50),
    origin_school VARCHAR(255),
    program_choice VARCHAR(100),
    parent_name VARCHAR(255),
    parent_phone VARCHAR(50),
    address TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    admin_notes TEXT,
    submitted_at VARCHAR(100),
    verified_by VARCHAR(100),
    custom_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Posts / News / Articles
CREATE TABLE IF NOT EXISTS posts (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100),
    excerpt TEXT,
    content TEXT,
    media_type VARCHAR(50) DEFAULT 'image',
    thumbnail_url TEXT,
    video_url TEXT,
    author VARCHAR(100),
    status VARCHAR(50) DEFAULT 'published',
    is_featured BOOLEAN DEFAULT FALSE,
    published_at VARCHAR(100),
    read_time VARCHAR(50),
    views INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Staff & Teachers
CREATE TABLE IF NOT EXISTS staff (
    id VARCHAR(100) PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    nip_nuptk VARCHAR(50),
    position VARCHAR(255),
    department VARCHAR(100),
    subject_taught VARCHAR(255),
    education VARCHAR(255),
    photo_url TEXT,
    sort_order INTEGER DEFAULT 0
);

-- 6. Facilities
CREATE TABLE IF NOT EXISTS facilities (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    capacity VARCHAR(100),
    description TEXT,
    features JSONB,
    image_url TEXT
);

-- 7. Extracurriculars
CREATE TABLE IF NOT EXISTS extracurriculars (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    schedule VARCHAR(100),
    coach VARCHAR(100),
    description TEXT,
    achievements JSONB,
    image_url TEXT
);

-- 8. Alumni Records
CREATE TABLE IF NOT EXISTS alumni_records (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    graduation_year VARCHAR(50),
    origin_city VARCHAR(100),
    destination VARCHAR(255),
    faculty VARCHAR(255),
    memorization VARCHAR(100),
    category VARCHAR(100),
    photo_url TEXT
);

-- 9. Daily Schedules
CREATE TABLE IF NOT EXISTS daily_schedules (
    id VARCHAR(100) PRIMARY KEY,
    time_range VARCHAR(50),
    activity VARCHAR(255),
    category VARCHAR(100),
    description TEXT,
    location VARCHAR(100)
);

-- 10. Gallery Items
CREATE TABLE IF NOT EXISTS gallery_items (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255),
    category VARCHAR(100),
    image_url TEXT,
    caption TEXT,
    date VARCHAR(50)
);

-- 11. Agendas / Academic Calendar
CREATE TABLE IF NOT EXISTS agendas (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255),
    date VARCHAR(50),
    time VARCHAR(50),
    location VARCHAR(255),
    description TEXT,
    category VARCHAR(100)
);

-- 12. Partners
CREATE TABLE IF NOT EXISTS partners (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255),
    category VARCHAR(100),
    logo_url TEXT,
    website_url TEXT,
    description TEXT
);

-- 13. Feedback Messages
CREATE TABLE IF NOT EXISTS feedback_messages (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255),
    contact VARCHAR(100),
    subject VARCHAR(255),
    message TEXT,
    status VARCHAR(50) DEFAULT 'unread',
    submitted_at VARCHAR(100),
    reply_message TEXT,
    replied_at VARCHAR(100),
    replied_by VARCHAR(100)
);

-- 14. Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
    id VARCHAR(100) PRIMARY KEY,
    timestamp VARCHAR(100),
    user_name VARCHAR(100),
    user_role VARCHAR(50),
    action VARCHAR(100),
    target VARCHAR(100),
    details TEXT
);

-- SEED DATA

-- Seed Settings
INSERT INTO site_settings (id, data) VALUES ('main', '{"logoUrl":"/uploads/logo_ma_full.png","eyebrowText":"AKREDITASI B â€¢ MADRASAH ALIYAH BERBASIS PESANTREN","heroHeadline":"Membentuk Generasi Faqih Fiddin dan Unggul dalam Sains Modern","heroDescription":"MA Ihya'' As-Sunnah Singkut memadukan kurikulum nasional Kementerian Agama dengan pembinaan adab Islami, tahfidz Al-Qur''an bersanad, dan kemahiran bahasa Arab-Inggris aktif di Singkut, Kabupaten Sarolangun, Jambi.","heroImageCaption":"Dokumentasi halaqah tahfidz Al-Qur''an pagi santri di Masjid Kampus MA Ihya'' As-Sunnah Singkut","heroImageUrl":"/uploads/1795057260581-whatsapp_image_2026-11-19_at_9.jpeg","heroSliderInterval":5,"heroSlider":[{"caption":"Dokumentasi halaqah tahfidz Al-Qur''an pagi santri di Masjid Kampus MA Ihya'' As-Sunnah Singkut","title":"Mushaf Tahfidz Al-Qur''an","id":"slide-1","imageUrl":"/uploads/1795057260581-whatsapp_image_2026-11-19_at_9.jpeg"},{"caption":"Suasana santri menyimak setoran hafalan Al-Qur''an bersama asatidz di halaqah masjid madrasah","title":"Halaqah Qur''an Bersanad","id":"slide-2","imageUrl":"/uploads/1795053107224-chatgpt_image_29_sep_2026__08_.png"},{"caption":"Eksplorasi sains modern dan praktikum biologi serta fisika terpadu di laboratorium madrasah","title":"Praktikum Sains & Riset KSM","id":"slide-3","imageUrl":"/uploads/1794876680963-syawal.jpeg"},{"caption":"Pembiasaan adab islami dan pengkajian kitab turats ulama salaf dalam kehidupan asrama 24 jam","title":"Pembinaan Adab & Turats","id":"slide-4","imageUrl":"/uploads/1794876695564-ezza.jpeg"}],"mudirQuote":"Pendidikan sejati tidak sekadar mencetak lulusan yang cerdas secara kognitif, melainkan menanamkan akidah yang lurus, adab mulia sebelum ilmu, serta kesiapan mental menghadapi tantangan zaman.","mudirName":"Ustadz H. Muhammad Ridwan, Lc., M.Pd.","mudirTitle":"Kepala MA Ihya'' As-Sunnah Singkut","mudirPhotoUrl":"/uploads/1794876958901-feri__2_.png","stats":{"santriCount":"480+","santriLabel":"Santri Mukim & Mandiri","teacherCount":"38","teacherLabel":"Asatidz & Guru Tersertifikasi","tahfidzTarget":"30 Juz","tahfidzLabel":"Target Program Takhassus","gradRate":"94%","gradLabel":"Lulusan Tembus PTN & Timur Tengah"},"contact":{"address":"Jl. Poros Singkut No. 04, Desa Bukit Tigo, Kec. Singkut, Kab. Sarolangun, Jambi 37482","phone":"+62 743 21980","whatsapp":"+62 822 8941 7733","email":"info@maihyaassunnah.sch.id","mapsEmbedUrl":"https://maps.google.com/?q=Singkut+Sarolangun+Jambi","operationalHours":"Senin - Sabtu: 07.30 - 15.30 WIB"},"ppdb":{"academicYear":"2026/2027","currentWave":"Gelombang 1 (Jalur Prestasi & Reguler)","status":"Buka","startDate":"1 November 2026","endDate":"31 Januari 2027","registrationFee":"Rp 250.000","quota":120,"infoNotice":"Pendaftaran Santri Baru TA 2026/2027 Resmi Dibuka. Kuota asrama putra dan putri terbatas.","formFields":[{"id":"field_kk","label":"Upload Scan / Foto Kartu Keluarga (KK)","type":"file","helperText":"Format PDF atau Foto JPG/PNG, ukuran maksimal 5 MB","required":true,"allowedFileTypes":"both","maxFileSizeMb":5,"order":1},{"id":"field_ijazah","label":"Upload Scan / Foto Ijazah atau Surat Keterangan Lulus (SKL)","type":"file","helperText":"Format PDF atau Foto JPG/PNG, ukuran maksimal 5 MB","required":false,"allowedFileTypes":"both","maxFileSizeMb":5,"order":2},{"id":"field_ukuran_seragam","label":"Ukuran Seragam Santri","type":"select","required":true,"options":["S","M","L","XL","XXL"],"helperText":"Pilih ukuran seragam harian dan jubah/gamis santri","order":3},{"id":"field_riwayat_tahfidz","label":"Riwayat Hafalan Al-Qur''an Sebelumnya","type":"radio","required":true,"options":["Belum Ada / Masih Juz Amma","1 - 2 Juz Mutqin","3 - 5 Juz Mutqin","Lebih dari 5 Juz"],"order":4},{"id":"field_catatan_kesehatan","label":"Riwayat Penyakit Khusus / Catatan Tambahan Santri","type":"textarea","placeholder":"Tuliskan alergi makanan, obat khusus, atau catatan kesehatan santri bila ada...","required":false,"order":5}],"formDesign":{"formTitle":"Formulir Pendaftaran Calon Santri Baru","formSubtitle":"Silakan lengkapi biodata, pilihan program peminatan, dan unggah berkas persyaratan resmi calon santri.","backgroundColor":"#FAF9F6","cardBorderColor":"#E5E2DC","textColorTheme":"auto","submitButtonText":"Kirim Formulir Pendaftaran Santri Baru","submitButtonColor":"#0F3D2E","noticeText":"Pastikan nomor WhatsApp orang tua/wali aktif untuk menerima konfirmasi jadwal tes wawancara dan tes baca Al-Qur''an."}},"runningText":{"enabled":true,"label":"Info Terkini","content":"Pendaftaran Santri Baru TA 2026/2027 Resmi Dibuka. Kuota asrama putra dan putri terbatas. Segera daftarkan putra-putri Anda melalui portal PPDB online madrasah.","speed":"normal"},"theme":{"preset":"navy","primaryColor":"#153E75","primaryDarkColor":"#0D274C","accentColor":"#D4AF37","defaultMode":"dark"},"academicCalendar":{"academicYear":"2026/2027","activeSemester":"Ganjil","description":"Kalender Akademik resmi MA Ihya'' As-Sunnah Singkut Tahun Ajaran 2026/2027.","pdfDownloadUrl":"/docs/kalender-akademik-ma-ihya-2026-2027.pdf","pdfFileName":"Kalender_Akademik_MA_Ihya_As-Sunnah_2026_2027.pdf","notice":"Jadwal dapat mengalami penyesuaian mengikuti kalender pendidikan resmi Kanwil Kemenag Jambi."},"facilityMetrics":{"areaLabel":"Luas Area Terpadu","areaValue":"2.4 Hektar","areaDesc":"Kawasan hijau asri & kondusif","mosqueLabel":"Kapasitas Masjid","mosqueValue":"1.000 Jamaah","mosqueDesc":"Masjid Jami dua lantai","dormLabel":"Daya Tampung Asrama","dormValue":"480 Santri","dormDesc":"Kamar tidur bertingkat & lemari","labLabel":"Laboratorium & CBT","labValue":"100% Siap","labDesc":"Lab sains dan komputer terstandar"}}'::jsonb) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data;

-- Seed Student Stats
INSERT INTO student_stats (id, data) VALUES ('main', '{"totalStudents":486,"maleStudents":274,"femaleStudents":212,"totalClasses":17,"classDistribution":[{"level":"Kelas X (Aliyah 1)","male":96,"female":76,"total":172,"classes":6},{"level":"Kelas XI (Aliyah 2)","male":92,"female":72,"total":164,"classes":6},{"level":"Kelas XII (Aliyah 3)","male":86,"female":64,"total":150,"classes":5}],"tahfidzAchievements":[{"range":"30 Juz Mutqin Bersanad","count":38,"percentage":8,"description":"Tuntas tasmi'' 30 juz sekali duduk dan lulus ujian sanad mutqin."},{"range":"20 - 29 Juz","count":86,"percentage":18,"description":"Sedang menyelesaikan putaran akhir ziyadah dan muroja''ah intensif."},{"range":"10 - 19 Juz","count":184,"percentage":38,"description":"Menguasai hafalan mutqin juz tengah dengan mutaba''ah harian."},{"range":"5 - 9 Juz (Tahap Awal)","count":178,"percentage":36,"description":"Santri baru kelas X dan pemantapan tahsin kaidah makharijul huruf."}],"programDistribution":[{"program":"Takhassus Tahfidz Al-Qur''an 30 Juz","count":194,"percentage":40},{"program":"Reguler IPA Sains & Riset KSM","count":170,"percentage":35},{"program":"Reguler IPS Keagamaan & Turats","count":122,"percentage":25}],"regionalDistribution":[{"region":"Provinsi Jambi (Sarolangun, Merangin, Bungo, Kota Jambi)","percentage":42,"count":204},{"region":"Provinsi Sumatera Selatan (Lubuklinggau, Musi Rawas, Palembang)","percentage":26,"count":126},{"region":"Provinsi Riau (Pekanbaru, Kampar, Dumai)","percentage":14,"count":68},{"region":"Provinsi Sumatera Barat (Padang, Solok, Dharmasraya)","percentage":11,"count":54},{"region":"Provinsi Bengkulu, Lampung & Lainnya","percentage":7,"count":34}]}'::jsonb) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data;

-- Seed PPDB Applications
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794801140245', 'PPDB-2026-0017', 'Fatih Rabbani', '4801140239', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 03:52', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794799003076', 'PPDB-2026-0016', 'Fatih Rabbani', '4799003069', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 03:16', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794798447148', 'PPDB-2026-0015', 'Wahyudin Hafiz', '2323232322', 'Laki-laki', 'dasasd', '1122-12-31', 'sdadsad', 'Takhassus Tahfidz Al-Qur''an', 'sdaas', '322131231232', 'dasdsdasd', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 03:07', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794793885965', 'PPDB-2026-0014', 'Fatih Rabbani', '4793885962', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:51', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794793841886', 'PPDB-2026-0013', 'Fatih Rabbani', '4793841879', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:50', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794793252287', 'PPDB-2026-0012', 'Fatih Rabbani', '4793252281', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:40', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794792965294', 'PPDB-2026-0011', 'Fatih Rabbani', '4792965288', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:36', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794791993094', 'PPDB-2026-0010', 'Fatih Rabbani', '4791993089', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:19', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794791492913', 'PPDB-2026-0009', 'Fatih Rabbani', '4791492907', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:11', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794791115409', 'PPDB-2026-0008', 'Fatih Rabbani', '4791115403', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-16 01:05', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794632706586', 'PPDB-2026-0007', 'Fatih Rabbani', '4632706581', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-14 05:05', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794632141827', 'PPDB-2026-0006', 'Fatih Rabbani', '4632141821', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-14 04:55', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-1794632087582', 'PPDB-2026-0005', 'Fatih Rabbani', '4632087574', 'Laki-laki', 'Singkut', '2010-08-17', 'MTs Darussalam Singkut', 'Takhassus Tahfidz Al-Qur''an', 'H. Abdullah', '081234567890', 'Desa Bukit Tigo, Singkut, Sarolangun', 'pending', 'Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.', '2026-11-14 04:54', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-001', 'PPDB-2026-0148', 'Muhammad Zaki Al-Fatih', '0098123456', 'Laki-laki', 'Sarolangun', '2010-05-14', 'MTs Negeri 1 Sarolangun', 'Takhassus Tahfidz Al-Qur''an', 'H. Hendra Wijaya', '081274556677', 'Jl. Lintas Sumatera Km. 09, Singkut, Sarolangun', 'verified', 'Berkas telah diverifikasi lengkap dan sah.', '2026-11-13 14:20', 'Ust. Ahmad Fauzi', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-002', 'PPDB-2026-0147', 'Aisyah Humaira Putri', '0097654321', 'Perempuan', 'Bangko, Merangin', '2010-09-22', 'SMP Islam Terpadu Merangin', 'Reguler IPA Sains', 'Drs. Bambang Irawan', '081399881122', 'Jl. Sudirman No. 45, Bangko, Merangin', 'verified', 'Berkas lengkap dan telah memenuhi syarat administrasi.', '2026-11-12 10:15', 'Siti Aminah, S.Pd.', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-003', 'PPDB-2026-0146', 'Salman Al-Ghazali', '0091122334', 'Laki-laki', 'Lubuklinggau', '2010-03-10', 'MTs Pondok Pesantren Ar-Risalah', 'Takhassus Tahfidz Al-Qur''an', 'Ahmad Suhaimi', '085266778899', 'Jl. Yos Sudarso, Lubuklinggau Timur', 'revision_needed', 'Foto scan Kartu Keluarga buram, mohon unggah ulang melalui formulir perbaikan.', '2026-11-10 09:30', 'Ustadz Ahmad Fauzi', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES ('ppdb-004', 'PPDB-2026-0145', 'Fatimah Az-Zahra', '0094455667', 'Perempuan', 'Jambi', '2010-01-05', 'MTs Nurul Iman Jambi', 'Reguler IPS Keagamaan', 'Dr. Irwan Setiawan', '08117412345', 'Jl. Kolonel Abunjani No. 12, Kota Jambi', 'accepted', 'Lulus tes seleksi baca Al-Qur''an dan wawancara komitmen orang tua santri.', '2026-11-05 11:00', 'Ustadz H. Muhammad Ridwan', NULL)
ON CONFLICT (id) DO NOTHING;

-- Seed Posts
INSERT INTO posts (id, title, slug, category, excerpt, content, media_type, thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views)
VALUES ('post-1', 'Santri MA Ihya'' As-Sunnah Singkut Lolos Seleksi Beasiswa Universitas Islam Madinah', 'santri-ma-ihya-as-sunnah-singkut-lolos-seleksi-beasiswa-universitas-islam-madinah', 'Prestasi Santri', 'Dua orang santri angkatan ke-8 berhasil menyelesaikan tes muqabalah dan meraih beasiswa penuh jenjang sarjana di Madinah Al-Munawwarah.', 'Alhamdulillah, kabar membanggakan datang dari santri MA Ihya'' As-Sunnah Singkut. Ananda M. Farhan Az-Zuhri dan Salman Al-Farisi berhasil lulus seleksi berkas dan muqabalah beasiswa di Universitas Islam Madinah, Arab Saudi untuk tahun akademik mendatang. Keberhasilan ini merupakan buah ketekunan dalam hafalan Al-Qur''an, penguasaan kitab kuning, serta kemampuan berbicara bahasa Arab fush-ha aktif yang dibina secara intensif di asrama madrasah.', 'image', '/uploads/1794889121901-_dsc6581.jpg', NULL, 'Humas & Publikasi MA', 'published', TRUE, '12 November 2026', '3 menit', 482)
ON CONFLICT (id) DO NOTHING;
INSERT INTO posts (id, title, slug, category, excerpt, content, media_type, thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views)
VALUES ('post-video-1', 'Video Dokumentasi: Suasana Halaqah Tahfidz dan Pembelajaran Sains Santri', 'video-dokumentasi-halaqah-dan-sains-santri', 'Berita', 'Simak rekaman video dokumentasi kegiatan fardhiyah tahfidz subuh, qira''at Al-Qur''an, dan praktikum sains santri di laboratorium.', 'Video ini merangkum keseharian santri MA Ihya'' As-Sunnah Singkut mulai dari halaqah Al-Qur''an bakda Subuh, kajian kitab kuning bersama asatidz, hingga pembelajaran riset terpadu di laboratorium sains.', 'video', 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Tim Media & Kreatif Santri', 'published', FALSE, '14 November 2026', 'Video 4 menit', 520)
ON CONFLICT (id) DO NOTHING;
INSERT INTO posts (id, title, slug, category, excerpt, content, media_type, thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views)
VALUES ('post-2', 'Jadwal Pelaksanaan Penilaian Akhir Semester (PAS) Ganjil Tahun Ajaran 2026/2027', 'jadwal-penilaian-akhir-semester-ganjil-2026', 'Pengumuman Resmi', 'Informasi teknis dan tata tertib PAS Ganjil untuk mata pelajaran Diniyah Pesantren dan Kurikulum Nasional Kemenag.', 'Diberitahukan kepada seluruh santriwan, santriwati, dan wali santri MA Ihya'' As-Sunnah Singkut bahwa Penilaian Akhir Semester (PAS) Ganjil akan diselenggarakan mulai tanggal 1 hingga 12 Desember 2026. Ujian terbagi menjadi dua sesi utama, yaitu Ujian Syafahi (Lisan Bahasa Arab & Inggris) dan Ujian Tahriri (Tulis). Seluruh santri diwajibkan menyelesaikan administrasi pendidikan sebelum tanggal 25 November 2026.', 'image', 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80', NULL, 'Bagian Akademik & Kurikulum', 'published', FALSE, '8 November 2026', '4 menit', 315)
ON CONFLICT (id) DO NOTHING;
INSERT INTO posts (id, title, slug, category, excerpt, content, media_type, thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views)
VALUES ('post-3', 'Urgensi Menjaga Adab Sebelum Menuntut Ilmu di Era Disrupsi Digital', 'urgensi-adab-sebelum-menuntut-ilmu-era-digital', 'Kajian & Artikel', 'Refleksi nasihat para ulama salaf tentang pentingnya tazkiyatun nafs dan ketundukan hati di hadapan guru dan kalam ilahi.', 'Imam Malik rahimahullah berpesan kepada seorang pemuda Quraisy: ''Pelajarilah adab sebelum engkau mempelajari suatu ilmu.'' Nasihat abadi ini menjadi pijakan utama MA Ihya'' As-Sunnah Singkut dalam membimbing santri. Di tengah derasnya arus digital, kecerdasan tanpa ketawadukan hanya melahirkan kesombongan intelektual. Madrasah menempatkan adab talaqqi dan penghormatan terhadap asatidz di atas segalanya.', 'image', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80', NULL, 'Ustadz H. Muhammad Ridwan, Lc., M.Pd.', 'published', FALSE, '3 November 2026', '5 menit', 620)
ON CONFLICT (id) DO NOTHING;
INSERT INTO posts (id, title, slug, category, excerpt, content, media_type, thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views)
VALUES ('post-4', 'Kontingen Sains MA Ihya'' As-Sunnah Raih Juara 1 KSM Fisika Terintegrasi Tingkat Kabupaten', 'juara-1-ksm-fisika-terintegrasi-kabupaten', 'Prestasi Santri', 'Prestasi gemilang ditorehkan ananda Aisyah Humaira dalam Kompetisi Sains Madrasah (KSM) Kementerian Agama.', 'Dalam ajang Kompetisi Sains Madrasah tingkat Kabupaten Sarolangun, perwakilan MA Ihya'' As-Sunnah Singkut berhasil mengamankan peringkat pertama pada cabang Fisika Terintegrasi. Prestasi ini membuktikan bahwa santri pesantren tidak hanya mahir membaca kitab turats, melainkan juga tangguh dan kompetitif dalam disiplin ilmu sains modern.', 'image', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80', NULL, 'Pembina Olimpiade Sains', 'published', FALSE, '28 Oktober 2026', '3 menit', 290)
ON CONFLICT (id) DO NOTHING;

-- Seed Staff
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-1', 'Ustadz H. Muhammad Ridwan, Lc., M.Pd.', '198104122010011008', 'Kepala Madrasah Aliyah', 'Pimpinan', 'Ushul Fiqh & Balaghah', 'S1 Universitas Al-Azhar Kairo, S2 Manajemen Pendidikan Islam', '/images/staff/ridwan.jpg', 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-2', 'Ustadz Ahmad Fauzi, S.Pd.I., M.Ag.', '198509202012011012', 'Wakil Kepala Bidang Kurikulum', 'Pimpinan', 'Tafsir & Hadits Ahkam', 'S1 UIN STS Jambi, S2 Ilmu Al-Qur''an & Tafsir', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-3', 'Ustadz Abdullah Hafizh, Al-Hafizh', '201802151003', 'Koordinator Program Takhassus Tahfidz', 'Dewan Asatidz', 'Tahsin, Tahfidz 30 Juz & Qira''at', 'Sanad Mutqin Qira''at Ashim Riwayah Hafs', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-4', 'Ustadzah Siti Aminah, S.Si., M.Pd.', '199003182015022004', 'Ketua Laboratorium Sains & Guru Fisika', 'Dewan Asatidz', 'Fisika & Riset Sains Madrasah', 'S1 Fisika Universitas Andalas, S2 Pendidikan Sains', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80', 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-5', 'Ustadz Burhanuddin, S.Pd.I.', '198811052014011006', 'Wakil Kepala Bidang Kesiswaan', 'Pimpinan', 'Bahasa Arab & Nahwu Sharaf', 'S1 Pendidikan Bahasa Arab Ma''had Abu Bakar Solo', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80', 5)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-6', 'Ustadz Dr. Fathurrahman, M.Ed.', '198402112011011015', 'Koordinator Program Bahasa Asing & Bimbingan PTN', 'Dewan Asatidz', 'Bahasa Inggris Akademik & TOEFL Preparation', 'S1 UIN Jakarta, S2 & S3 Educational Leadership Curtin University', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', 6)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-7', 'Ustadzah Nurul Hidayah, S.Pd., Al-Hafizhah', '201905202008', 'Pengasuh Asrama Putri & Musyrifah Tahfidz', 'Dewan Asatidz', 'Tahfidz Al-Qur''an & Fiqh An-Nisa', 'Sanad Mutqin 30 Juz Pesantren Tahfidz Solo, S1 PAI', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80', 7)
ON CONFLICT (id) DO NOTHING;
INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES ('staff-8', 'Ustadz Rahmat Hidayat, M.Sc.', '199208142016011009', 'Pembina Olimpiade Matematika & Sains Terpadu', 'Dewan Asatidz', 'Matematika Peminatan & Kalkulus Dasar', 'S1 Matematika Universitas Gadjah Mada, S2 Matematika Terapan ITB', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', 8)
ON CONFLICT (id) DO NOTHING;

-- Seed Facilities
INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES ('fac-1', 'Masjid Jami'' Pesantren', 'Ibadah', '1.000 Santri & Jamaah', 'Pusat pembinaan ruhiyah santri, sholat berjamaah 5 waktu, halaqah tahfidz Al-Qur''an, dan kajian ba''da maghrib berkapasitas 1.000 jamaah.', '["Kapasitas 1.000 Jama''ah","Selasar halaqah tahfidz Al-Qur''an","Sound system akustik & pendingin sejuk"]'::jsonb, '/uploads/1795053606814-img-20211022-wa0094.jpg')
ON CONFLICT (id) DO NOTHING;
INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES ('fac-2', 'Gedung Asrama Putra & Putri Representatif', 'Hunian', '480 Santri Mukim', 'Kompleks asrama terpisah secara total dengan pengawasan musyrif 24 jam, kamar mandi bersih, ventilasi alami, dan ranjang bertingkat kokoh.', '["Ranjang susun kokoh & kasur berkualitas","Loker/lemari pribadi tiap santri","Pengawasan musyrif asrama 24 jam"]'::jsonb, 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES ('fac-3', 'Laboratorium Sains Terpadu (Fisika, Biologi, Kimia)', 'Akademik', '36 Siswa per Sesi', 'Fasilitas praktikum eksperimen sains modern dilengkapi mikroskop binokuler, alat peraga optik, gelas ukur, dan bahan uji standar olimpiade KSM.', '["Mikroskop binokuler laboratorium","Peralatan uji fisika, kimia & biologi","Standar riset sains KSM Kemenag"]'::jsonb, 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES ('fac-4', 'Laboratorium Komputer & CBT Center', 'Teknologi', '40 Unit PC Terkoneksi', 'Ruang berpendingin udara (AC) dengan 40 unit PC desktop terkoneksi LAN gigabit dan server lokal berkecepatan tinggi untuk Asesmen Madrasah CBT.', '["40 unit PC desktop performa tinggi","Jaringan LAN gigabit & UPS server lokal","Sistem Asesmen Madrasah CBT"]'::jsonb, 'https://images.unsplash.com/photo-1633545505446-586bf83717f0?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES ('fac-5', 'Perpustakaan Khazanah Turats & Buku Modern', 'Literasi', 'Koleksi 4.500+ Judul', 'Koleksi ribuan jilid kitab kuning mu''tabar, tafsir, hadits, ensiklopedia sains, dan literatur dwibahasa Arab-Inggris dalam suasana hening.', '["Koleksi ribuan kitab kuning mu''tabar","Literatur sains modern & ensiklopedia","Katalog digital & ruang baca tenang"]'::jsonb, 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES ('fac-6', 'Sarana Olahraga Sunnah & Lapangan Terpadu', 'Olahraga', 'Area 2.400 mÂ²', 'Area olahraga luas mencakup line panahan sunnah standar perpani, matras bela diri thifan, lapangan futsal, voli, dan bulutangkis santri.', '["Line panahan sunnah standar Perpani","Matras bela diri thifan po karon","Lapangan futsal, voli & bulutangkis"]'::jsonb, 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;

-- Seed Extracurriculars
INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES ('ekskul-1', 'Panahan Sunnah (Archery Club)', 'Olahraga Sunnah', 'Selasa & Sabtu, 16.30 - 17.45 WIB', 'Ustadz Salman Al-Farisi (Pelatih Panahan Berlisensi)', 'Melatih konsentrasi, ketenangan batin, kepekaan fokus, dan menghidupkan sunnah Rasulullah shallallahu ''alaihi wa sallam dengan standar recurve & barebow.', '["Juara 1 Panahan Tradisional Antar-Pesantren Provinsi Jambi 2025","Juara 2 Barebow Tingkat Pelajar se-Sumatera 2026"]'::jsonb, '/uploads/1794889037039-576014290_18061586717623721_29.jpg')
ON CONFLICT (id) DO NOTHING;
INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES ('ekskul-2', 'Bela Diri Thifan Po-Khan Santri', 'Bela Diri Islami', 'Senin & Kamis, 16.30 - 17.45 WIB', 'Pendekar Thifan Abu Yahya', 'Seni bela diri bela raga bercorak Islam yang menekankan kekuatan fisik, kecepatan refleks, ketahanan mental, serta adab ksatria muslim.', '["Penampilan Terbaik Peragaan Seni Bela Diri Santri se-Sarolangun","Sertifikasi Kebugaran Santri Mandiri 2026"]'::jsonb, '/uploads/1794889051224-584091713_18062260082623721_13.jpg')
ON CONFLICT (id) DO NOTHING;
INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES ('ekskul-3', 'Klub Riset Sains & Olimpiade KSM', 'Akademik', 'Rabu, 14.00 - 16.00 WIB', 'Ust. Burhanuddin, S.Pd. & Tim Guru Sains', 'Bimbingan intensif persiapan Kompetisi Sains Madrasah (KSM) dan Olimpiade Sains Nasional (OSN) bidang Matematika, Fisika, Kimia, dan Biologi terintegrasi.', '["Medali Perak Kompetisi Sains Madrasah (KSM) Nasional 2025","Juara 1 Olimpiade Fisika Terpadu se-Provinsi Jambi 2026"]'::jsonb, 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES ('ekskul-4', 'Muhadharah Tiga Bahasa (Arab, Inggris, Indonesia)', 'Bahasa & Dakwah', 'Malam Ahad (Sabtu Malam), 20.00 - 21.30 WIB', 'Dewan Asatidz Bagian Bahasa (Lughah)', 'Latihan orasi dakwah, pidato terstruktur, debat argumentatif, dan pembentukan mental percaya diri berbicara di hadapan khalayak dengan 3 bahasa aktif.', '["Juara 1 Lomba Pidato Bahasa Arab Festival Timur Tengah 2025","Peringkat 3 English Public Speaking Championship 2026"]'::jsonb, 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES ('ekskul-5', 'Khat Kaligrafi Islam & Desain Media Dakwah', 'Seni Islami', 'Jumat Pagi, 06.30 - 08.00 WIB', 'Ustadz Ahmad Fauzan, S.Pd.I', 'Pembelajaran kaidah khat naskhi, tsuluts, riq''ah, dan diwani menggunakan pena bambu tradisional serta pengenalan desain media dakwah digital.', '["Karya Terbaik Pameran Kaligrafi Kontemporer Pesantren 2025","Pengelola Buletin Dakwah Jum''at Ihya'' As-Sunnah"]'::jsonb, 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES ('ekskul-6', 'Kepanduan Pramuka Santri & Pecinta Alam', 'Kepanduan', 'Ahad Pagi, 06.30 - 09.00 WIB', 'Kak Hendra Gunawan, S.Pd. (Pembina Gugusdepan)', 'Kegiatan kepramukaan berbasis syariat, survival alam, tali temali, kompas navigasi darat, bakti sosial kemasyarakatan, dan penanaman kemandirian.', '["Juara Umum Kemah Ukhuwah Santri Kabupaten Sarolangun 2025","Pionering Terkreatif Tingkat Penegak Madrasah Aliyah"]'::jsonb, 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO NOTHING;

-- Seed Alumni
INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES ('alm-1', 'Muhammad Farhan Az-Zuhri', 'Angkatan 2025', 'Sarolangun, Jambi', 'Universitas Islam Madinah (KSA)', 'Fakultas Syari''ah (Beasiswa Penuh)', '30 Juz Mutqin Bersanad', 'Timur Tengah', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES ('alm-2', 'Salman Al-Farisi', 'Angkatan 2025', 'Muaro Jambi', 'Universitas Islam Madinah (KSA)', 'Fakultas Da''wah wa Ushuluddin', '30 Juz Mutqin Bersanad', 'Timur Tengah', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES ('alm-3', 'Ahmad Royhan Hidayat', 'Angkatan 2024', 'Bangko, Merangin', 'Al-Azhar University, Kairo Mesir', 'Fakultas Dirasat Islamiyah wal Arabiyah', '25 Juz Mutqin', 'Timur Tengah', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES ('alm-4', 'Aisyah Humaira Putri', 'Angkatan 2026', 'Singkut, Sarolangun', 'Universitas Gadjah Mada (UGM)', 'Fakultas Farmasi (SNBP Prestasi)', '15 Juz Mutqin', 'Perguruan Tinggi Negeri', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES ('alm-5', 'Zaki Mubarak Al-Habsyi', 'Angkatan 2024', 'Kota Jambi', 'Universitas Indonesia (UI)', 'Teknik Elektro (Jalur Prestasi Olimpiade)', '30 Juz Mutqin', 'Perguruan Tinggi Negeri', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80')
ON CONFLICT (id) DO NOTHING;
INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES ('alm-6', 'Fathimah Az-Zahra', 'Angkatan 2025', 'Lubuklinggau, Sumsel', 'UIN Sulthan Thaha Saifuddin Jambi', 'Pendidikan Bahasa Arab (PBA)', '30 Juz Mutqin Bersanad', 'Perguruan Tinggi Negeri', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80')
ON CONFLICT (id) DO NOTHING;

-- Seed Daily Schedules
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-1', '03.30 - 05.00 WIB', 'Qiyamullail, Sholat Subuh & Wirid Ma''tsurat', 'Ibadah & Tahfidz', 'Bangun malam untuk sholat tahajud berjama''ah, doa fajar, sholat Subuh dan dzikir pagi bersama asatidz.', 'Masjid Jami'' Kampus')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-2', '05.15 - 06.30 WIB', 'Halaqah Ziyadah Tahfidz Al-Qur''an Pagi', 'Ibadah & Tahfidz', 'Setoran hafalan baru (ziyadah) dan tahsin huruf dengan bimbingan talaqqi musyrif bersanad.', 'Selasar Masjid & Asrama')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-3', '06.30 - 07.15 WIB', 'Sarapan Pagi, Piket Mandiri & Persiapan Kelas', 'Istirahat & Mandiri', 'Sarapan bergizi di ruang makan madrasah, kedisiplinan merapikan asrama, dan persiapan seragam resmi.', 'Ruang Makan & Gedung Asrama')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-4', '07.30 - 12.00 WIB', 'KBM Kurikulum Kemenag & Sains Terpadu', 'Akademik & Sains', 'Pembelajaran reguler Matematika, Fisika, Biologi, Kimia, Bahasa Inggris, serta riset laboratorium.', 'Ruang Kelas & Laboratorium IPA')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-5', '12.00 - 13.30 WIB', 'Sholat Dzuhur Berjama''ah, Makan Siang & Qailulah', 'Istirahat & Mandiri', 'Istirahat siang sunnah (qailulah) untuk memulihkan kesegaran mental dan jasmani santri.', 'Masjid & Asrama')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-6', '13.45 - 15.15 WIB', 'Muhadatsah Bahasa Arab & Kajian Nahwu Sharaf', 'Bahasa & Turats', 'Praktik berbicara fush-ha aktif harian, pendalaman tata bahasa Arab, dan hafalan mufrodat tematik.', 'Gedung Bahasa Al-Kindi')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-7', '15.30 - 17.00 WIB', 'Sholat Ashar, Olahraga Sunnah & Ekstrakurikuler', 'Istirahat & Mandiri', 'Latihan memanah berkuda, bela diri thifan, futsal santri, atau perawatan kebun mandiri.', 'Lapangan Olahraga Kampus')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-8', '18.00 - 20.30 WIB', 'Sholat Maghrib, Isya, dan Halaqah Muroja''ah Akbar', 'Ibadah & Tahfidz', 'Pengulangan hafalan lama (tikrar muroja''ah) bersama rekan setoran untuk menjaga kemutqinan 30 juz.', 'Masjid Jami''')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-9', '20.30 - 21.30 WIB', 'Kajian Kitab Adab & Mudzakarah Pelajaran', 'Bahasa & Turats', 'Kajian kitab kuning bersama dewan asatidz dan belajar mandiri sebelum istirahat malam.', 'Asrama Santri')
ON CONFLICT (id) DO NOTHING;
INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES ('sch-10', '21.45 - 03.30 WIB', 'Apel Malam, Pengecekan Absensi & Istirahat Malam', 'Istirahat & Mandiri', 'Pemeriksaan kamar oleh musyrif asrama, pembacaan doa tidur, dan istirahat malam teratur.', 'Asrama Santri')
ON CONFLICT (id) DO NOTHING;

-- Seed Gallery
INSERT INTO gallery_items (id, title, category, image_url, caption, date)
VALUES ('gal-1', 'Halaqah Subuh Santri Penghafal Al-Qur''an', 'Tahfidz', '/images/hero-santri.jpg', 'Konsentrasi mutqin santri dalam mengulang hafalan 30 juz di Masjid Jami''.', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO gallery_items (id, title, category, image_url, caption, date)
VALUES ('gal-2', 'Praktikum Sains di Laboratorium Terpadu', 'Akademik', '/uploads/1794888572901-baca_kitab_new__2_.png', 'Santriwan mendalami konsep pembuktian hukum fisika dan titrasi kimia dasar.', 'November 2026')
ON CONFLICT (id) DO NOTHING;
INSERT INTO gallery_items (id, title, category, image_url, caption, date)
VALUES ('gal-3', 'Latihan Memanah dan Bela Diri Thifan', 'Olahraga Sunnah', 'https://images.unsplash.com/photo-1776847651772-9f036096cf89?auto=format&fit=crop&w=800&q=80', 'Pembinaan fisik tangguh, fokus bidikan panahan, dan ketangkasan santri.', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO gallery_items (id, title, category, image_url, caption, date)
VALUES ('gal-4', 'Perpustakaan Khazanah Turats dan Digital Corner', 'Literasi', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80', 'Aktivitas muthola''ah kitab kuning dan riset literatur santri di perpustakaan.', NULL)
ON CONFLICT (id) DO NOTHING;

-- Seed Agendas
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-01', 'Awal Masuk Santri Baru & Khutbah Ta''aruf Pesantren (MOP)', NULL, NULL, 'Aula Pertemuan Utama & Asrama Santri', 'Penerimaan kedatangan santri baru di asrama, serah terima wali santri, dan pengenalan tata tertib kepesantrenan.', 'Kepesantrenan')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-02', 'Hari Pertama Efektif Pembelajaran Semester Ganjil TA 2026/2027', NULL, NULL, 'Gedung Ruang Kelas MA', 'Dimulainya kegiatan belajar mengajar (KBM) kurikulum Kemenag dan kurikulum diniyah pesantren.', 'Akademik')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-03', 'Halaqah Akbar & Penentuan Target Ziyadah Tahfidz Al-Qur''an', NULL, NULL, 'Masjid Jami'' Ihya'' As-Sunnah', 'Penetapan kelompok sanad mutqin tahfidz dan komitmen target hafalan harian bersama dewan musyrif.', 'Kepesantrenan')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-04', 'Pelaksanaan Asesmen Nasional Berbasis Komputer (ANBK)', NULL, NULL, 'Laboratorium Komputer & CBT Center', 'Ujian asesmen kompetensi minimum (AKM) dan survei karakter santri jenjang Madrasah Aliyah.', 'Akademik')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-05', 'Penilaian Tengah Semester (PTS) Ganjil', NULL, NULL, 'Gedung Belajar Ibnu Sina', 'Evaluasi tengah semester mata pelajaran Diniyah Pesantren dan Kurikulum Nasional Kemenag.', 'Ujian')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-06', 'Pembukaan Pendaftaran Santri Baru (PPDB Online) TA 2027/2028 Gelombang 1', NULL, NULL, 'Portal PPDB Online Madrasah', 'Pembukaan akses formulir online pendaftaran calon santri baru jalur prestasi dan reguler.', 'PPDB')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-07', 'Tasmi'' Akbar Hafalan Al-Qur''an Juz 28, 29, dan 30', NULL, NULL, 'Masjid Jami'' Ihya'' As-Sunnah', 'Ujian sima''an sekali duduk oleh 45 santri program takhassus di hadapan para penguji bersanad.', 'Akademik')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-08', 'Penilaian Akhir Semester (PAS) Ganjil TA 2026/2027', NULL, NULL, 'Gedung Belajar Ibnu Sina & Ruang CBT', 'Evaluasi capaian belajar kurikulum terpadu Kemenag dan kepesantrenan seluruh tingkat kelas X, XI, dan XII.', 'Ujian')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-09', 'Pembagian Rapor Semester Ganjil & Laporan Mutaba''ah Tahfidz', NULL, NULL, 'Aula Pertemuan Kampus', 'Penyerahan buku laporan hasil belajar dan evaluasi perkembangan adab santri kepada wali santri.', 'Akademik')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-10', 'Libur Semester Ganjil & Masa Kepulangan Santri', NULL, NULL, 'Asrama Kampus MA', 'Libur semester ganjil santri. Santri diperkenankan berlibur ke kampung halaman bersama keluarga.', 'Libur')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-11', 'Kembali ke Asrama & Awal Masuk KBM Semester Genap', NULL, NULL, 'Kompleks Asrama & Lapangan Utama', 'Batas akhir kedatangan santri di pesantren dan apel perdana KBM semester genap.', 'Kepesantrenan')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-12', 'Batas Akhir Penyerahan Berkas PPDB Gelombang 1', NULL, NULL, 'Sekretariat Panitia PPDB Singkut', 'Penutupan jalur pendaftaran santri baru gelombang awal dan verifikasi berkas tahap pertama.', 'PPDB')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-13', 'Ujian Madrasah (UM) Kelas XII & Munaqasyah Kubro Tahfidz 30 Juz', NULL, NULL, 'Ruang CBT & Aula Masjid Jami''', 'Ujian akhir penentu kelulusan santri akhir kelas XII dan sidang ujian hafalan Al-Qur''an 30 juz berijazah sanad.', 'Ujian')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-14', 'Libur Hari Raya Idul Fitri 1448 H & Iktikaf Ramadhan', NULL, NULL, 'Masjid Jami'' & Asrama Santri', 'Libur hari raya Idul Fitri bagi santri dan program iktikaf sepuluh hari terakhir Ramadhan di masjid pesantren.', 'Libur')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-15', 'Penilaian Akhir Tahun (PAT) Semester Genap Kelas X & XI', NULL, NULL, 'Gedung Belajar Ibnu Sina', 'Evaluasi akhir penentu kenaikan kelas untuk mata pelajaran kurikulum Kemenag dan kurikulum kepesantrenan.', 'Ujian')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-16', 'Haflah Akhirussanah, Wisuda Santri Angkatan ke-9 & Pelepasan Alumni', NULL, NULL, 'Gedung Serbaguna Kampus', 'Prosesi wisuda kelulusan santri kelas XII, penganugerahan sanad tahfidz 30 juz, dan pelepasan studi ke Timur Tengah serta PTN.', 'Kepesantrenan')
ON CONFLICT (id) DO NOTHING;
INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES ('agenda-17', 'Libur Kenaikan Kelas & Libur Akhir Tahun Ajaran', NULL, NULL, 'Kampus MA Ihya'' As-Sunnah', 'Libur akhir tahun ajaran 2026/2027 sebelum memasuki tahun ajaran baru 2027/2028.', 'Libur')
ON CONFLICT (id) DO NOTHING;

-- Seed Partners
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('uim', 'Univ. Islam Madinah', 'Timur Tengah', NULL, NULL, 'Jalur beasiswa resmi muqabalah jenjang sarjana ilmu syariah dan hadits nabawi.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('azhar', 'Universitas Al-Azhar', 'Timur Tengah', NULL, NULL, 'Afiliasi kurikulum turots dan rujukan beasiswa keislaman tertua di dunia.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('ui', 'Universitas Indonesia', 'PTN Unggulan', NULL, NULL, 'Persiapan tembus jurusan sains modern, kedokteran, dan ilmu sosial terapan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('itb', 'Institut Teknologi Bandung', 'PTN Unggulan', NULL, NULL, 'Bimbingan riset sains, olimpiade matematika, dan komputasi terpadu santri.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('ugm', 'Universitas Gadjah Mada', 'PTN Unggulan', NULL, NULL, 'Peluang penelusuran bibit unggul berprestasi dan santri hafizh Al-Qur''an.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('lipia', 'LIPIA Jakarta', 'Timur Tengah', NULL, NULL, 'Perkuliahan beasiswa bahasa Arab fush-ha dan syariah standar Timur Tengah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('kemenag', 'Kementerian Agama RI', 'Lembaga & Kedinasan', NULL, NULL, 'Penyelenggara kurikulum madrasah nasional terakreditasi dan evaluasi resmi.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('uin-jambi', 'UIN STS Jambi', 'PTN Unggulan', NULL, NULL, 'Kerjasama penguatan moderasi beragama, PPL kependidikan, dan riset madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('uin-jkt', 'UIN Syarif Hidayatullah', 'PTN Unggulan', NULL, NULL, 'Kelanjutan studi dirasah islamiyah, sains teknologi, kedokteran, dan psikologi.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('undip', 'Universitas Diponegoro', 'PTN Unggulan', NULL, NULL, 'Jalur khusus penerimaan santri hafizh Al-Qur''an 30 juz berprestasi nasional.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('unpad', 'Universitas Padjadjaran', 'PTN Unggulan', NULL, NULL, 'Pilihan utama alumni MA untuk fakultas kedokteran, sains, dan humaniora.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES ('pesantren-mitra', 'Jejaring Pesantren Salaf', 'Pesantren Mitra', NULL, NULL, 'Kolaborasi muadalah kutubus sittah dan pengujian tasmi'' akbar sanad tahfidz.')
ON CONFLICT (id) DO NOTHING;

-- Seed Feedback
INSERT INTO feedback_messages (id, name, contact, subject, message, status, submitted_at, reply_message, replied_at, replied_by)
VALUES ('fb-1795054328921', 'Umar Abdullah', '081234567890', 'Pertanyaan Program Tahfidz Mandiri', 'Assalamu''alaikum, apakah ada program talaqqi sore hari untuk santri non-mukim?', 'replied', '19 Nov 2026, 09.12 WIB', 'Wa''alaikumussalam Warahmatullah. Untuk santri non-mukim saat ini dibuka kelas talaqqi dan tahsin ba''da Ashar di Masjid Kampus MA Ihya'' As-Sunnah.', '19 Nov 2026, 09.15 WIB', 'Siti Aminah, S.Pd.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO feedback_messages (id, name, contact, subject, message, status, submitted_at, reply_message, replied_at, replied_by)
VALUES ('fb-1', 'Bapak Hendra Wijaya', '081278901234', 'Konsultasi Asrama & Halaqah Tahfidz', 'Assalamu''alaikum, saya wali murid dari Muara Bungo ingin menanyakan syarat pendaftaran program takhassus tahfidz dan fasilitas asrama santri baru angkatan 2026/2027.', 'replied', '17 Nov 2026, 08:30 WIB', 'Wa''alaikumussalam Warahmatullah Bapak Hendra. Program takhassus tahfidz menerima santri mukim dengan target 30 juz bersanad. Berkas formulir dapat diisi langsung melalui portal PPDB kami. Kami nantikan kedatangan silaturahmi Bapak ke kampus madrasah.', '17 Nov 2026, 10:15 WIB', 'Siti Aminah, S.Pd.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO feedback_messages (id, name, contact, subject, message, status, submitted_at, reply_message, replied_at, replied_by)
VALUES ('fb-2', 'Ibu Nurul Hidayati', 'nurul.hidayati@gmail.com', 'Jadwal Kunjungan Kampus & Survey Sarana', 'Selamat pagi, apakah diperbolehkan bagi orang tua calon santri untuk survey lokasi asrama dan laboratorium sains pada hari Sabtu ini?', 'unread', '18 Nov 2026, 14:10 WIB', NULL, NULL, NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO feedback_messages (id, name, contact, subject, message, status, submitted_at, reply_message, replied_at, replied_by)
VALUES ('fb-3', 'Rian Pratama', '085266112233', 'Beasiswa Prestasi Tahfidz Al-Qur''an', 'Assalamu''alaikum, apakah calon santri yang sudah hafal 5 juz memiliki jalur beasiswa khusus SPP di MA Ihya'' As-Sunnah?', 'unread', '19 Nov 2026, 07:45 WIB', NULL, NULL, NULL)
ON CONFLICT (id) DO NOTHING;

-- Seed Activity Logs
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795057262358', '19 Nov 2026, 10.01 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795054340268', '19 Nov 2026, 09.12 WIB', 'admin@maihya.sch.id', 'admin', 'Edit Item', 'feedbackMessages: Umar Abdullah', 'Menyimpan data item pada seksi feedbackMessages.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795054328921', '19 Nov 2026, 09.12 WIB', 'Publik / Pengunjung', 'admin', 'Pesan Masuk Baru', 'Kotak Saran: Umar Abdullah', 'Subjek: Pertanyaan Program Tahfidz Mandiri (081234567890)')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053880922', '19 Nov 2026, 09.04 WIB', 'test@maihya.sch.id', 'super_admin', 'Pembaruan Konten', 'Seksi settings', 'Memperbarui data keseluruhan pada seksi settings.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053875031', '19 Nov 2026, 09.04 WIB', 'test@maihya.sch.id', 'super_admin', 'Hapus Item', 'partners: ID test-partner', 'Menghapus item dengan ID test-partner dari seksi partners.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053827562', '19 Nov 2026, 09.03 WIB', 'test@maihya.sch.id', 'super_admin', 'Tambah Item Baru', 'partners: Universitas Al-Azhar Kairo', 'Menyimpan data item pada seksi partners.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053612719', '19 Nov 2026, 09.00 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Edit Item', 'facilities: Masjid Jami'' Pesantren', 'Menyimpan data item pada seksi facilities.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053134084', '19 Nov 2026, 08.52 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053129944', '19 Nov 2026, 08.52 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1795053108491', '19 Nov 2026, 08.51 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891900245', '17 Nov 2026, 12.05 WIB', 'Super Admin', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0018', 'Mengubah status pendaftar Santri Uji Coba Integrasi dari [pending] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891900118', '17 Nov 2026, 12.05 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0018', 'Pendaftar baru atas nama Santri Uji Coba Integrasi (Takhassus Tahfidz 30 Juz & Dirasah Islamiyah) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891900109', '17 Nov 2026, 12.05 WIB', 'Super Admin', 'super_admin', 'Hapus Warta Permanen', 'Warta Pengujian Integrasi Otomatis', 'Menghapus artikel "Warta Pengujian Integrasi Otomatis" dari database.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891900101', '17 Nov 2026, 12.05 WIB', 'Super Admin', 'super_admin', 'Tambah Warta Baru', 'Warta Pengujian Integrasi Otomatis', 'Menerbitkan warta baru dengan kategori [Warta Pesantren].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891900006', '17 Nov 2026, 12.05 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891655333', '17 Nov 2026, 12.00 WIB', 'Admin', 'admin', 'Tambah Warta Baru', 'Post Pengujian Integrasi Otomatis', 'Menerbitkan warta baru dengan kategori [Warta Pesantren].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891655236', '17 Nov 2026, 12.00 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891379801', '17 Nov 2026, 11.56 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794891379785', '17 Nov 2026, 11.56 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794889276714', '17 Nov 2026, 11.21 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794889124175', '17 Nov 2026, 11.18 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Perbarui Warta', 'Santri MA Ihya'' As-Sunnah Singkut Lolos Seleksi Beasiswa Universitas Islam Madinah', 'Memperbarui konten artikel "Santri MA Ihya'' As-Sunnah Singkut Lolos Seleksi Beasiswa Universitas Islam Madinah".')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794889053852', '17 Nov 2026, 11.17 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Edit Item', 'extracurriculars: Bela Diri Thifan Po-Khan Santri', 'Menyimpan data item pada seksi extracurriculars.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794889039557', '17 Nov 2026, 11.17 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Edit Item', 'extracurriculars: Panahan Sunnah (Archery Club)', 'Menyimpan data item pada seksi extracurriculars.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794888575053', '17 Nov 2026, 11.09 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Edit Item', 'gallery: Praktikum Sains di Laboratorium Terpadu', 'Menyimpan data item pada seksi gallery.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794888432492', '17 Nov 2026, 11.07 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794886164269', '17 Nov 2026, 10.29 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794886164260', '17 Nov 2026, 10.29 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794886164164', '17 Nov 2026, 10.29 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794886164105', '17 Nov 2026, 10.29 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794886164087', '17 Nov 2026, 10.29 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794882681279', '17 Nov 2026, 09.31 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0018', 'Pendaftar baru atas nama Ahmad Rayhan (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794882673918', '17 Nov 2026, 09.31 WIB', 'SuperAdmin', 'super_admin', 'Hapus Warta Permanen', 'Uji Publikasi Berita Realtime', 'Menghapus artikel "Uji Publikasi Berita Realtime" dari database.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794882663370', '17 Nov 2026, 09.31 WIB', 'Admin', 'admin', 'Tambah Warta Baru', 'Uji Publikasi Berita Realtime', 'Menerbitkan warta baru dengan kategori [Berita].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876995161', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876994654', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876994392', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876994161', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876993902', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876993645', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876993266', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876993077', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876992877', '17 Nov 2026, 07.56 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876714279', '17 Nov 2026, 07.51 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876706260', '17 Nov 2026, 07.51 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876697255', '17 Nov 2026, 07.51 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876682711', '17 Nov 2026, 07.51 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794876595836', '17 Nov 2026, 07.49 WIB', 'admin@maihyaassunnah.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794868750844', '17 Nov 2026, 05.39 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794868744535', '17 Nov 2026, 05.39 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794818091702', '16 Nov 2026, 15.34 WIB', 'admin@maihyaassunnah.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794817376185', '16 Nov 2026, 15.22 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794817376179', '16 Nov 2026, 15.22 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Hapus Item', 'agendas: ID agenda-test-1794817376126', 'Menghapus item dengan ID agenda-test-1794817376126 dari seksi agendas.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794817376154', '16 Nov 2026, 15.22 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Tambah Item Baru', 'agendas: Ujian Percobaan Agenda Baru', 'Menyimpan data item pada seksi agendas.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794817295594', '16 Nov 2026, 15.21 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794817295587', '16 Nov 2026, 15.21 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Hapus Item', 'agendas: ID agenda-test-1794817295553', 'Menghapus item dengan ID agenda-test-1794817295553 dari seksi agendas.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794817295566', '16 Nov 2026, 15.21 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Tambah Item Baru', 'agendas: Ujian Percobaan Agenda Baru', 'Menyimpan data item pada seksi agendas.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794815914792', '16 Nov 2026, 14.58 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794815692355', '16 Nov 2026, 14.54 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794815692333', '16 Nov 2026, 14.54 WIB', 'ustadz.fauzi@ihyaassunnah.sch.id', 'super_admin', 'Pembaruan Pengaturan Situs', 'Site Settings & Identitas', 'Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794814740153', '16 Nov 2026, 14.39 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794801140263', '16 Nov 2026, 10.52 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794801140256', '16 Nov 2026, 10.52 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794801140252', '16 Nov 2026, 10.52 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794801140245', '16 Nov 2026, 10.52 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0017', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794801134860', '16 Nov 2026, 10.52 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Edit Item', 'facilities: Masjid Jami'' Pesantren', 'Menyimpan data item pada seksi facilities.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794801134817', '16 Nov 2026, 10.52 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Edit Item', 'facilities: Masjid Jami'' Pesantren (Kawasan Syar''i)', 'Menyimpan data item pada seksi facilities.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794800673752', '16 Nov 2026, 10.44 WIB', 'superadmin@maihya.sch.id', 'super_admin', 'Pembaruan Konten', 'Seksi studentStats', 'Memperbarui data keseluruhan pada seksi studentStats.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794799010498', '16 Nov 2026, 10.16 WIB', 'test@admin.com', 'super_admin', 'Hapus Item', 'facilities: ID fac-test-1', 'Menghapus item dengan ID fac-test-1 dari seksi facilities.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794799010478', '16 Nov 2026, 10.16 WIB', 'test@admin.com', 'super_admin', 'Tambah Item Baru', 'facilities: Fasilitas Uji Coba', 'Menyimpan data item pada seksi facilities.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794799003130', '16 Nov 2026, 10.16 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794799003123', '16 Nov 2026, 10.16 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794799003116', '16 Nov 2026, 10.16 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794799003076', '16 Nov 2026, 10.16 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0016', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794798447148', '16 Nov 2026, 10.07 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0015', 'Pendaftar baru atas nama Wahyudin Hafiz (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794797922554', '16 Nov 2026, 09.58 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793885975', '16 Nov 2026, 08.51 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793885972', '16 Nov 2026, 08.51 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793885968', '16 Nov 2026, 08.51 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793885965', '16 Nov 2026, 08.51 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0014', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793841928', '16 Nov 2026, 08.50 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793841922', '16 Nov 2026, 08.50 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793841916', '16 Nov 2026, 08.50 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793841886', '16 Nov 2026, 08.50 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0013', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793252317', '16 Nov 2026, 08.40 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793252312', '16 Nov 2026, 08.40 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793252308', '16 Nov 2026, 08.40 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794793252287', '16 Nov 2026, 08.40 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0012', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794792965327', '16 Nov 2026, 08.36 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794792965321', '16 Nov 2026, 08.36 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794792965316', '16 Nov 2026, 08.36 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794792965294', '16 Nov 2026, 08.36 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0011', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791993126', '16 Nov 2026, 08.19 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791993120', '16 Nov 2026, 08.19 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791993116', '16 Nov 2026, 08.19 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791993094', '16 Nov 2026, 08.19 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0010', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791492947', '16 Nov 2026, 08.11 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791492940', '16 Nov 2026, 08.11 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791492936', '16 Nov 2026, 08.11 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791492914', '16 Nov 2026, 08.11 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0009', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791115462', '16 Nov 2026, 08.05 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791115456', '16 Nov 2026, 08.05 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791115452', '16 Nov 2026, 08.05 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794791115409', '16 Nov 2026, 08.05 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0008', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632706616', '14 Nov 2026, 12.05 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632706611', '14 Nov 2026, 12.05 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632706607', '14 Nov 2026, 12.05 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632706586', '14 Nov 2026, 12.05 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0007', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632141858', '14 Nov 2026, 11.55 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632141852', '14 Nov 2026, 11.55 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632141848', '14 Nov 2026, 11.55 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632141827', '14 Nov 2026, 11.55 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0006', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632087616', '14 Nov 2026, 11.54 WIB', 'Ust. Ahmad Fauzi', 'super_admin', 'Verifikasi Pendaftar PPDB', 'PPDB-2026-0148', 'Mengubah status pendaftar Muhammad Zaki Al-Fatih dari [verified] menjadi [verified].')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632087610', '14 Nov 2026, 11.54 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Admin Konten.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632087606', '14 Nov 2026, 11.54 WIB', 'Ust. Ahmad Fauzi, M.Ag.', 'super_admin', 'Masuk Sistem (Login)', 'Panel Admin CMS', 'Pengguna berhasil login dengan hak akses Super Admin.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1794632087582', '14 Nov 2026, 11.54 WIB', 'Sistem PPDB Online', 'admin', 'Pendaftaran Santri Baru', 'PPDB-2026-0005', 'Pendaftar baru atas nama Fatih Rabbani (Takhassus Tahfidz Al-Qur''an) berhasil disimpan.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-1', '14 Nov 2026, 10:15 WIB', 'Ustadz Ahmad Fauzi', 'super_admin', 'Memperbarui Pengaturan', 'Hero & Teks Beranda', 'Memperbarui headline utama dan pengumuman PPDB 2026/2027.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-2', '13 Nov 2026, 15:30 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Verifikasi Berkas', 'PPDB-2026-0147', 'Menyetujui kelengkapan berkas santri Aisyah Humaira Putri.')
ON CONFLICT (id) DO NOTHING;
INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES ('log-3', '12 Nov 2026, 09:20 WIB', 'Siti Aminah, S.Pd.', 'admin', 'Publikasi Artikel', 'Warta Prestasi Santri', 'Mempublikasikan artikel kelulusan beasiswa Universitas Islam Madinah.')
ON CONFLICT (id) DO NOTHING;
