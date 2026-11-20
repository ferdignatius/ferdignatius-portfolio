# Product Requirements Document (PRD): About Me Page (`/about`)
## Profil Mendalam, Filosofi, Pencapaian, Timeline Karir & Edukasi, CV, & Contact Me

- **Status:** Approved via `/grill-me` — Siap Eksekusi
- **Scope:** Halaman `/about`, Entry Point di Section `#about` (`/`), dan Navigasi Global
- **Design Reference:** `DESIGN.md` (Nusantara Romanticism & Apple-grade in Execution)
- **Komponen & File Terkait:**
  - Route Page: `src/routes/about.tsx`
  - Home About Entry Section: `src/features/about/components/about-section.tsx`
  - Data Dummy Terstruktur: `src/features/about/data/about-data.ts`
  - Sub-komponen Halaman `/about`: `about-toc.tsx`, `about-philosophy.tsx`, `about-achievements.tsx`, `about-timeline.tsx`, `contact-form.tsx`
  - Global Navbar: `src/components/layout/navbar.tsx`

---

## 1. Ringkasan & Tujuan (Objective)

Memberikan halaman khusus **About Me** (`/about`) agar pengunjung dapat mengenal Ferdinand Ignatius Surya secara lebih mendalam tanpa membuat halaman utama (`/`) terlalu panjang dan padat.

Tujuan utama fitur ini:
1. Menyediakan tombol **"See More"** (ID: *"Selengkapnya"*) sebagai **primary CTA** pada section About di halaman utama (`#about`) menuju `/about`, serta **"Download My CV"** sebagai **secondary CTA**.
2. Mengarahkan menu **About** pada Navbar global ke `/about` (sekaligus memastikan menu lain di Navbar menggunakan root-relative hash `/#landscape`, `/#projects`, `/#contact` agar tetap berfungsi dari halaman `/about`).
3. Menyajikan detail lengkap di halaman `/about` dengan urutan: **Intro + Download CV → Filosofi (3 Pilar) → Pencapaian → Timeline Karir & Edukasi → Contact Me (iOS Swipe-to-Compose)**.
4. Menggunakan data dummy terstruktur (`src/features/about/data/about-data.ts`) agar user dapat mengedit isi karir, edukasi, dan pencapaian dengan mudah di kemudian hari.

---

## 2. Entry Points & Navigasi

### 2.1 Section About di Beranda (`src/features/about/components/about-section.tsx`)
- **`primaryCTA`:**
  - Label: `"See More"` (EN) / `"Selengkapnya"` (ID)
  - Target: `/about` (navigasi SPA internal via TanStack Router `<Link>`).
- **`secondaryCTA`:**
  - Label: `"Download My CV"` (EN) / `"Unduh CV Saya"` (ID)
  - Target: `/resume.pdf` (membuka/mengunduh CV PDF).

### 2.2 Global Navbar (`src/components/layout/navbar.tsx`)
- **Link Mapping:**
  - `Home` → `/#landscape`
  - `About` → `/about`
  - `Works` → `/#projects`
  - `Contact` → `/#contact`
- **Perilaku di `/about`:**
  - Navbar selalu tampil (`isVisible = true`) saat berada di route `/about` (tidak tersembunyi di `scrollY === 0` seperti di Hero `/`).
  - Item `About` otomatis berstatus aktif (`activeIndex = 1`) saat `pathname === "/about"`.

---

## 3. Spesifikasi Konten & Urutan Halaman `/about`

Seluruh konten mendukung bilingual (`ID` / `EN` via `useLocale`) serta Light Mode & Wayang Dark Mode.

### 3.1 Editorial Intro & Download My CV (`#about-intro`)
- **Navigasi Kembali:** Tautan *"Back to Home"* / *"Kembali ke Beranda"* menuju `/` (tap target `>= 44px`).
- **Judul & Narasi:**
  - `EditorialLabel`: *"About Me"* / *"Tentang Saya"*
  - `DisplayHeading as="h1"`: **Ferdinand Ignatius Surya**
  - Tagline: *Rooted in Wisdom, Shaped by Creation*
  - Deskripsi ringkas peran (*Software Engineer & System Builder*).
- **Primary Action — Download My CV:**
  - Tombol `MagneticButton` mengarah ke `/resume.pdf` (`target="_blank"`, `rel="noopener noreferrer"`, `download`). File `public/resume.pdf` akan disiapkan langsung oleh user.
- **Secondary Action:**
  - Tombol *"Contact Me"* / *"Hubungi Saya"* melakukan scroll halus ke `#about-contact`.

### 3.2 Filosofi yang Dianut — 3 Pilar Dominan (`AboutPhilosophy` · `#about-philosophy`)
Berfokus pada **3 nilai paling dominan** dari `DESIGN.md` yang paling relevan dan dicari oleh pemberi kerja / engineering team:
1. **Responsibility — Ownership & Reliability** (*Tanggung Jawab*)
   - Mengambil kepemilikan penuh (*end-to-end ownership*) atas kualitas, keamanan, dan keandalan sistem di lingkungan produksi.
2. **Wisdom — Problem-First Engineering** (*Kebijaksanaan*)
   - Memahami akar masalah, dampak bisnis, dan *trade-off* arsitektur sebelum menulis kode (*pragmatic engineering*).
3. **Sustainability — Built to Endure** (*Keberlanjutan*)
   - Mengutamakan fondasi kode yang bersih, mudah dirawat tim (*maintainable*), dan tahan terhadap pertumbuhan skala jangka panjang.

### 3.3 Pencapaian (`AboutAchievements` · `#about-achievements`)
- Grid kartu editorial berisi pencapaian utama (arsitektur, frontend/UX, penghargaan).
- Tiap kartu menampilkan kategori, tahun, judul, deskripsi singkat, dan badge metrik (contoh: `10× Scale`, `WCAG AA`, `Top 3`).

### 3.4 Timeline Karir & Edukasi (`AboutTimeline` · `#about-timeline`)
- **Format:** Satu timeline vertikal kronologis dengan **filter pill** (`All / Career / Education` atau `Semua / Karir / Edukasi`) dengan `aria-pressed` dan ukuran sentuh yang nyaman.
- **Struktur Tiap Item (`TimelineEntry`):**
  - Kategori (`career` | `education`) + ikon (`Briefcase` / `GraduationCap`)
  - Rentang tahun (`period`)
  - Jabatan atau Gelar (`title`)
  - Institusi / Perusahaan & Lokasi (`organization`, `location`)
  - Ringkasan (`summary`) & poin highlight (`highlights`)
- **Sumber Data:** Dummy data bilingual di `src/features/about/data/about-data.ts` (siap diedit langsung oleh user).

### 3.5 Contact Me — iOS Swipe-to-Compose & Email Format (`ContactForm` · `#about-contact`)
- **Tahap 1 — iOS Swipe-to-Action Bar:**
  - Menampilkan kapsul interaktif ala **iOS "Slide to..."** (*"Geser untuk menulis email"* / *"Slide to compose email"*).
  - Knob dapat di-drag ke kanan (`motion/react`). Jika dilepas sebelum threshold (~78%), knob memantul kembali; jika melewati threshold, kapsul membuka **Email Composer** secara halus.
  - Tetap menyediakan fallback klik/keyboard (`Enter`/`Space`) pada tombol aksesibel dan menghormati `prefers-reduced-motion`.
- **Tahap 2 — Email Composer (Format Menulis Email Biasa):**
  - Tata letak menyerupai *email composer* (Apple Mail style) di dalam `Card` editorial:
    - Baris **`To:`** `contact@ferdignatius.com` (read-only pill)
    - Baris **`From:`** input `Nama` & `Email` pengirim
    - Baris **`Subject:`** input `Subjek`
    - Area **`Body:`** kanvas pesan email yang bersih (`Textarea` borderless/minimal)
  - **Validasi (Client-Side):** Memakai primitives shadcn (`Field`, `FieldError`, `Input`, `Textarea`) dengan `data-invalid` dan `aria-invalid`.
  - **Mekanisme `mailto:`:** Saat dikirim, membuka `mailto:contact@ferdignatius.com?subject=...&body=...` dengan format badan email natural seperti menulis email biasa (isi pesan dari user diikuti penutup/signature `— Nama (Email)`).

### 3.6 Daftar Isi Mini (Sticky Editorial TOC — Kanan)
- **Layout Responsif:**
  - Desktop (`lg+`): Grid 2 kolom (`lg:grid-cols-[minmax(0,1fr)_220px] gap-12`), kolom kanan `<aside className="hidden lg:block">` dengan posisi `sticky top-28` agar aman dari Navbar (`top-6`) dan Wira (`bottom-5 right-6`).
  - Mobile & Tablet (`< lg`): Disembunyikan agar konten utama tetap lega.
- **Daftar Item & Scroll-Spy:**
  - `01 · Intro & CV` (`#about-intro`)
  - `02 · Filosofi` (`#about-philosophy`)
  - `03 · Pencapaian` (`#about-achievements`)
  - `04 · Karir & Edukasi` (`#about-timeline`)
  - `05 · Contact Me` (`#about-contact`)
  - Menggunakan `IntersectionObserver` untuk menyorot item aktif (`text-terracotta` + `border-l-2 border-terracotta`) secara otomatis saat user menggulir.
  - Tipografi `font-mono text-xs` dengan garis vertikal tipis (`border-l border-border/60`), mendukung navigasi keyboard, dan klik item melakukan scroll halus (patuh pada `prefers-reduced-motion`).

---

## 4. Standar Kualitas, Aksesibilitas & Verifikasi

- **Desain & Material:** Mematuhi `DESIGN.md` (palet *Warm Parchment*, *Forest Ink*, *Terracotta*, *Antique Gold*, tipografi *Cormorant Garamond*, *Manrope*, *Geist Mono*, serta *Apple Liquid Glass* untuk Navbar & overlay).
- **Aksesibilitas:** Kontras WCAG AA, semantic landmarks (`<header>`, `<section>`, `<ol>`), keyboard navigation penuh, dan menghormati `prefers-reduced-motion`.
- **Verifikasi Saat Eksekusi:**
  1. `bun run generate-routes` (memperbarui `src/routeTree.gen.ts`)
  2. `bun run typecheck` (`tsc --noEmit`)
  3. `bun run build` (`vite build`)
