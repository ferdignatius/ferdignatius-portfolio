# Implementation Checklist & Roadmap (TODO)

## The Living Archipelago — Personal Portfolio Website (Ferdinand Ignatius)

Berdasarkan spesifikasi pada `DESIGN.md` dan `prd/PRD.md`.

---

## Ringkasan Progres

- [x] **Fase 1:** Fondasi, Design Tokens & Sistem Tema Nusantara (4/4)
- [x] **Fase 2:** Global Shell, Navigasi & Recruiter Bypass (4/4)
- [ ] **Fase 3:** ACT I — Living Landscape Hero (Layers & Parallax Ditunda) (3/5)
- [ ] **Fase 4:** ACT II — Interactive Wayang Theatre & Alur Refleksi (0/5)
- [ ] **Fase 5:** ACT III — Journey of Creation (Proyek & Arsip Rekayasa) (0/5)
- [ ] **Fase 6:** EPILOGUE — Leave a Legacy & Kanal Kontak (0/4)
- [ ] **Fase 7:** Aksesibilitas (WCAG AA), Optimasi Performa & Polish (0/4)

---

## Fase 1: Fondasi, Design Tokens & Sistem Tema Nusantara

> **Tujuan:** Menyiapkan typography stack, palet warna Nusantara, variabel tema Tailwind v4, dan shared context.

- [x] **1.1 Integrasi Typography Stack**
  - Pasang font _Cormorant Garamond_ (Heading/Editorial narrative) dan _Geist Mono_ (Code/Technical badges).
  - Pastikan _Manrope Variable_ aktif untuk body dan UI controls.
  - Konfigurasi `@theme` di `src/styles.css` untuk `--font-display`, `--font-sans`, dan `--font-mono`.
- [x] **1.2 Setup Token Warna Nusantara (Tailwind v4)**
  - Daftarkan CSS variables & Tailwind utility colors:
    - `forest-ink`: `#263A32` (Primary Brand & Dark text)
    - `warm-parchment`: `#EEE7D8` (Primary Background)
    - `terracotta`: `#A96548` (Warm Accent & Action items)
    - `moss-green`: `#74816C` (Supporting Nature)
    - `sage-mist`: `#89947A` (Muted Accent / Mist)
    - `antique-gold`: `#C4A875` (Premium Accent & Wayang Light)
    - `ocean-slate`: `#667985` (Landscape & Secondary accent)
    - `deep-charcoal`: `#242824` (Wayang Dark Stage)
    - `soft-ivory`: `#F7F3EA` (Light Surface)
  - Atur semantic mapping untuk light theme default dan dark/stage mode.
- [x] **1.3 UI Primitives & Spacing Standards**
  - Radius token: Controls `6–8px`, Cards `12–16px`, Containers `20–24px`.
  - Atur button base styles dengan hover, active, focus-visible, dan disabled states sesuai standard UI Apple-grade.
  - Komponen refined ditempatkan di `src/components/refined/` (`Button`, `Card`, dsb).
- [x] **1.4 Aksesibilitas & Global Settings Context**
  - Setup React Context/Hook untuk preferensi pengguna:
    - Deteksi otomatis `prefers-reduced-motion`.
    - Sound toggle global (muted by default, strictly opt-in).
    - Status audio persistent di local storage / session.
  - Terintegrasi di `src/components/providers/` (`ThemeProvider`, `MotionSettingsProvider`, `AppProvider`).

---

## Fase 2: Global Shell, Navigasi & Recruiter Bypass

> **Tujuan:** Memastikan navigasi yang jelas dan akses cepat untuk recruiter (< 10 detik ke CV & Proyek).

- [x] **2.1 Header & Minimalist Sticky Navbar**
  - Komponen `src/components/layout/Navbar.tsx`:
    - Monogram "Ferdinand Ignatius".
    - Anchor links smooth scroll: `#landscape` (Act I), `#wisdom` (Act II), `#projects` (Act III), `#contact` (Epilogue).
    - Status indikator aktif saat scroll melewati masing-masing babak.
- [x] **2.2 Recruiter Fast-Track / Bypass CTA**
  - Tombol aksi primer di navbar: "Download Resume (PDF)".
  - Banner / Quick chip: "Skip to Projects" langsung melompat ke Act III.
- [x] **2.3 Sound & Accessibility Controls**
  - Tombol switch audio di sudut kanan atas navbar (ikon Speaker/Mute).
  - Indikator "Reduced Motion Mode" jika pengguna mengaktifkannya via OS.
- [x] **2.4 Keyboard Navigation & A11y Skip Link**
  - Tambahkan komponen `Skip to Main Content` untuk pembaca layar dan navigasi keyboard (`Tab`).
  - Outline fokus yang jelas (`focus-visible:ring-2 focus-visible:ring-terracotta`).

---

## Fase 3: ACT I — Living Landscape Hero & Parallax Atmosferik

> **Tujuan:** Menghadirkan identitas visual monumental Nusantara Romanticism (70% Alam, 30% Peradaban) dengan performa 60 FPS.

- [ ] **3.1 Visual Layers Lanskap Nusantara** *(ditunda)*
  - Komponen `src/features/living-landscape/components/living-landscape-layers.tsx`:
    - Layer 1 (Background): Langit atmosferik & siluet pegunungan vulkanik jauh.
    - Layer 2 (Mid-ground): Lapisan kabut (_sage-mist_), hutan tropis lebat & terasering.
    - Layer 3 (Civilization): Candi terintegrasi & perahu pinisi di garis horizon (30% rasio).
    - Layer 4 (Foreground): Vegetasi organik pakis tropis & tekstur kanvas halus.
- [ ] **3.2 Parallax Depth Engine (Lightweight)** *(ditunda)*
  - Scroll-driven movement menggunakan hook `src/hooks/use-parallax.ts` berbasis RAF throttled transform `translate3d`.
  - No scroll-hijacking (tetap native scroll browser).
- [x] **3.3 Hero Content & Typography Editorial**
  - Komponen `src/features/living-landscape/components/living-landscape-hero-content.tsx`:
    - Headline editorial: _Ferdinand Ignatius_ (`DisplayHeading`).
    - Subhead naratif: _Rooted in Wisdom, Shaped by Creation_.
    - Ringkasan profil: _Software Engineer & System Builder_.
    - CTA ganda: "Jelajahi Perjalanan" (`#wisdom`) & "Karya Rekayasa" (`#projects`).
- [x] **3.4 Atmospheric Particle / Mist Effect**
  - Komponen `src/features/living-landscape/components/living-landscape-atmospheric-mist.tsx`:
    - Efek kabut bergerak lambat menggunakan pure CSS animation GPU-accelerated (`.animate-mist-slow` & `.animate-mist-reverse`).
- [x] **3.5 Fallback Mode**
  - Integrasi dengan `useMotionSettings`: jika `prefers-reduced-motion` aktif, semua animasi mist dan scroll parallax dinonaktifkan otomatis.

---

## Fase 4: ACT II — Interactive Wayang Theatre & Alur Refleksi

> **Tujuan:** Pengalaman panggung bayangan digital bernilai filosofis luhur nusantara, bukan gamifikasi dangkal.

- [ ] **4.1 Kelir Stage Canvas & Atmosphere**
  - Komponen `src/components/acts/Act2WayangTheatre.tsx`:
    - Latar panggung bayangan (_deep-charcoal_ `#242824` dengan sorotan kelir _antique-gold_ & _warm parchment_).
    - Frame artistik terinspirasi panggung wayang kulit tradisional.
- [ ] **4.2 Representasi 4 Karakter Nusantara**
  - Siluet visual & profil filosofis:
    1. **Semar:** Kebijaksanaan, kesederhanaan, dan kerendahan hati (_Wisdom & Humility_).
    2. **Arjuna:** Fokus murni, kedisiplinan, dan ketajaman rekayasa (_Discipline & Craft_).
    3. **Yudhistira:** Integritas moral, kejujuran teknis, dan tanggung jawab (_Integrity & Ethics_).
    4. **Bima:** Keberanian mengambil keputusan sulit (_Courage & Conviction_).
- [ ] **4.3 Alur "Theatre of Choices"**
  - Tahap 1 (_The Gathering_): Pengenalan 4 karakter di bibir panggung kelir.
  - Tahap 2 (_The Encounter_): Karakter terpilih memaparkan dilema arsitektur/kehidupan nyata (misal: _Speed to Market vs Long-term Code Sustainability_).
  - Tahap 3 (_The Choice_): Dua perspektif yang sama-sama berbobot bagi pengunjung.
  - Tahap 4 (_The Reflection_): Kesimpulan reflektif tentang bagaimana filosofi tersebut membentuk cara Ferdinand membangun perangkat lunak.
- [ ] **4.4 Web Audio Engine (Strictly Opt-in)**
  - Komponen sound player ringan dengan nada pentatonis gamelan/ambient hutan lembut.
  - Syarat wajib: Hanya menyala jika pengunjung menekan tombol audio secara eksplisit.
- [ ] **4.5 Mode Transkrip Aksesibel**
  - Opsi membaca teks refleksi langsung tanpa wajib mengklik interaksi panggung wayang (Screen Reader friendly).

---

## Fase 5: ACT III — Journey of Creation (Proyek & Arsip Rekayasa)

> **Tujuan:** Menampilkan bukti kapabilitas rekayasa, problem-solving, dan arsitektur sistem.

- [ ] **5.1 Data Modeling & Types**
  - Buat schema data di `src/data/projects.ts`:
    - `id`, `title`, `tagline`, `category`, `year`, `coverImage`, `technologies`, `demoUrl`, `githubUrl`.
    - Struktur narasi 5 pilar:
      1. `theQuestion`: Masalah mendasar yang dipecahkan.
      2. `theObservation`: Temuan data & kendala lapangan.
      3. `theBlueprint`: Desain arsitektur, pemilihan teknologi & tradeoff.
      4. `theConstruction`: Implementasi teknis & tantangan koding.
      5. `theImpact`: Hasil kuantitatif, performa, dampak nyata.
- [ ] **5.2 Filter Kategori & Grid Proyek**
  - Tab kategori: _All_, _Production Systems_, _Full-stack Applications_, _Open-source & Tools_, _Experiments_.
  - Grid kartu proyek responsif (1 kolom di mobile, 2 kolom di tablet, 3 kolom di desktop).
- [ ] **5.3 Komponen Kartu Proyek (Card Component)**
  - Visual warm parchment dengan border halus, tag teknologi, judul Cormorant Garamond, ringkasan Manrope.
  - Tombol "Read Case Study" dan quick links (Demo & GitHub repo).
- [ ] **5.4 Modal / Expanded Case Study Drawer**
  - Tampilan mendalam untuk studi kasus proyek lengkap dengan diagram arsitektur.
  - Syntax highlighting ringkas untuk cuplikan kode krusial.
  - Keyboard accessible (menutup dengan tombol `Esc`, focus trap).
- [ ] **5.5 Section Skills & Technical Arsenal**
  - Ringkasan keahlian teknis (Languages, Frameworks, Architecture, Cloud & Infrastructure).
  - Gaya visual notebook ilmiah / blueprint teknik.

---

## Fase 6: EPILOGUE — Leave a Legacy & Kanal Kontak

> **Tujuan:** Menyampaikan nilai personal dan mempermudah komunikasi kolaborasi profesional.

- [ ] **6.1 Core Statement & Philosophical Reflection**
  - Komponen `src/components/acts/EpilogueLegacy.tsx`:
    - Refleksi tentang rekayasa berkelanjutan: _Building for the long term rather than short-lived progress_.
    - Nilai 5 pilar: Balance, Harmony, Responsibility, Wisdom, Sustainability.
- [ ] **6.2 Formulir Kontak Fungsional**
  - Input field: Nama, Email, Subjek/Kebutuhan, Pesan.
  - Validasi form klien yang jelas & feedback error/sukses ramah pengguna.
  - Proteksi anti-spam sederhana (honeypot field).
- [ ] **6.3 Direct Contact Links & Social Badges**
  - Email langsung (`mailto:`), LinkedIn, GitHub, X (Twitter).
  - Tombol download CV / Resume terbaru.
- [ ] **6.4 Green Web Footer**
  - Catatan jejak karbon efisien: web dirancang hemat energi tanpa rendering 3D berat.
  - Copyright Ferdinand Ignatius & tahun rilis.

---

## Fase 7: Aksesibilitas (WCAG AA), Optimasi Performa & Polish

> **Tujuan:** Memastikan eksekusi bertaraf Apple-grade (mulus, cepat, inklusif).

- [ ] **7.1 Audit Performa Core Web Vitals**
  - Kompresi seluruh aset gambar ke format WebP/AVIF dengan ukuran responsive (`srcset`).
  - Target LCP < 2.0s, CLS < 0.05, INP < 100ms.
  - Lazy loading gambar non-kritis dan dynamic import untuk dialog teater wayang.
- [ ] **7.2 Verifikasi Aksesibilitas (WCAG 2.1 AA)**
  - Cek rasio kontras warna teks terhadap background (terutama `#263A32` vs `#EEE7D8` dan `#C4A875`).
  - Navigasi penuh via keyboard pada semua dialog, drawer proyek, dan form.
  - Atribut ARIA (`aria-label`, `aria-expanded`, `role="region"`) pada komponen interaktif.
- [ ] **7.3 Pengujian Responsivitas Lintas Perangkat**
  - Uji tampilan pada Mobile (< 768px), Tablet (768px–1023px), dan Desktop (>= 1024px).
  - Pastikan tidak ada tombol terlalu kecil (min touch target 44x44px).
- [ ] **7.4 Production Build & Sanity Check**
  - Jalankan `bun run typecheck`, `bun run build`, `bun run check`.
  - Pastikan bundle bersih dari dependencies yang tidak diperlukan.
