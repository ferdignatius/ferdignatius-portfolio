# Product Requirements Document (PRD): Home / Hero Section
## Babak I: Lanskap Nusantara (Act I: The Living Landscape)

- **Status:** Implemented & Approved (Baseline Reference)
- **Komponen Utama:** `src/features/home/components/hero.tsx`
- **Design Reference:** `DESIGN.md` (Nusantara Romanticism & Apple HIG)
- **Scope:** Halaman Utama (`/`) — Section Hero (Act I)

---

## 1. Ringkasan & Visi Kreatif (Executive Summary)

Hero section adalah impresi pertama pengunjung saat membuka portofolio Ferdinand Ignatius Surya. Mengusung konsep **"The Living Archipelago"** dengan filosofi brand:
> *"Rooted in Wisdom, Shaped by Creation."*

Tujuan utama dari hero section ini adalah:
1. Menghadirkan portal imersif bernuansa **Nusantara Romanticism** yang memadukan keagungan lanskap alam Nusantara abad ke-19 karya Raden Saleh dengan sentuhan rekayasa perangkat lunak modern.
2. Menyampaikan identitas profesional Ferdinand Ignatius Surya secara langsung, berkarakter, dan berwibawa (*Software Engineer & System Builder*).
3. Memberikan alur interaksi awal berstandar **Apple-grade HIG** melalui motion spring physics, umpan balik taktil mikro (*tactile feedback*), dan tipografi editorial presisi.
4. Menjamin standar aksesibilitas tinggi (**WCAG AA**) dan kepatuhan penuh terhadap preferensi `prefers-reduced-motion`.

---

## 2. Struktur Visual & Estetika (Art Direction)

Mengikuti prinsip rasio visual **70% Alam : 30% Peradaban**:

### 2.1 Master Artwork Backdrop
- **Karya Seni:** *Javanese Landscape with Gunung Merapi and Horseman* (ca. 1867) oleh Raden Sarief Bustaman Saleh.
- **Path Asset:** `/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg`.
- **Posisi Kanvas:** `object-cover object-bottom` untuk menonjolkan detail foreground (penunggang kuda, vegetasi tropis) serta latar belakang megah Gunung Merapi dan langit atmosferik.
- **Color Grading:** Saturasi halus (`saturate-[0.95]`), kontras seimbang (`contrast-[1.05]`), dan opasitas 90% menyatu dengan background tema.
- **Gradient Veil (Readability Shield):**
  - Horizontal: `bg-gradient-to-r from-background/60 via-background/30 to-background/25` pada sisi kiri untuk menjaga kontras teks WCAG AA tanpa menutupi keindahan lukisan.
  - Vertical bottom: `bg-gradient-to-t from-background to-transparent` (h-28) agar transisi menuju section berikutnya (Act II: Wisdom in Patterns) mengalir natural (*seamless blending*).

### 2.2 Efek Atmosferik (Atmospheric Mist)
- **Komponen:** `AtmosphericMist` (`src/features/home/components/hero-atmospheric-mist.tsx`).
- **Lapisan 1 (Primary Ambient Drift):** Radial gradient dari `sage-mist/20` dan `warm-parchment/15` yang bergerak perlahan di sumbu X dengan siklus 22 detik.
- **Lapisan 2 (Warm Sunlight Counter-flow):** Radial gradient dari `antique-gold/15` dan `soft-ivory/10` bergerak berlawanan arah dengan siklus 30 detik.
- **Aksesibilitas:** Menghilangkan looping motion saat pengguna mengaktifkan `prefers-reduced-motion`, beralih ke ambient radial statis beropasitas 40%.

---

## 3. Komposisi Konten & Tipografi (Content Hierarchy)

Konten disusun secara modular dalam `HeroContent` (`src/features/home/components/hero-content.tsx`) dan dibungkus oleh `PageContainer` agar selaras dengan grid Navbar:

| Elemen | Komponen / Tag | Spesifikasi Tipografi & Gaya | Konten ID | Konten EN |
|---|---|---|---|---|
| **Editorial Tag** | Pill Container + `EditorialLabel` + `Sparkles` | `text-[11px] font-mono tracking-[0.2em]`, border `forest-ink/10`, background `soft-ivory/80` (blur-md) | `Babak I — Lanskap Nusantara` | `Act I — The Living Landscape` |
| **Headline Nama** | `DisplayHeading as="h1"` | Cormorant Garamond, responsive size: `text-5xl sm:text-6xl md:text-7xl lg:text-8xl`, tracking tight | `Ferdinand Ignatius Surya` | `Ferdinand Ignatius Surya` |
| **Philosophical Motto** | `<p className="font-display">` | Italic Cormorant Garamond, `text-xl sm:text-2xl md:text-3xl`, warna `antique-gold` | *Rooted in Wisdom, Shaped by Creation* | *Rooted in Wisdom, Shaped by Creation* |
| **Archetype Role** | `BodyCopy size="lg"` | Manrope / Sans-serif, `font-medium text-foreground/80` | *Software Engineer & System Builder* | *Software Engineer & System Builder* |
| **Primary CTA** | `MagneticButton variant="default"` | Deep Charcoal background, Soft Ivory text, icon `ArrowDown`, Apple tactile hover & active spring | `Jelajahi Perjalanan` (href: `#wisdom`) | `Explore Journey` (href: `#wisdom`) |
| **Secondary CTA** | `MagneticButton variant="outline"` | Subtle border, backdrop blur, hover fill | `Karya Rekayasa` (href: `#projects`) | `Engineering Works` (href: `#projects`) |

---

## 4. Indikator Interaksi (Scroll Down Affordance)

- **Elemen:** Mouse indicator di posisi `bottom-8 left-1/2 -translate-x-1/2`.
- **Label:** `SCROLL` (uppercase, `font-mono`, `tracking-widest`, `text-[10px]`).
- **Visual Pill:** Border rounded-full dengan animasi `animate-bounce` pada dot `terracotta`.
- **Fungsi:** Menuntun perhatian pengunjung ke babak selanjutnya.

---

## 5. Spesifikasi Teknis & Interaksi (Technical & Motion Specs)

### 5.1 Motion & Animasi Masuk
- Menggunakan `motion/react` dengan teknik staggered entrance:
  - Container stagger: `staggerChildren: 0.15s`, delay awal: `0.1s`.
  - Item transition: transisi Y dari `20px` ke `0`, durasi `0.8s`, kurva easing Apple standard `[0.16, 1, 0.3, 1]`.
- Saat `useReducedMotion()` bernilai `true`: durasi dipangkas ke `0.01s` tanpa pergeseran koordinat Y (`y: 0`).

### 5.2 Micro-Interactions (Apple-Grade HIG)
- `MagneticButton`:
  - Physics damping pada kursor (`useSpring` damping: 15, stiffness: 150).
  - Taktil klik responsif dengan kelas `active:scale-[0.98]`.
  - Ukuran target sentuh mematuhi minimum 44×44px untuk kenyamanan perangkat mobile.

### 5.3 Internasionalisasi (i18n)
- Terintegrasi langsung dengan `useLocale()` (`id` dan `en`).
- Transisi bahasa instan tanpa layout shift (CLS 0).

---

## 6. Kriteria Penerimaan & Status Verifikasi (Acceptance Criteria)

- [x] **Hero Canvas Imersif:** Karya Raden Saleh tampil dengan komposisi seimbang tanpa peregangan distorsif.
- [x] **Kontras Teks WCAG AA:** Gradien pelindung memastikan nama dan tombol terbaca jelas pada semua resolusi layar dan variasi tema.
- [x] **Bilingual Support:** Kategori, motto, dan label tombol merespons toggle bahasa `id` dan `en`.
- [x] **Responsive Mobile First:** Mulai dari layar 360px hingga ultrawide 4K, layout tidak overflow dan tetap harmonis.
- [x] **Accessibility & Reduced Motion:** Lolos navigasi keyboard (focus ring terlihat) dan patuh pada preferensi reduced motion di tingkat sistem operasi.
- [x] **No Layout Shifts (CLS):** Dimensi gambar backdrop dan typography scale terkunci rapi tanpa loncatan render.

