const fs = require('fs');
const path = require('path');

function createSvg(title, subtitle, width = 800, height = 600, pattern = 'geom') {
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F3D2E"/>
      <stop offset="100%" stop-color="#0A291E"/>
    </linearGradient>
    <pattern id="islamicPattern" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="#C5A059" stroke-width="0.8" stroke-opacity="0.2"/>
      <circle cx="30" cy="30" r="12" fill="none" stroke="#C5A059" stroke-width="0.8" stroke-opacity="0.25"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
  <rect width="${width}" height="${height}" fill="url(#islamicPattern)"/>
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="#C5A059" stroke-width="1" stroke-opacity="0.4"/>
  <rect x="30" y="30" width="${width - 60}" height="${height - 60}" fill="none" stroke="#C5A059" stroke-width="0.5" stroke-opacity="0.2"/>
  
  <g transform="translate(${width / 2}, ${height / 2 - 20})" text-anchor="middle">
    <!-- Emblem -->
    <circle cx="0" cy="-45" r="28" fill="#0A291E" stroke="#C5A059" stroke-width="1.5"/>
    <path d="M-12 -45 L0 -60 L12 -45 L0 -30 Z" fill="#C5A059" fill-opacity="0.8"/>
    <text x="0" y="20" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FAF9F6" letter-spacing="0.5">${title}</text>
    <text x="0" y="48" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" fill="#C5A059" letter-spacing="1.2">${subtitle}</text>
  </g>
</svg>`;
}

const images = [
  { p: 'public/images/hero-santri.jpg', t: "MA IHYA' AS-SUNNAH", s: "HALAQAH TAHFIDZ & SAINS MODERN", w: 800, h: 1000 },
  { p: 'public/images/kepala-madrasah.jpg', t: "USTADZ H. MUHAMMAD RIDWAN, LC., M.PD.", s: "KEPALA MA IHYA' AS-SUNNAH SINGKUT", w: 600, h: 800 },
  { p: 'public/images/prestasi-madinah.jpg', t: "PRESTASI BEASISWA UIM", s: "UNIVERSITAS ISLAM MADINAH 2026", w: 800, h: 500 },
  { p: 'public/images/ujian-semester.jpg', t: "PENILAIAN AKHIR SEMESTER", s: "KURIKULUM KEMENAG & DINIYAH", w: 800, h: 500 },
  { p: 'public/images/kajian-adab.jpg', t: "KAJIAN ILMIAH SANTRI", s: "ADAB PENUNTUT ILMU SYAR'I", w: 800, h: 500 },
  { p: 'public/images/prestasi-ksm.jpg', t: "JUARA 1 KSM FISIKA", s: "KOMPETISI SAINS MADRASAH", w: 800, h: 500 },
  { p: 'public/images/staff/ridwan.jpg', t: "Ust. H. M. Ridwan, Lc.", s: "Kepala Madrasah", w: 400, h: 500 },
  { p: 'public/images/staff/fauzi.jpg', t: "Ust. Ahmad Fauzi, M.Ag.", s: "Waka Kurikulum", w: 400, h: 500 },
  { p: 'public/images/staff/abdullah.jpg', t: "Ust. Abdullah, Al-Hafizh", s: "Koord. Tahfidz 30 Juz", w: 400, h: 500 },
  { p: 'public/images/staff/aminah.jpg', t: "Ustzh. Siti Aminah, M.Pd.", s: "Ketua Lab Sains & Fisika", w: 400, h: 500 },
  { p: 'public/images/staff/burhan.jpg', t: "Ust. Burhanuddin, S.Pd.I.", s: "Waka Kesiswaan", w: 400, h: 500 },
  { p: 'public/images/gallery/halaqah.jpg', t: "Halaqah Tahfidz Subuh", s: "Setoran Mutqin Asrama", w: 600, h: 450 },
  { p: 'public/images/gallery/lab-sains.jpg', t: "Praktikum Laboratorium", s: "Riset Sains Madrasah", w: 600, h: 450 },
  { p: 'public/images/gallery/memanah.jpg', t: "Olahraga Memanah & Thifan", s: "Ekstrakurikuler Sunnah", w: 600, h: 450 },
  { p: 'public/images/gallery/perpustakaan.jpg', t: "Perpustakaan Turats", s: "Khazanah Kitab & Digital", w: 600, h: 450 },
];

images.forEach(({ p, t, s, w, h }) => {
  const dir = path.dirname(p);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(p, createSvg(t, s, w, h), 'utf8');
});

console.log('All image assets created successfully.');
