# Dokumentasi Teknis & Product Requirements Document (PRD)
**Nama Proyek:** Website Resmi & Sistem Manajemen Konten (CMS) MA Ihya' As-Sunnah Singkut  
**Versi Dokumen:** 1.0  
**Status:** Siap Pengembangan (Ready for Development)  

---

# BAGIAN 1: PRODUCT REQUIREMENTS DOCUMENT (PRD)

## 1.1. Ringkasan Eksekutif & Visi Produk
Membangun portal informasi digital resmi untuk **Madrasah Aliyah (MA) Ihya' As-Sunnah Singkut** yang memadukan identitas keislaman, wibawa akademik, dan desain editorial modern. Website ini dirancang untuk menghindari kesan generik (*AI slop*) dengan menerapkan prinsip tipografi yang tajam, hierarki visual yang bersih, palet warna terkurasi, serta *micro-interactions* yang fungsional.

Seluruh elemen publik pada website harus bersifat **100% dinamis** dan dapat dikelola secara penuh melalui Panel Admin (*Custom Headless/Integrated CMS*) dengan pemisahan hak akses berbasis peran (**Super Admin** dan **Admin**).

---

## 1.2. Target Pengguna (*User Personas*)

| Segmen Pengguna | Kebutuhan Utama |
| :--- | :--- |
| **Calon Wali Santri/Siswa** | Mencari informasi profil madrasah, kurikulum terpadu (Diniyah & Umum), prestasi, biaya pendidikan, dan alur PPDB *online*. |
| **Santri/Siswa & Orang Tua Aktif** | Mengakses pengumuman resmi, kalender akademik, jadwal kegiatan, berita madrasah, serta galeri dokumentasi. |
| **Masyarakat & Instansi Eksternal** | Memverifikasi legalitas lembaga, akreditasi, struktur organisasi, dan kontak resmi madrasah. |
| **Super Admin (Kepala TU / IT Lead)** | Mengontrol penuh seluruh pengaturan sistem, manajemen akun admin, audit log, konfigurasi SEO, dan seluruh konten website. |
| **Admin (Staf Humas / Operator Konten)** | Mengelola publikasi harian seperti berita, artikel, galeri foto/video, pengumuman, serta memverifikasi data pendaftar PPDB. |

---

## 1.3. Prinsip Desain & Identitas Visual (*Anti-AI Slop Guidelines*)
Untuk memastikan website tampil autentik, elegan, dan berkelas institusi pendidikan unggulan, pengembangan antarmuka wajib mematuhi standar berikut:

* **Palet Warna Terkurasi (No Neon/Generic Gradients):**
  * **Primary:** *Deep Emerald Green* (`#0F3D2E`) — merepresentasikan nilai keislaman, ketenangan, dan pertumbuhan.
  * **Secondary/Accent:** *Muted Champagne Gold* (`#C5A059`) — memberikan kesan elegan, prestisius, dan tradisional-modern tanpa terlihat mencolok.
  * **Neutral Canvas:** *Warm Alabaster / Off-White* (`#FAF9F6`) untuk latar utama dan *Charcoal Slate* (`#1E242B`) untuk teks utama (menghindari hitam pekat `#000000` agar nyaman dibaca).
* **Tipografi Editorial:**
  * **Heading:** Serif klasik modern dengan karakter tegas (misal: *Playfair Display* atau *Plus Jakarta Sans Bold* dengan *tight letter-spacing*).
  * **Body Text:** Sans-serif bersih dengan keterbacaan tinggi (misal: *Inter* atau *Plus Jakarta Sans*), *line-height* ideal `1.6`–`1.75`.
* **Layout & Komposisi Asimetris:**
  * Menghindari *layout* kartu seragam 3 kolom yang berulang di setiap bagian.
  * Menggunakan *editorial grid* (kombinasi gambar besar, kutipan pimpinan/mudir, dan daftar berita minimalis) serta *whitespace* yang lega.
  * Menggunakan foto asli kegiatan madrasah dengan rasio aspek konsisten dan *subtle border* (`1px solid #E5E2DC`), bukan ilustrasi vektor generik.

---

## 1.4. Arsitektur Informasi & Fitur Halaman Publik (Frontend)
Semua bagian di bawah ini **tidak boleh di-hardcode** dan harus menarik data langsung dari database CMS:

### A. Beranda (*Homepage*)
* **Hero Section Dinamis:** *Headline* utama, sub-judul, tombol CTA (misal: Info PPDB & Profil), serta *slider* foto atau video profil madrasah berkualitas tinggi.
* **Sambutan Kepala Madrasah:** Foto pimpinan, kutipan utama, dan ringkasan visi pendidikan.
* **Statistik & Keunggulan Madrasah:** Angka dinamis (jumlah santri, tenaga pendidik, tingkat kelulusan PTN/Timur Tengah, program unggulan).
* **Berita & Pengumuman Terbaru:** *Highlight* artikel terkini dengan filter kategori (Berita, Prestasi, Pengumuman, Kajian/Artikel).
* **Agenda Terdekat:** *Widget* jadwal kegiatan akademik dan hari besar Islam.

### B. Profil Madrasah
* **Sejarah & Identitas:** Latar belakang berdirinya MA Ihya' As-Sunnah Singkut.
* **Visi, Misi & Tujuan:** Tampilan terstruktur yang mudah dikelola per poin.
* **Struktur Organisasi & Direktori GTK:** Daftar pimpinan, dewan guru, dan staf kependidikan lengkap dengan foto, jabatan, dan bidang studi.
* **Fasilitas & Sarana Prasarana:** Galeri interaktif asrama, ruang kelas, laboratorium, perpustakaan, dan masjid.

### C. Akademik & Program Unggulan
* **Kurikulum:** Penjelasan integrasi kurikulum Kemenag/Nasional dan kurikulum kepesantrenan/Diniyah.
* **Program Khusus:** Tahfidz Al-Qur'an, Bahasa Arab & Inggris, serta pembinaan olimpiade sains.
* **Ekstrakurikuler:** Daftar kegiatan pengembangan minat dan bakat santri.
* **Kalender Akademik:** Tabel jadwal semesteran yang dapat diunduh dalam format PDF.

### D. Informasi PPDB (Penerimaan Peserta Didik Baru)
* **Alur & Syarat Pendaftaran:** *Timeline* langkah pendaftaran, berkas yang dibutuhkan, dan rincian jadwal gelombang pendaftaran.
* **Formulir Pendaftaran Online / Tautan Integrasi:** Formulir pengisian biodata calon santri beserta unggah dokumen persyaratan (KK, Akta, Rapor/SKL) atau pengaturan tautan eksternal jika menggunakan portal terpisah.
* **Cek Status Pendaftaran:** Fitur pencarian status verifikasi berdasarkan nomor pendaftaran/NISN.

### E. Media, Publikasi & Kontak
* **Portal Berita & Artikel:** Halaman indeks dengan fitur pencarian, filter kategori, tag, dan estimasi waktu baca.
* **Galeri Foto & Video:** Album dokumentasi kegiatan yang dikelompokkan berdasarkan acara/tahun ajaran.
* **Pusat Unduhan (*Download Center*):** Dokumen publik seperti brosur PPDB, kalender pendidikan, dan tata tertib.
* **Kontak & Lokasi:** Alamat lengkap di Singkut (Sarolangun, Jambi), nomor WhatsApp admin resmi, email, formulir pesan, dan integrasi Google Maps.

---

## 1.5. Spesifikasi Panel Admin & Manajemen Hak Akses (RBAC)

### A. Matriks Hak Akses (*Role-Based Access Control*)

| Modul / Fitur Panel Admin | Super Admin | Admin |
| :--- | :---: | :---: |
| **Dashboard Analitik & Statistik Pengunjung** | Penuh | Lihat Saja |
| **Manajemen Berita, Artikel & Pengumuman** | Penuh (Buat, Edit, Hapus, Publish) | Buat, Edit, Publish (Tanpa hapus permanen) |
| **Manajemen Halaman Statis (Profil, Visi Misi, Akademik)** | Penuh | Edit Konten |
| **Manajemen Direktori Guru & Staf (GTK)** | Penuh | Tambah & Edit |
| **Manajemen Galeri & File Unduhan** | Penuh | Tambah & Edit |
| **Manajemen Modul PPDB (Gelombang, Syarat & Verifikasi Pendaftar)** | Penuh (Termasuk Export & Hapus Data) | Lihat & Verifikasi Status Pendaftar |
| **Pengaturan Tampilan (Hero Banner, Menu Navigasi, Footer, Kontak)** | Penuh | Tidak Ada Akses |
| **Pengaturan SEO Global & Metadata** | Penuh | Tidak Ada Akses |
| **Manajemen Pengguna (Tambah/Edit/Nonaktifkan Admin & Reset Password)** | Penuh | Tidak Ada Akses (Hanya edit profil sendiri) |
| **Activity Log / Audit Trail Sistem** | Penuh | Tidak Ada Akses |

### B. Fitur Utama Panel Admin (CMS)
1. **Rich Text Editor Modern:** Mendukung pemformatan teks, penyisipan gambar otomatis terkompresi (WebP), tabel, kutipan, dan *embed* video YouTube.
2. **Media Manager Terpusat:** Pustaka file untuk mengelola seluruh aset gambar dan dokumen PDF dengan fitur pencarian dan informasi ukuran file.
3. **Site Appearance & Identity Customizer:** Pengaturan logo madrasah, favicon, teks *footer*, tautan media sosial, nomor WhatsApp *floating button*, dan urutan menu navigasi tanpa menyentuh kode.
4. **Manajemen Data PPDB:** Tabel daftar calon santri lengkap dengan filter status (*Menunggu Verifikasi*, *Terverifikasi*, *Diterima*, *Perlu Perbaikan Berkas*) serta fitur ekspor ke Excel/CSV.
5. **Audit Trail (Log Aktivitas):** Mencatat setiap perubahan penting yang dilakukan oleh Admin maupun Super Admin (siapa mengubah apa dan kapan) untuk keamanan data institusi.

---

## 1.6. Kebutuhan Non-Fungsional & Rekomendasi Tech Stack
* **Performa & Kecepatan:** Skor Google Lighthouse minimal **90+** untuk *Performance*, *Accessibility*, dan *SEO*. Gambar yang diunggah ke CMS otomatis dikonversi ke format `.webp`.
* **Keamanan Sistem:** Autentikasi menggunakan *hashed password* (Bcrypt/Argon2), proteksi OWASP (XSS, CSRF, SQL Injection), dan validasi tipe/ukuran file unggahan.
* **SEO & OpenGraph Otomatis:** Menghasilkan *slug URL* ramah SEO, *meta description*, dan *OpenGraph preview* otomatis.
* **Tech Stack Rekomendasi:** Next.js (App Router) atau Laravel 11+ (dengan Inertia.js / Blade + Alpine.js), Tailwind CSS, dan PostgreSQL / MySQL.

---

# BAGIAN 2: SKEMA DATABASE & ERD

## 2.1. Diagram Relasi Entitas (ERD)

```mermaid
erDiagram
    ROLES ||--o{ USERS : "memiliki"
    ROLES ||--o{ ROLE_PERMISSIONS : "diberikan"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "termasuk dalam"

    USERS ||--o{ POSTS : "menulis"
    USERS ||--o{ PAGES : "memperbarui"
    USERS ||--o{ MEDIA_LIBRARY : "mengunggah"
    USERS ||--o{ ACTIVITY_LOGS : "mencatat"
    USERS ||--o{ PPDB_APPLICATIONS : "memverifikasi"

    CATEGORIES ||--o{ POSTS : "mengelompokkan"
    GALLERY_ALBUMS ||--o{ GALLERY_ITEMS : "berisi"
    PPDB_WAVES ||--o{ PPDB_APPLICATIONS : "menerima"

    ROLES {
        bigint id PK
        string name "super_admin | admin"
        string display_name
    }

    USERS {
        bigint id PK
        bigint role_id FK
        string name
        string email
        string password_hash
        boolean is_active
        timestamp last_login_at
    }

    PERMISSIONS {
        bigint id PK
        string slug "posts.delete, settings.update, dll"
        string module
    }

    ROLE_PERMISSIONS {
        bigint role_id FK
        bigint permission_id FK
    }

    SITE_SETTINGS {
        bigint id PK
        string group "general | hero | contact | seo"
        string key "site_title, hero_headline, whatsapp, dll"
        text value
        string type "text | image | json"
    }

    PAGES {
        bigint id PK
        string slug "sejarah, visi-misi, kurikulum, dll"
        string title
        longtext content
        json meta_data
        bigint updated_by FK
    }

    POSTS {
        bigint id PK
        bigint category_id FK
        bigint author_id FK
        string title
        string slug
        text excerpt
        longtext content
        string thumbnail_url
        string status "draft | published | archived"
        boolean is_featured
        timestamp published_at
    }

    CATEGORIES {
        bigint id PK
        string name
        string slug
        string type "news | announcement | article"
    }

    STAFF_DIRECTORY {
        bigint id PK
        string full_name
        string nip_nuptk
        string position
        string department "pimpinan | guru | staf"
        string subject_taught
        string photo_url
        int sort_order
        boolean is_active
    }

    GALLERY_ALBUMS {
        bigint id PK
        string title
        string slug
        text description
        string cover_url
        date event_date
    }

    GALLERY_ITEMS {
        bigint id PK
        bigint album_id FK
        string media_type "photo | youtube"
        string url
        string caption
        int sort_order
    }

    ACADEMIC_AGENDAS {
        bigint id PK
        string title
        text description
        date start_date
        date end_date
        string category "akademik | hari_besar | ujian"
    }

    DOWNLOAD_DOCUMENTS {
        bigint id PK
        string title
        string category "brosur | kalender | tata_tertib"
        string file_url
        string file_size
        int download_count
    }

    PPDB_WAVES {
        bigint id PK
        string academic_year "2026/2027"
        string wave_name "Gelombang 1"
        date start_date
        date end_date
        decimal registration_fee
        boolean is_active
    }

    PPDB_APPLICATIONS {
        bigint id PK
        bigint wave_id FK
        string registration_number
        string full_name
        string nisn
        string gender
        string origin_school
        string parent_name
        string parent_phone
        json documents_json
        string status "pending | verified | accepted | revision_needed"
        text admin_notes
        bigint verified_by FK
    }

    ACTIVITY_LOGS {
        bigint id PK
        bigint user_id FK
        string action "create | update | delete | login"
        string target_table
        bigint target_id
        json changes_json
        string ip_address
    }
```

## 2.2. Detail Struktur Tabel

### Modul Autentikasi & RBAC
1. **`roles`**: `id` (PK), `name` (`super_admin` | `admin`), `display_name`, `description`, `created_at`.
2. **`users`**: `id` (PK), `role_id` (FK), `name`, `email` (Unique), `password`, `avatar_url`, `is_active` (Boolean), `last_login_at`, `created_at`, `updated_at`.
3. **`permissions`**: `id` (PK), `slug` (Unique, misal: `posts.delete`, `settings.manage`), `module`, `description`.
4. **`role_permissions`**: `role_id` (FK), `permission_id` (FK) — Composite Primary Key.

### Modul Pengaturan & Halaman Dinamis
5. **`site_settings`**: `id` (PK), `group` (`general`, `hero`, `kepala_madrasah`, `contact`, `seo`), `key` (Unique), `value` (`LONGTEXT`), `type` (`text`, `textarea`, `image`, `boolean`, `json`), `updated_by` (FK), `updated_at`.
6. **`pages`**: `id` (PK), `slug` (Unique), `title`, `subtitle`, `content` (`LONGTEXT`), `banner_url`, `extra_blocks` (`JSON`), `meta_description`, `updated_by` (FK), `updated_at`.

### Modul Publikasi, GTK & Media
7. **`categories`**: `id` (PK), `name`, `slug`, `description`.
8. **`posts`**: `id` (PK), `category_id` (FK), `author_id` (FK), `title`, `slug` (Unique), `excerpt`, `content` (`LONGTEXT`), `thumbnail_url`, `status` (`draft`, `published`, `archived`), `is_featured` (Boolean), `views_count`, `published_at`, `deleted_at` (*Soft delete*).
9. **`staff_directory`**: `id` (PK), `full_name`, `nip_nuptk`, `position`, `department` (`pimpinan`, `guru`, `staf`), `subject_taught`, `photo_url`, `sort_order`, `is_active`.
10. **`gallery_albums`**: `id` (PK), `title`, `slug`, `description`, `cover_url`, `event_date`, `created_by` (FK).
11. **`gallery_items`**: `id` (PK), `album_id` (FK), `media_type` (`photo` | `youtube`), `url`, `caption`, `sort_order`.
12. **`media_library`**: `id` (PK), `file_name`, `file_path`, `mime_type`, `file_size_kb`, `alt_text`, `uploaded_by` (FK), `created_at`.

### Modul Akademik, PPDB & Audit Trail
13. **`academic_agendas`**: `id` (PK), `title`, `description`, `start_date`, `end_date`, `location`, `category` (`akademik`, `ujian`, `hari_besar`, `ppdb`).
14. **`download_documents`**: `id` (PK), `title`, `category` (`brosur`, `kalender`, `tata_tertib`, `formulir`), `file_url`, `file_size`, `download_count`, `is_public`.
15. **`ppdb_waves`**: `id` (PK), `academic_year`, `wave_name`, `start_date`, `end_date`, `quota`, `is_active`.
16. **`ppdb_applications`**: `id` (PK), `wave_id` (FK), `registration_number` (Unique), `full_name`, `nisn` (Unique), `gender` (`L`/`P`), `birth_place`, `birth_date`, `origin_school`, `program_choice`, `parent_name`, `parent_phone`, `address`, `documents_json` (`JSON`), `status` (`pending`, `verified`, `accepted`, `revision_needed`, `rejected`), `admin_notes`, `verified_by` (FK), `created_at`, `updated_at`.
17. **`activity_logs`**: `id` (PK), `user_id` (FK), `action`, `target_table`, `target_id`, `changes_json` (`JSON`), `ip_address`, `created_at`.

---

# BAGIAN 3: WIREFRAME HALAMAN BERANDA (FRONTEND PUBLIK)

## 3.1. Top Utility Bar & Navigasi Utama
```text
+-----------------------------------------------------------------------------------+
| [Info Terkini] Pendaftaran Santri Baru TA 2026/2027 Telah Dibuka -> Selengkapnya  |
|                                               [Kalender Akademik] | [Cek PPDB]    |
+-----------------------------------------------------------------------------------+
| [Logo Madrasah] MA IHYA' AS-SUNNAH                                                |
|                 SINGKUT — SAROLANGUN                                              |
|                                                                                   |
|         Beranda   Profil v   Akademik v   Berita & Kajian   Galeri   Kontak       |
|                                                                                   |
|                                                            [ Daftar PPDB -> ]     |
+-----------------------------------------------------------------------------------+
```

## 3.2. Hero Section: Asimetris Editorial (Split Layout)
```text
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  AKREDITASI A  •  MADRASAH BERBASIS PESANTREN                                     |
|                                                                                   |
|  Membentuk Generasi                    +---------------------------------------+  |
|  Faqih fiddin & Unggul                 |                                       |  |
|  dalam Sains Modern.                   |   [Foto Utama Kegiatan Santri /       |  |
|                                        |    Arsitektur Masjid & Gedung MA]     |  |
|  Memadukan kurikulum nasional          |    Rasio 4:5 (Portrait Editorial)     |  |
|  Kementerian Agama dengan              |    Sudut tajam dengan frame tipis     |  |
|  pembinaan adab, tahfidz Al-Qur'an,    |                                       |  |
|  dan penguasaan bahasa Arab-Inggris    +---------------------------------------+  |
|  di Singkut, Sarolangun.               | Caption: Suasana halaqah tahfidz pagi |  |
|                                        +---------------------------------------+  |
|  [ Informasi PPDB 2026/2027 ]                                                     |
|  [ Unduh Profil Madrasah (PDF) ]                                                  |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

## 3.3. Bilah Statistik & Kalam Mudir Madrasah
```text
+-----------------------------------------------------------------------------------+
|  450+                  |  42                    |  30 Juz              |  94%     |
|  Santri Aktif          |  Asatidz & Guru        |  Target Hafalan      |  Lulus   |
|  Mukim & Reguler       |  Bersertifikasi        |  Program Takhassus   |  PTN/LIPIA|
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  +-------------------------+   KALAM MUDIR MADRASAH                               |
|  |                         |                                                      |
|  |   [Foto Portrait        |   "Pendidikan sejati tidak sekadar mencetak          |
|  |    Kepala Madrasah]     |    lulusan yang cerdas secara intelektual, tetapi    |
|  |    Rasio 3:4            |    menanamkan akidah yang lurus, adab sebelum ilmu,  |
|  |                         |    dan kesiapan menghadapi tantangan zaman."         |
|  |                         |                                                      |
|  +-------------------------+   — Ustadz [Nama Kepala Madrasah], Lc., M.Pd.        |
|                                  Kepala MA Ihya' As-Sunnah Singkut               |
|                                  [ Baca Profil & Visi Misi Lengkap -> ]           |
+-----------------------------------------------------------------------------------+
```

## 3.4. Pilar Pendidikan (Interactive Tab List)
```text
+-----------------------------------------------------------------------------------+
|  PILAR PENDIDIKAN                                                                 |
|  Integrasi Kurikulum Diniyah & Sains Nasional                                     |
|-----------------------------------------------------------------------------------|
|                                        |                                          |
|  01  Tahfidz Al-Qur'an & Qira'at   ->  |  +------------------------------------+  |
|  ------------------------------------  |  |                                    |  |
|  02  Bahasa Arab & Inggris Aktif       |  | [Foto Ilustrasi Program Terpilih]  |  |
|  ------------------------------------  |  |                                    |  |
|  03  Kajian Kitab Turats & Adab        |  +------------------------------------+  |
|  ------------------------------------  |  Program Tahfidz Terpadu                 |
|  04  Olimpiade Sains & Persiapan PTN   |  Setoran hafalan harian dengan sanad     |
|                                        |  mutqin, mutaba'ah digital, dan ujian    |
|                                        |  tasmi' berkala setiap semester.         |
|                                        |  [ Pelajari Kurikulum -> ]              |
+-----------------------------------------------------------------------------------+
```

## 3.5. Warta Madrasah, Agenda & Galeri
```text
+-----------------------------------------------------------------------------------+
|  WARTA & PENGUMUMAN                                     [ Lihat Semua Warta -> ]  |
|-----------------------------------------------------------------------------------|
|                                              |                                    |
|  +----------------------------------------+  |  PENGUMUMAN RESMI                  |
|  |   [Foto Utama Berita Pilihan]          |  |  Jadwal Ujian Akhir Semester       |
|  |   Rasio 16:9                           |  |  Ganjil Tahun Ajaran 2026/2027     |
|  +----------------------------------------+  |  --------------------------------  |
|  PRESTASI  •  12 November 2026               |  PRESTASI SANTRI                   |
|  Delegasi MA Ihya' As-Sunnah Singkut         |  Santri MA Ihya' As-Sunnah Raih    |
|  Berhasil Lolos Seleksi Timur Tengah         |  Juara 1 KSM Tingkat Provinsi      |
|  Ringkasan dua baris mengenai pencapaian...  |  --------------------------------  |
|                                              |  KAJIAN ILMIAH                     |
|                                              |  Urgensi Menjaga Adab Penuntut...  |
+-----------------------------------------------------------------------------------+
|  AGENDA TERDEKAT                     |  GALERI KEGIATAN SANTRI                    |
|--------------------------------------|--------------------------------------------|
|  [18 NOV]  Tasmi' Akbar Juz 29 & 30  |  +------------------+ +------------------+ |
|  [01 DES]  Penilaian Akhir Semester  |  |  [Foto Album 1]  | |  [Foto Album 2]  | |
|  [20 DES]  Penerimaan Rapor          |  +------------------+ +------------------+ |
|  [ Kalender Akademik Lengkap -> ]    |  [ Jelajahi Semua Galeri -> ]              |
+-----------------------------------------------------------------------------------+
```

## 3.6. Banner CTA PPDB & Footer Institusi
```text
+-----------------------------------------------------------------------------------+
|  PENERIMAAN PESERTA DIDIK BARU (PPDB)                                             |
|  Bergabunglah Menjadi Bagian dari Keluarga Besar          [ Daftar Online -> ]    |
|  MA Ihya' As-Sunnah Singkut Tahun Ajaran 2026/2027.       [ Hubungi Panitia ]     |
+-----------------------------------------------------------------------------------+
|  [Logo] MA IHYA' AS-SUNNAH SINGKUT    |  PROFIL          |  AKADEMIK & INFO       |
|  Jl. Poros Singkut, Kec. Singkut,     |  Sejarah         |  Kurikulum Terpadu     |
|  Kab. Sarolangun, Provinsi Jambi.     |  Visi & Misi     |  Program Tahfidz       |
|  Telp/WA : +62 812-XXXX-XXXX          |  Direktori GTK   |  Info PPDB             |
|  Email   : info@maihyaassunnah.sch.id |  Fasilitas       |  Pusat Unduhan         |
|-----------------------------------------------------------------------------------|
|  © 2026 MA Ihya' As-Sunnah Singkut. Hak Cipta Dilindungi.       [Portal Admin]    |
+-----------------------------------------------------------------------------------+
```

---

# BAGIAN 4: WIREFRAME PANEL ADMIN CMS (SUPER ADMIN VS ADMIN)

## 4.1. Perbandingan Sidebar Navigasi

```text
SIDEBAR: SUPER ADMIN                        SIDEBAR: ADMIN (HUMAS / OPERATOR)
+----------------------------------+        +----------------------------------+
| [Logo] MA IHYA' AS-SUNNAH        |        | [Logo] MA IHYA' AS-SUNNAH        |
|        CMS PANEL • SUPER ADMIN   |        |        CMS PANEL • ADMIN HUMAS   |
+----------------------------------+        +----------------------------------+
| UTAMA                            |        | UTAMA                            |
|  [■] Dashboard & Analitik        |        |  [■] Dashboard Ringkas           |
|                                  |        |                                  |
| MANAJEMEN KONTEN                 |        | MANAJEMEN KONTEN                 |
|  [■] Warta & Pengumuman          |        |  [■] Warta & Pengumuman          |
|  [■] Halaman Profil & Akademik   |        |  [■] Halaman Profil & Akademik   |
|  [■] Direktori Guru & Staf (GTK) |        |  [■] Direktori Guru & Staf (GTK) |
|  [■] Galeri & Pustaka Media      |        |  [■] Galeri & Pustaka Media      |
|  [■] Agenda & Pusat Unduhan      |        |  [■] Agenda & Pusat Unduhan      |
|                                  |        |                                  |
| PENERIMAAN SANTRI                |        | PENERIMAAN SANTRI                |
|  [■] PPDB Online         [12]    |        |  [■] Verifikasi PPDB     [12]    |
|                                  |        |                                  |
| PENGATURAN SISTEM (KHUSUS SUPER) |        +----------------------------------+
|  [■] Tampilan Beranda & Identitas|        | [Avatar] Siti Aminah, S.Pd.      |
|  [■] Manajemen Akun Admin        |        |          Admin Konten [Keluar]   |
|  [■] Audit Trail / Log Aktivitas |        +----------------------------------+
+----------------------------------+
| [Avatar] Ust. Ahmad Fauzi        |
|          Super Admin  [Keluar]   |
+----------------------------------+
```

## 4.2. Wireframe Dashboard Super Admin
```text
+---------------------------------------------------------------------------------------------------+
| SIDEBAR | TOPBAR:  Dashboard & Analitik                          [Lihat Website ↗]  [+ Tulis Warta]|
|         |-----------------------------------------------------------------------------------------|
|         |  RINGKASAN DATA MADRASAH                                                                |
|         |  +--------------------+  +--------------------+  +--------------------+  +------------+ |
|         |  | Pendaftar PPDB     |  | Perlu Verifikasi   |  | Total Warta Terbit |  | Pengunjung | |
|         |  | 148 Santri         |  | 12 Berkas          |  | 64 Artikel         |  | 3.420 /bln | |
|         |  +--------------------+  +--------------------+  +--------------------+  +------------+ |
|         |                                                                                         |
|         |  ANTREAN VERIFIKASI PPDB TERBARU               |  LOG AKTIVITAS SISTEM (AUDIT TRAIL)    |
|         |  +------------------------------------------+  |  +-----------------------------------+ |
|         |  | No. Reg    | Nama Calon     | Status     |  |  | 10:15 • Siti Aminah (Admin)       | |
|         |  | PPDB-0148  | M. Zaki Al-F   | [Pending]  |  |  | Memperbarui artikel "Juara KSM"   | |
|         |  | PPDB-0147  | Aisyah Humaira | [Pending]  |  |  | --------------------------------- | |
|         |  | PPDB-0146  | Salman Farisi  | [Revisi]   |  |  | 09:40 • Ust. Ahmad (Super Admin)  | |
|         |  | [Kelola Semua Data PPDB ->]              |  |  | Mengubah banner Hero Beranda      | |
|         |  +------------------------------------------+  |  +-----------------------------------+ |
+---------------------------------------------------------------------------------------------------+
```

## 4.3. Wireframe Modul Khusus Super Admin & Verifikasi PPDB

### A. Pengaturan Tampilan Beranda (`site_settings`) — *Khusus Super Admin*
```text
+---------------------------------------------------------------------------------------------------+
| PENGATURAN TAMPILAN & IDENTITAS MADRASAH                                    [Simpan Perubahan]    |
|---------------------------------------------------------------------------------------------------|
| Tab: [ Identitas & Kontak ]  [ Hero Beranda ]  [ Statistik ]  [ Kalam Mudir ]  [ SEO Global ]     |
|---------------------------------------------------------------------------------------------------|
| Label Atas (Eyebrow Text)                                                                         |
| [ AKREDITASI A • MADRASAH BERBASIS PESANTREN                                                  ]   |
|                                                                                                   |
| Judul Utama (Hero Headline)                                                                       |
| [ Membentuk Generasi Faqih fiddin & Unggul dalam Sains Modern.                                ]   |
|                                                                                                   |
| Foto Utama Hero (Rasio 4:5 - Otomatis dikonversi ke WebP)                                         |
| +----------------------+  [ Ganti Foto dari Pustaka Media ]                                       |
| | [Preview Foto Hero]  |  Caption Foto: [ Suasana halaqah tahfidz pagi di masjid madrasah     ]   |
| +----------------------+                                                                          |
+---------------------------------------------------------------------------------------------------+
```

### B. Slide-Over Verifikasi PPDB Online — *Super Admin & Admin*
```text
+-------------------------------------------------------------+-------------------------------------+
| DAFTAR PENDAFTAR PPDB (TA 2026/2027 - GELOMBANG 1)          | DETAIL & VERIFIKASI BERKAS      [X] |
|-------------------------------------------------------------|-------------------------------------|
| [Filter Status v] [Program v] [Export Excel*]               | No. Reg : PPDB-2026-0148            |
|                                                             | Nama    : Muhammad Zaki Al-Fatih    |
| PPDB-2026-0148  | M. Zaki Al-Fatih      | [Pending]  ->     | NISN    : 0098123456                |
| PPDB-2026-0147  | Aisyah Humaira        | [Pending]         | Asal    : MTsN 1 Sarolangun         |
| PPDB-2026-0146  | Salman Farisi      | [Revisi]          | Program : Takhassus Tahfidz         |
|                                                             | WA Ortu : 0812-74XX-XXXX [Chat WA]  |
| *Catatan: Tombol Export Excel hanya muncul untuk Super Admin|                                     |
|                                                             | BERKAS PERSYARATAN:                 |
|                                                             | • Kartu Keluarga (KK)    [Lihat PDF]|
|                                                             | • Akta Kelahiran         [Lihat PDF]|
|                                                             | • Pas Foto 3x4           [Lihat JPG]|
|                                                             |                                     |
|                                                             | KEPUTUSAN VERIFIKASI:               |
|                                                             | Status: [ Terverifikasi Lengkap v ] |
|                                                             | Catatan: [ Berkas lengkap...      ] |
|                                                             | [ Simpan Status Verifikasi ]        |
+-------------------------------------------------------------+-------------------------------------+
```