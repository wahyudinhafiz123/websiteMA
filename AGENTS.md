# Aturan Pengembangan Agent untuk Website MA Ihya' As-Sunnah Singkut

<EXTREMELY_IMPORTANT>
Repositori ini menggunakan aturan patokan standar kualitas dari **anti-slop** (`https://github.com/miqdadbadjuber/anti-slop`).

Untuk seluruh pengerjaan antarmuka pengguna (UI/UX), penulisan teks (copywriting), tata letak mobile, aksesibilitas, dan kode:
1. Baca panduan arah visual di `DESIGN.md` untuk jiwa dan arah desain (warna, tipografi, ritme, mood).
2. Terapkan filter aturan `antislop.md` dan skills di `.agents/skills/antislop*` sebagai filter penjamin kualitas anti-AI-slop.
3. Patuhi aturan Hard Gate (R-01 hingga R-40):
   - Tanpa tanda em dash (`—`) dalam teks copywriting UI (gunakan koma, titik, titik dua, tanda hubung biasa, atau kurung).
   - Seluruh elemen interaktif wajib berfungsi nyata (ada aksi nyata atau navigasi ke target valid).
   - Pastikan kontras teks memenuhi standar WCAG AA (rasio minimal 4.5:1).
   - Pastikan tata letak mobile 100% responsif, tanpa overflow horizontal, ukuran target sentuh minimal 44px.
   - Wajib menyertakan 3 state: Empty State, Loading State, Error State.
   - Terapkan Delivery Gate sebelum penyerahan hasil.
</EXTREMELY_IMPORTANT>


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
