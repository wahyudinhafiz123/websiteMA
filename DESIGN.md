# DESIGN.md — Panduan Arah Desain & Identitas Visual
**Proyek:** Website Resmi & CMS Madrasah Aliyah (MA) Ihya' As-Sunnah Singkut  
**Standar Kualitas:** anti-slop (Filter Kualitas & Anti-AI Slop)  
**Dial:** ENERGY 2 / RHYTHM 2 / MOTION 1

---

## 1. Identitas & Karakter Desain (Soul & Personality)
* **Entitas:** Madrasah Aliyah Ihya' As-Sunnah Singkut (Sarolangun, Jambi).
* **Karakter:** Berwibawa, Islami otentik, akademis, teduh, modern editorial. Menghadirkan marwah pendidikan Islam berkualitas tinggi yang memadukan kurikulum Kemenag/Nasional dengan kepesantrenan (Diniyah, Tahfidz Al-Qur'an, dan Bahasa Arab).
* **Anti-Slop Statement:** Menolak desain klise AI (gradasi ungu-biru neon, kartu seragam membosankan 3-kolom, ilustrasi vektor kartun/blob generik, ikon sparkle/bintang sihir tanpa makna, dan testimoni fiktif).

---

## 2. Palet Warna Terkurasi (Curated Color Palette)

| Peran | Nama Warna | Kode HEX | Karakter & Penggunaan |
| :--- | :--- | :--- | :--- |
| **Primary** | Deep Emerald Green | `#0F3D2E` | Warna identitas utama: wibawa, ketenangan, pertumbuhan, dan nilai keislaman. Digunakan untuk navbar, heading utama, dan elemen penegas. |
| **Primary Dark** | Forest Night | `#0A291E` | Shade lebih dalam untuk footer, border kontras tinggi, dan state hover gelap. |
| **Secondary / Accent** | Muted Champagne Gold | `#C5A059` | Sentuhan elegan dan prestisius: border aksen, penanda pilar aktif, badge kategori terkurasi. |
| **Accent Hover** | Warm Ochre | `#B38E46` | State interaksi untuk elemen beraksen emas. |
| **Neutral Canvas** | Warm Alabaster | `#FAF9F6` | Latar belakang halaman utama; hangat di mata, menghindari putih silau `#FFFFFF` polos. |
| **Surface Card** | Soft Sand White | `#FFFFFF` | Permukaan kartu dengan garis tepi halus (`1px solid #E5E2DC`). |
| **Neutral Muted** | Warm Linen | `#F3F1EC` | Latar selang-seling untuk kontras bagian tertentu. |
| **Text Primary** | Charcoal Slate | `#1E242B` | Teks utama dengan tingkat keterbacaan tinggi; bukan hitam pekat `#000000`. |
| **Text Muted** | Stone Slate | `#55606D` | Teks pendukung, caption, dan meta informasi (rasio kontras WCAG AA min 4.5:1). |
| **Border Subtle** | Muted Sand Line | `#E5E2DC` | Garis pembatas editorial yang tipis dan tegas, bukan bayangan tebal. |

---

## 3. Tipografi Editorial (Typography)

* **Font Utama Seluruh Website & CMS (Heading & Body Text):**
  * Font Family: `Plus Jakarta Sans`, dengan fallback `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, sans-serif.
  * Karakter: Sangat bersih, modern, tegas, dengan legibilitas superior pada layar perangkat mobile maupun desktop.
  * Alasan Pemilihan (R-06): Plus Jakarta Sans memberikan keseragaman visual (*visual consistency*) yang rapi dan profesional di seluruh modul publik madrasah dan panel kontrol CMS.
  * Bobot: `font-bold` (700) / `font-extrabold` (800) untuk Heading, `font-semibold` (600) untuk label/sub-judul, dan `font-normal` (400) / `font-medium` (500) untuk teks bodi dengan *line-height* `1.65`–`1.75`.
* **Aksen Kaligrafi / Teks Arab:**
  * Font Family: `Amiri` atau `Scheherazade New` untuk ayat Al-Qur'an, hadits, dan kutipan bahasa Arab.

---

## 4. Komposisi & Ritme Tata Letak (Layout & Rhythm)
* **Hero Asimetris (Editorial Split):** 
  Kombinasi teks headline berwibawa di kiri dengan rasio visual editorial di kanan (foto asli kegiatan halaqah santri, bukan mockup floating 3D).
* **Whitespace Fungsional:**
  Ruang kosong digunakan sebagai pemisah logis antar modul, menciptakan kesan lega dan mudah dicerna oleh calon wali santri maupun asatidz.
* **Foto Otentik:**
  Menggunakan rasio aspek konsisten (4:5 untuk potret pimpinan/santri, 16:9 untuk warta kegiatan) dengan bingkai halus `1px solid #E5E2DC`, bukan ilustrasi kartun generik.
* **Ikonografi Fungsional:**
  Menggunakan ikon yang benar-benar relevan dengan pendidikan (kitab, toga akademik, kalender, gedung, verifikasi berkas). Dilarang memasang ikon bintang sihir, sparkle, petir, atau robot tanpa fungsi.

---

## 5. Standar Interaksi & Aksesibilitas (anti-slop Compliance)
* **Tanpa Em Dash (`—`):** Semua teks salinan (copywriting) menggunakan tanda baca alami: koma, titik, titik dua, atau kurung.
* **Kontras Warna WCAG AA:** Rasio kontras teks normal minimal 4.5:1, teks besar minimal 3:1.
* **State Interaktif Lengkap:** Setiap tombol dan input wajib memiliki state `hover`, `focus-visible`, `active`, dan `disabled` (dengan `cursor: pointer` atau `cursor: not-allowed`).
* **Navigasi Keyboard:** Semua menu, tab, modal, dan formulir dapat diakses penuh melalui tombol `Tab`, `Enter`, dan `Escape`.
* **Data Jujur:** Statistik dan profil mencerminkan data aktual institusi; jika belum ada data, gunakan penanda placeholder jujur atau sembunyikan modul terkait.

