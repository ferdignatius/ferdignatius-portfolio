# AGENTS.md — Aturan Eksekusi Berbasis Agent-Skills

> **HUKUM UTAMA (GOLDEN RULE):**
> **DILARANG** langsung mengeksekusi instruksi, mengedit file, atau menulis kode sebelum membaca dan mematuhi panduan skill yang relevan di `agent-skills/skills/<skill-name>/SKILL.md` atau `agent-skills/.agents/plugins/skills/<plugin-name>/SKILL.md`.
>
> Setiap agen AI yang bekerja di repositori ini **WAJIB** menerapkan **Skill-Driven Execution Model**.

---

## 1. Aturan Wajib Eksekusi (Core Mandates)

1. **Konsultasi Skill Dahulu:** Cek intent dari permintaan pengguna, cari skill yang cocok, baca `agent-skills/skills/<nama-skill>/SKILL.md`, lalu jalankan langkah-langkahnya secara ketat.
2. **Jangan Mengabaikan Langkah:** Dilarang melewati verifikasi, testing, atau pemecahan slice kecil hanya karena merasa perubahannya "sepele".
3. **Anti-Rationalization (Tolak Pembenaran Palsu):**
   - ❌ *"Tugas ini terlalu kecil untuk membuka skill."* → **Salah.** Tetap buka skill yang bersangkutan.
   - ❌ *"Saya bisa langsung tulis kodenya lebih cepat."* → **Salah.** Kecepatan semu menghasilkan bug dan technical debt.
   - ❌ *"Nanti saja dites setelah selesai semua."* → **Salah.** Gunakan `incremental-implementation` dan `test-driven-development`.
4. **Kebijakan Git Commit:** **JANGAN PERNAH** melakukan git commit otomatis. Biarkan semua perubahan file berstatus uncommitted agar user dapat meninjau dan melakukan commit sendiri. Hanya lakukan commit jika ada instruksi eksplisit dari user.
5. **Clean Code:** Tulis kode yang mudah dibaca, modular, dan ekspresif. Hapus dead code, konsisten dengan naming conventions, dan hindari boilerplate berlebih.
6. **YAGNI (You Aren't Gonna Need It):** Jangan membuat abstraksi prematur atau fitur spekulatif. Utamakan native platform/stdlib sebelum menambah library/abstraksi baru. Diff tersingkat yang bekerja dengan benar selalu menang.
7. **Prioritas Utama UX (User Experience First):**
   - Interaksi Apple-grade: respon tactile instan (`active:scale-[0.98]`), target sentuh minimal 44×44px, feedback visual jelas.
   - **Standar Apple Liquid Glass (Floating UI & Companion):** Permukaan mengambang (`Navbar`, `CompanionPanelSurface`, `CompanionBubbleSurface`, `CompanionRestorePill`) wajib menggunakan material Apple Liquid Glass (`backdrop-blur-2xl backdrop-saturate-[1.8]` atau refraksi SVG Nimbus, specular inner rim `inset 0 1px 1px`, border translusen, serta tint adaptif `Soft Ivory` di mode terang / `Deep Charcoal` di mode gelap) tanpa seam/layer ganda yang buram.
   - Aksesibilitas WCAG AA: kontras teks teruji, dukungan pembaca layar, keyboard navigation, dan wajib patuh pada `prefers-reduced-motion`.
   - Performa & Fluiditas: bebas layout shift (CLS), transisi halus 60fps, loading state cepat tanpa glitch.
8. **Alur Komponen Dua Tahap (Two-Tier Component Pipeline):**
   - **Tahap 1 (Base Primitives shadcn):** Setiap pembuatan atau penambahan komponen UI **WAJIB** merujuk pada skill `agent-skills/.agents/plugins/skills/shadcn/SKILL.md` (menggunakan CLI `npx shadcn@latest add <component>` atau registry/composition rules). Komponen mentah ini disimpan di `src/components/ui/`.
   - **Tahap 2 (Refinement Nusantara & Apple HIG):** Komponen dasar dari `src/components/ui/` kemudian di-refine ke `src/components/refined/` atau fitur spesifik agar selaras dengan `DESIGN.md` (palet Nusantara Romanticism: Forest Ink, Soft Ivory, Terracotta, Antique Gold, Sage Mist, Warm Parchment; tipografi Cormorant Garamond, Geist Mono, Manrope; serta motion physics Apple HIG). Dilarang membuat custom HTML mentah/styled div jika primitive shadcn sudah tersedia.

### Prinsip Desain: SOLID, KISS, SoC, dan DRY

Terapkan prinsip berikut saat menulis, mengubah, dan me-review kode. Gunakan bersama YAGNI: abstraksi harus menjawab kebutuhan nyata, bukan sekadar memenuhi pola desain.

- **SOLID**, disesuaikan untuk fungsi, hooks, dan komponen React/TypeScript:
  - **S (Single Responsibility):** Satu modul memiliki satu tanggung jawab kohesif dan alasan utama untuk berubah. Pisahkan tanggung jawab yang berubah secara independen, bukan setiap fungsi ke file baru.
  - **O (Open/Closed):** Untuk variasi yang sudah dibutuhkan, utamakan komposisi dan kontrak yang jelas agar perilaku dapat diperluas tanpa mengubah logika inti yang stabil. Buat titik ekstensi hanya ketika ada kebutuhan konkret.
  - **L (Liskov Substitution):** Implementasi pengganti harus mempertahankan kontrak input, output, dan perilaku yang diharapkan pemanggil, termasuk error. Jangan memperketat prasyarat atau melemahkan jaminan hasil.
  - **I (Interface Segregation):** Buat props dan tipe kontrak terfokus pada kebutuhan konsumennya. Konsumen tidak wajib menerima dependensi atau metode yang tidak dipakai.
  - **D (Dependency Inversion):** Logika domain bergantung pada kontrak yang dibutuhkannya, bukan detail HTTP, storage, atau UI. Jika perlu memisahkan efek samping, gunakan parameter fungsi atau adapter kecil pada batas tersebut, tanpa mewajibkan framework dependency injection.
- **KISS (Keep It Simple, Stupid):** Pilih alur paling sederhana yang tetap benar dan mudah dibaca. Utamakan stdlib, fitur native, dan dependensi yang sudah tersedia. Kesederhanaan tidak boleh menghilangkan validasi, penanganan error, keamanan, atau aksesibilitas.
- **SoC (Separation of Concerns):** Pisahkan rendering/interaksi UI, aturan domain, dan akses data berdasarkan alasan perubahannya. Ikuti struktur proyek: komponen untuk UI, hooks untuk perilaku React, services untuk integrasi eksternal. Pertahankan logika spesifik fitur di fitur pemiliknya, dan kelompokkan kode terkait tanpa menambah layer pass-through.
- **DRY (Don't Repeat Yourself):** Simpan setiap aturan bisnis, kontrak, dan konfigurasi dalam satu sumber kebenaran. Gunakan kembali helper atau primitive yang sudah ada. Ekstrak duplikasi jika mewakili pengetahuan yang sama dan harus berubah bersama, bukan hanya karena bentuk kodenya mirip.

**Gerbang review:** Pastikan tanggung jawab jelas, kontrak substitusi tetap valid, dependensi sesuai batas modul, serta tidak ada duplikasi pengetahuan atau abstraksi tanpa kebutuhan nyata. Jika penerapan prinsip menambah kompleksitas tanpa manfaat konkret, pilih solusi lebih sederhana yang tetap menjaga kontrak.

---

## 2. Intent → Skill Mapping (Katalog Pemetaan)

Sebelum memulai tugas, cocokkan kebutuhan dengan alur skill berikut:

| Kategori Aktivitas | Kondisi / Intent Tugas | Skill Wajib (Buka File) |
|---|---|---|
| **Spesifikasi & Scope** | Fitur baru, perubahan alur, kebutuhan belum jelas | `agent-skills/skills/spec-driven-development/SKILL.md`<br>`agent-skills/skills/interview-me/SKILL.md` |
| **Perencanaan** | Breakdown fitur besar, checklist, roadmap | `agent-skills/skills/planning-and-task-breakdown/SKILL.md` |
| **Frontend & UI** | Komponen React, Tailwind v4, Layout, Aksesibilitas, Motion, Unslop/Polish UI | `agent-skills/.agents/plugins/skills/shadcn/SKILL.md`<br>`agent-skills/skills/frontend-ui-engineering/SKILL.md`<br>`agent-skills/skills/unslop/SKILL.md` |
| **Koding & Refactor** | Implementasi kode multi-file, slice bertahap | `agent-skills/skills/incremental-implementation/SKILL.md`<br>`agent-skills/skills/source-driven-development/SKILL.md` |
| **Testing** | Menulis unit test, integrasi, browser check | `agent-skills/skills/test-driven-development/SKILL.md`<br>`agent-skills/skills/browser-testing-with-devtools/SKILL.md` |
| **Investigasi / Bug** | Error, build gagal, unexpected behavior, regress | `agent-skills/skills/debugging-and-error-recovery/SKILL.md` |
| **Kerapian & Kualitas** | Review kode, kurangi boilerplate, YAGNI, audit | `agent-skills/skills/code-review-and-quality/SKILL.md`<br>`agent-skills/skills/code-simplification/SKILL.md` |
| **Keamanan & Performa** | Audit XSS/input, optimasi animasi, 60fps canvas | `agent-skills/skills/security-and-hardening/SKILL.md`<br>`agent-skills/skills/performance-optimization/SKILL.md` |
| **Commit & Release** | Format commit & rilis (hanya jika diminta commit) | `agent-skills/skills/git-workflow-and-versioning/SKILL.md`<br>`agent-skills/skills/shipping-and-launch/SKILL.md` |

---

## 3. Siklus Hidup Eksekusi Coding (Lifecycle Sequence)

Untuk pengerjaan fitur/fase pada proyek Nusantara Portfolio (merujuk ke `todo.md`, `DESIGN.md`, dan `prd/PRD.md`):

```
1. DEFINE   → spec-driven-development (pahami scope & acceptance criteria)
2. PLAN     → planning-and-task-breakdown (breakdown per slice kecil di todo.md)
3. BUILD    → shadcn (scaffold base di src/components/ui/) + frontend-ui-engineering (refine ke src/components/refined/ sesuai DESIGN.md) + incremental-implementation
4. VERIFY   → test-driven-development / browser-testing-with-devtools (pastikan lulus test & build)
5. SIMPLIFY → code-simplification (hapus kode redundan, utamakan native/stdlib)
6. REVIEW   → code-review-and-quality (cek WCAG, linting, accessibility)
7. HANDOFF  → biarkan uncommitted, laporkan hasil verifikasi ke user
```

---

## 4. Konteks Khusus Proyek: Ferdinand Ignatius Portfolio (Nusantara)

- **Source of Truth Desain:** `DESIGN.md` (Desain visual, Wayang Kulit, tipografi Cormorant Garamond / Geist Mono / Manrope, palet warna Nusantara).
- **Source of Truth Fungsional:** `prd/PRD.md` (Product Requirements Document).
- **Daftar Pekerjaan Live:** `todo.md` (Checklist Fase 1 s/d Fase 7).
- **Standar Aksesibilitas:** WCAG AA, wajib mendukung `prefers-reduced-motion` dan non-autoplay audio.
- **Git:** Jangan auto-commit. Biarkan semua file tetap uncommitted untuk user.

---

## 5. Struktur Frontend Proyek (Simplified Architecture)

Struktur direktori frontend disederhanakan dan wajib diikuti:

```
src/
├── routes/                  # File-based routing TanStack Start
│   ├── __root.tsx           # Global shell & layout
│   └── index.tsx            # Main portfolio page
├── components/
│   ├── ui/                  # Base shadcn/ui & primitive UI components (dikelola via skill shadcn)
│   │   ├── liquid-navbar.tsx
│   │   ├── scroll-fill.tsx
│   │   └── ...
│   ├── refined/             # Custom design-system components Nusantara & Apple HIG (refine dari ui/)
│   │   ├── companion-surface.tsx  # Apple Liquid Glass surfaces untuk Wira (Panel, Bubble, RestorePill)
│   │   ├── typography.tsx
│   │   ├── editorial-card.tsx
│   │   ├── parchment-panel.tsx
│   │   ├── cinematic-image.tsx
│   │   ├── ornamental-divider.tsx
│   │   ├── botanical-frame.tsx
│   │   ├── magnetic-button.tsx
│   │   ├── reveal-container.tsx
│   │   └── index.ts
│   ├── layout/              # Navbar, footer, page-container
│   ├── shared/              # Loading-state, custom-cursor, dsb
│   └── providers/           # ThemeProvider, MotionSettingsProvider, AppProvider
├── features/                # Domain sections
│   ├── home/components/     # Hero & Act I Lanskap Nusantara
│   ├── about/components/    # About & Filosofi Rekayasa
│   ├── wisdom/components/   # Wayang Theatre & Act II
│   ├── works/components/    # Projects & Act III
│   ├── chatbot/             # Wira Wayang Companion & Apple Glass chat UI
│   └── footer/components/   # Footer & Epilogue
├── hooks/                   # Custom reusable hooks
├── lib/                     # Utilities (cn, helpers)
├── services/                # API / external calls
├── stores/                  # State stores
├── types/                   # Type definitions
```

### Panduan Komponen: `ui/` vs `refined/`

1. **`src/components/ui/` (Primitive Layer):**
   - Di-generate atau dimanage menggunakan `npx shadcn@latest add <component>` via panduan skill `agent-skills/.agents/plugins/skills/shadcn/SKILL.md`.
   - Menjaga konvensi shadcn murni, semantic color tokens, dan accessibility primitive (Radix/Base UI).
2. **`src/components/refined/` (Design System Layer):**
   - Lapisan enkapsulasi yang mengadaptasi primitive `ui/` menjadi identitas visual Nusantara dan standar Apple HIG sesuai `DESIGN.md`.
   - Menggabungkan palet warna Nusantara (*Forest Ink*, *Terracotta*, *Antique Gold*, *Sage Mist*, *Warm Parchment*), ornamen, efek tactile (`MagneticButton`), dan tipografi (*Cormorant Garamond* & *Geist Mono*).
   - Fitur-fitur di `src/features/` wajib memprioritaskan konsumsi dari `src/components/refined/` daripada langsung memodifikasi ulang styling mentah di tingkat halaman.
