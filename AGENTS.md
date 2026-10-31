# AGENTS.md — Aturan Eksekusi Berbasis Agent-Skills

> **HUKUM UTAMA (GOLDEN RULE):**
> **DILARANG** langsung mengeksekusi instruksi, mengedit file, atau menulis kode sebelum membaca dan mematuhi panduan skill yang relevan di `agent-skills/skills/<skill-name>/SKILL.md`.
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
   - Aksesibilitas WCAG AA: kontras teks teruji, dukungan pembaca layar, keyboard navigation, dan wajib patuh pada `prefers-reduced-motion`.
   - Performa & Fluiditas: bebas layout shift (CLS), transisi halus 60fps, loading state cepat tanpa glitch.

---

## 2. Intent → Skill Mapping (Katalog Pemetaan)

Sebelum memulai tugas, cocokkan kebutuhan dengan alur skill berikut:

| Kategori Aktivitas | Kondisi / Intent Tugas | Skill Wajib (Buka File) |
|---|---|---|
| **Spesifikasi & Scope** | Fitur baru, perubahan alur, kebutuhan belum jelas | `agent-skills/skills/spec-driven-development/SKILL.md`<br>`agent-skills/skills/interview-me/SKILL.md` |
| **Perencanaan** | Breakdown fitur besar, checklist, roadmap | `agent-skills/skills/planning-and-task-breakdown/SKILL.md` |
| **Frontend & UI** | Komponen React, Tailwind v4, Layout, Aksesibilitas, Motion | `agent-skills/skills/frontend-ui-engineering/SKILL.md` |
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
3. BUILD    → frontend-ui-engineering + incremental-implementation (kerjakan slice per slice)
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
│   ├── ui/                  # Base shadcn/ui components mentah (button, card, dialog, dsb)
│   ├── refined/             # Custom design-system components Nusantara & Apple HIG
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
│   ├── home/components/
│   ├── living-landscape/components/
│   ├── wisdom-in-patterns/components/
│   └── journey-of-creation/components/
├── hooks/                   # Custom reusable hooks
├── lib/                     # Utilities (cn, helpers)
├── services/                # API / external calls
├── stores/                  # State stores
├── types/                   # Type definitions
```
