# Product Requirements Document (PRD): Home / Hero Section & Responsive Navigation
## Babak I: Lanskap Nusantara (Act I: The Living Landscape)

- **Status:** Approved & Updated (Post-Review)
- **Komponen Utama:**
  - Hero Backdrop & Scroll Affordance: `src/features/home/components/hero.tsx`
  - Hero Editorial Content: `src/features/home/components/hero-content.tsx`
  - Atmospheric Mist: `src/features/home/components/hero-atmospheric-mist.tsx`
  - Floating Navbar: `src/components/layout/navbar.tsx`
- **Design Reference:** `DESIGN.md` (Nusantara Romanticism & Apple HIG)
- **Scope:** Halaman Utama (`/`) — Section Hero (Act I) & Navigasi Global

---

## 1. Ringkasan & Visi Kreatif (Executive Summary)

Hero section adalah impresi pertama pengunjung saat membuka portofolio Ferdinand Ignatius Surya. Mengusung konsep **"The Living Archipelago"** dengan filosofi brand:
> *"Rooted in Wisdom, Shaped by Creation."*

Tujuan utama dari spesifikasi ini adalah:
1. Menghadirkan portal pembuka **Nusantara Romanticism** yang murni dan kontemplatif (70% Alam : 30% Peradaban) tanpa tombol CTA yang memecah fokus visual dari lukisan Raden Saleh.
2. Menyampaikan identitas profesional Ferdinand Ignatius Surya secara langsung, berkarakter, dan berwibawa (*Software Engineer & System Builder*).
3. Memastikan tampilan sepenuhnya fluid dan proporsional di seluruh rentang viewport (`320px` mobile hingga layar desktop ultrawide `4K`), dengan tinggi stabil `min-h-[100dvh]` bebas loncatan layout akibat address bar seluler.
4. Menyediakan **Floating Glassmorphism Navbar** responsif yang tersembunyi di puncak Hero (`scrollY === 0`) dan muncul halus saat pengunjung mulai menggulir (`scrollY > 0`), dilengkapi **Mobile Menu Drawer** berstandar Apple HIG (`>= 44×44px` tap target).
5. Menjamin standar aksesibilitas **WCAG AA** (kontras teks dengan *Adaptive Readability Veil*), dukungan `prefers-reduced-motion`, dan ruang aman bawah layar untuk indikator *Scroll* serta maskot companion **Wira**.

---

## 2. Struktur Visual & Estetika (Art Direction & Responsive Canvas)

### 2.1 Master Artwork Backdrop & Dynamic Viewport
- **Karya Seni:** *Javanese Landscape with Gunung Merapi and Horseman* (ca. 1867) oleh Raden Sarief Bustaman Saleh.
- **Path Asset:** `/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg`.
- **Viewport Height:** Menggunakan `min-h-[100dvh]` agar tinggi section stabil saat browser seluler (Safari iOS / Chrome Android) memunculkan atau menyembunyikan address bar.
- **Focal Alignment Responsif:**
  - Mobile Portrait: `object-cover object-[35%_bottom]` agar siluet Gunung Merapi dan figur penunggang kuda tetap terbingkai harmonis di layar sempit.
  - Desktop (`sm+`): `sm:object-bottom` dengan cakupan panorama penuh.
- **Color Grading:** Saturasi halus (`saturate-[0.95]`), kontras seimbang (`contrast-[1.05]`), opasitas `90%`.
- **Adaptive Gradient Veil (Kontras WCAG AA):**
  - Mobile: `bg-gradient-to-t from-background/90 via-background/60 to-background/30` yang melindungi seluruh area baca teks secara vertikal.
  - Desktop (`sm+`): `sm:bg-gradient-to-r sm:from-background/70 sm:via-background/40 sm:to-background/25` pada sisi kiri agar detail lukisan di sisi kanan tetap terekspos.
  - Transisi Bawah: `h-28 bg-gradient-to-t from-background to-transparent` menyatu tanpa batas (*seamless blend*) menuju section berikutnya (About).

### 2.2 Efek Atmosferik (Atmospheric Mist)
- **Komponen:** `AtmosphericMist` (`src/features/home/components/hero-atmospheric-mist.tsx`).
- **Lapisan 1 (Primary Ambient Drift):** Radial gradient dari `sage-mist/20` dan `warm-parchment/15` bergerak perlahan di sumbu X (siklus 22 detik).
- **Lapisan 2 (Warm Sunlight Counter-flow):** Radial gradient dari `antique-gold/15` dan `soft-ivory/10` bergerak berlawanan arah (siklus 30 detik).
- **Fallback Reduced Motion:** Otomatis beralih ke ambient radial statis beropasitas `40%` saat `prefers-reduced-motion` aktif.

---

## 3. Komposisi Konten Responsif (Responsive Content Hierarchy)

Konten disusun dalam `HeroContent` (`src/features/home/components/hero-content.tsx`) dan dibungkus oleh `PageContainer` agar selaras dengan grid Navbar — **tanpa tombol CTA**, fokus pada tipografi editorial murni:

| Elemen | Komponen / Tag | Spesifikasi Mobile | Spesifikasi Desktop (`sm+`) | Konten ID / EN |
|---|---|---|---|---|
| **Editorial Tag** | Pill + `EditorialLabel` + `Sparkles` | `text-[10px] tracking-[0.18em] px-3 py-1` | `sm:text-[11px] sm:tracking-[0.2em] sm:px-4 sm:py-1.5` | `Babak I — Lanskap Nusantara` / `Act I — The Living Landscape` |
| **Headline Nama** | `DisplayHeading as="h1"` | `text-4xl tracking-tight leading-[1.08] break-words` | `sm:text-6xl md:text-7xl lg:text-8xl` | `Ferdinand Ignatius Surya` |
| **Philosophical Motto** | `<p className="font-display">` | `text-lg italic text-antique-gold leading-snug` | `sm:text-2xl md:text-3xl` | *Rooted in Wisdom, Shaped by Creation* |
| **Archetype Role** | `BodyCopy size="lg"` | `text-sm text-foreground/80 font-medium` | `sm:text-base md:text-lg` | *Software Engineer & System Builder* |

---

## 4. Sistem Navigasi Responsif (Floating Responsive Navbar)

Komponen: `src/components/layout/navbar.tsx`

### 4.1 Perilaku Muncul & Desain Floating Pill
- **Scroll-Reveal Visibility:** Tersembunyi di puncak Hero (`scrollY === 0`) agar lukisan Raden Saleh tampil utuh tanpa halangan; muncul halus dengan transisi opacity/slide segera setelah pengunjung mulai menggulir (`scrollY > 0`).
- **Tampilan Desktop (`md+`):**
  - Bentuk kapsul mengambang (`rounded-full`) dengan glassmorphism (`backdrop-blur-xl`, border tipis transparan).
  - Menu horizontal: `Home` (`#landscape`), `About` (`#about`), `Works` (`#projects`), `Contact` (`#contact`) dengan indikator aktif warna `terracotta`.
- **Tampilan Seluler (`< md`):**
  - Monogram brand `ferdignatius` di sisi kiri.
  - Tombol kontrol ringkas di sisi kanan (`EN/ID`, `Audio On/Off`, `Theme Dark/Light`) serta tombol Hamburger / Close (`Menu` / `X`).
- **Mobile Navigation Drawer (Dynamic Island Style):**
  - Saat tombol menu ditekan, navbar bertransisi mulus dari `rounded-full` menjadi `rounded-3xl` menggunakan `motion/react`.
  - Daftar navigasi vertikal lengkap dengan feedback aktif (`bg-terracotta/15 text-terracotta`) dan tinggi tap target minimum `44px`.
  - **Auto-Close:** Otomatis tertutup saat salah satu link diklik, klik di luar navbar (*outside-click*), atau menekan tombol `Escape`.

---

## 5. Indikator Interaksi & Zona Aman Companion

### 5.1 Scroll Down Affordance
- **Elemen:** Mouse scroll indicator di posisi `bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2` (tengah bawah).
- **Label:** `SCROLL` (uppercase, `font-mono`, `tracking-widest`, `text-[10px]`).
- **Visual Pill:** Border `rounded-full` dengan animasi `animate-bounce` pada dot `terracotta` (nonaktif jika `prefers-reduced-motion` aktif).
- **Visibilitas:** Tampil pada **semua ukuran layar (`flex`)** — termasuk mobile — karena Hero tidak lagi memiliki tombol CTA yang berpotensi tumpang tindih.
- **Koordinasi dengan Maskot Wira (`prd/chatbot.md`):** Elemen indikator *Scroll* diberi atribut `data-companion-avoid` agar saat maskot **Wira** bereksplorasi horizontal di rel bawah, ia tidak menutupi indikator *Scroll* di tengah maupun bertabrakan di pojok kanan bawah.

### 5.2 Motion & Internasionalisasi (i18n)
- **Staggered Entrance:** Menggunakan `motion/react` (`staggerChildren: 0.15s`, `delayChildren: 0.1s`, durasi `0.8s`, easing `[0.16, 1, 0.3, 1]`). Jika `useReducedMotion()` bernilai `true`, durasi dipangkas ke `0.01s` tanpa pergeseran koordinat Y.
- **Bilingual Support:** Terintegrasi dengan `useLocale()` (`id` dan `en`) tanpa layout shift (`CLS = 0`).

---

## 6. Kriteria Penerimaan & Status Verifikasi (Acceptance Criteria)

- [x] **Hero Canvas Imersif:** Karya Raden Saleh tampil dengan komposisi seimbang (`object-[35%_bottom] sm:object-bottom`) tanpa distorsi.
- [x] **100dvh Dynamic Viewport:** Bebas loncatan layout (`CLS = 0`) saat address bar browser mobile muncul atau tersembunyi.
- [x] **Kontras Teks WCAG AA:** Adaptive gradient veil memastikan nama dan narasi terbaca jelas pada semua variasi tema.
- [x] **Navbar Scroll-Reveal & Mobile Drawer:** Tersembunyi di `scrollY === 0`, muncul di `scrollY > 0`, mobile drawer responsif terhadap klik link, outside-click, dan `Escape`.
- [x] **Zero Horizontal Overflow:** Bebas scrollbar horizontal pada resolusi `320px` hingga `1440px+`.
- [x] **Accessibility & Reduced Motion:** Lolos navigasi keyboard, focus ring jelas, dan patuh pada `prefers-reduced-motion`.
- [ ] **Pure Editorial Hero (Tanpa CTA) + Mobile Scroll Indicator:** Hapus kedua tombol CTA dari `hero-content.tsx` dan tampilkan indikator `Scroll` di mobile (`flex` + `data-companion-avoid`) di `hero.tsx`.
- [ ] **Cleanup `navbar.tsx`:** Hapus duplikasi baris import/className yang tersisa dari edit sebelumnya di `src/components/layout/navbar.tsx` dan verifikasi `tsc --noEmit` + `vite build`.
