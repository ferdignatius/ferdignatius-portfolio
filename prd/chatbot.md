# Product Requirements Document (PRD): **Wira** — Nusantara Wayang Companion Chatbot
## Interactive Horizontal-Roaming Rive Mascot & Portfolio Assistant

- **Status:** Approved Specification (Ready for Planning)
- **Nama Maskot:** **Wira**
- **Lokasi Dokumen:** `prd/chatbot.md`
- **Aset Maskot Rive:** `public/mascot/` (`MascotCore` artboard — transparan, 10 ekspresi + `MascotVM`)
- **Design Reference:** `DESIGN.md` (Nusantara Romanticism & Apple HIG), `AGENTS.md` (Two-Tier `ui/` -> `refined/` Pipeline)
- **Behavioral Reference:** *Bedah Teknis Chatbot Dots (HMX Merge Agent)* — diadaptasi untuk konteks portofolio web *The Living Archipelago*

---

## Asumsi Awal (Assumptions Surfaced Upfront)

Sebelum masuk ke detail teknis, spesifikasi ini disusun dengan asumsi berikut (mohon koreksi jika ada yang perlu diubah):
1. **Maskot Tunggal Rive (`MascotCore`), bukan SVG Prosedural 8 Karakter:** Aplikasi ini memakai maskot Wayang modern yang sudah dirancang di `public/mascot/` (artboard transparan `MascotCore` `500×500` dengan `MascotVM`: `mood` `0..9`, `isSpeaking`, `isHovered`, dan pointer gaze tracking), bukan membuat ulang 8 karakter SVG seperti di referensi Dots.
2. **Ekspor `.riv` Runtime:** Sumber `.rml` di `public/mascot/` akan dikompilasi menjadi binary `public/mascot/mascot.riv` via `rive public/mascot --build` dan dimuat di browser melalui runtime resmi `@rive-app/react-webgl2` (atau `@rive-app/react-canvas`).
3. **Pergerakan Ketat Hanya Horizontal (`X`-Axis Rail):** Maskot berposisi default di **kanan bawah** dan hanya dapat bergerak/eksplorasi atau digeser secara **horizontal (kiri–kanan)** di sepanjang rel tepi bawah viewport; tidak dapat mengambang bebas ke tengah/atas layar.
4. **Animasi Host dengan `motion/react`:** Memanfaatkan paket `motion` (`^14.8.0`) yang sudah terpasang di `package.json` alih-alih menambah GSAP (mengikuti prinsip YAGNI di `AGENTS.md`), sementara ekspresi internal karakter sepenuhnya digerakkan oleh State Machine Rive.
5. **Scope Portofolio Web:** Fitur khusus aplikasi desktop Tauri (`Dots-setup.exe`), *sticky notes/agenda reminders*, dan telemetri kebiasaan lintas-halaman tidak dimasukkan di fase awal karena ruang lingkupnya adalah website portofolio personal.

---

## 1. Tujuan & Visi Produk (Objective)

Menghadirkan asisten chatbot interaktif berupa **pendamping digital Wayang Nusantara** (*Companion Mascot*) yang:
1. **Hidup & Berkarakter:** Duduk secara default di **pojok kanan bawah**, mampu berjalan/bergeser mengeksplorasi area **kiri–kanan secara horizontal**, bereaksi terhadap sentuhan/interaksi fisik pengunjung, serta berkomunikasi dengan ekspresi wajah Rive yang sinkron dengan kondisi emosi dan aktivitas percakapan.
2. **Membantu Pengunjung Portofolio:** Memperkenalkan Ferdinand Ignatius Surya, menjelaskan filosofi *The Living Archipelago* (Act I–III & Epilogue), membantu recruiter menemukan proyek dan CV dengan cepat, serta memandu tur interaktif (*Guided Tour*) antar bagian halaman.
3. **Selaras dengan Nusantara Romanticism & Apple-Grade HIG:** Permukaan UI bergaya *Warm Parchment / Soft Ivory*, tipografi *Cormorant Garamond*, *Manrope*, dan *Geist Mono*, spring physics yang halus 60fps, target sentuh minimal `44×44px`, standar kontras **WCAG AA**, serta patuh penuh pada `prefers-reduced-motion` dan kebijakan audio non-autoplay.

---

## 2. Tech Stack & Dependensi

| Lapisan | Teknologi | Catatan |
|---|---|---|
| **Framework & Routing** | React 19 + TanStack Start / Router + TypeScript | Sudah terpasang di proyek |
| **Mascot Runtime** | `@rive-app/react-canvas` (lazy-loaded client-side) | Ringan & cepat untuk performa web; memuat `public/mascot/mascot.riv` (`MascotCore`) + ViewModel Data Binding *(perlu izin pemasangan paket saat implementasi)* |
| **Motion & Physics** | `motion/react` (`useMotionValue`, `useSpring`, `animate`) | Sudah terpasang; menggerakkan posisi rel horizontal `x`, drag constraint, dan squash-stretch halus |
| **UI Primitives (Tier 1)** | `shadcn/ui` (`@base-ui/react`) + Tailwind CSS v4 | Wajib via CLI `npx shadcn@latest add` ke `src/components/ui/` |
| **Design System (Tier 2)** | Komponen refined Nusantara di `src/components/refined/` | Mengadaptasi palet `DESIGN.md` & standar Apple HIG |
| **Icons & Markdown** | `lucide-react` (terpasang) + renderer markdown ringan | Render jawaban AI terformat dengan sanitasi aman |
| **Server API (Hybrid LLM)** | TanStack Start Server Route (`src/routes/api/assistant.chat.ts`) | `fetch` SSE ke **OpenAI-compatible API** (`LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`) + fallback knowledge lokal portofolio |

---

## 3. Commands (Pengembangan & Verifikasi)

```powershell
# Pengembangan lokal
bun run dev

# Build artboard Rive menjadi runtime binary
rive public/mascot --verify
rive public/mascot --build -o public/mascot/mascot.riv

# Typecheck, lint, test, & production build
bun run typecheck
bun run lint
bun run test
bun run build
```

---

## 4. Arsitektur & Struktur File Proyek

Mengikuti konvensi `AGENTS.md` (Two-Tier UI + domain feature folder):

```text
public/mascot/
├── mascot.riv                       # Hasil build Rive runtime (artboard MascotCore)
└── ... (*.rml sources)

src/
├── components/
│   ├── ui/                          # Tier 1: shadcn primitives (popover, scroll-area, slider, switch, dropdown-menu, badge)
│   └── refined/                     # Tier 2: ChatSurface, SpeechBubble, CompanionBadge (refined sesuai DESIGN.md)
├── features/
│   └── chatbot/
│       ├── components/
│       │   ├── companion-dock.tsx           # Container fixed bottom rail (eksplorasi & drag horizontal X-only)
│       │   ├── companion-mascot-rive.tsx    # Wrapper canvas Rive MascotCore + ViewModel binding + gesture fisik
│       │   ├── companion-bubble.tsx         # Gelembung celetukan / chatter & penawaran panduan section
│       │   ├── companion-chat-panel.tsx     # Panel dialog chat, quick prompts, streaming messages
│       │   ├── companion-settings-menu.tsx  # Dropdown gaya bicara (sopan/rebel), slider ukuran, toggle otonom
│       │   └── companion-tour-overlay.tsx   # Highlight & callout Guided Tour ([data-guide])
│       ├── hooks/
│       │   ├── use-horizontal-wander.ts     # State machine pergerakan otonom kiri-kanan + anti-tabrakan DOM
│       │   ├── use-companion-soul.ts        # Emotional Soul Engine (affection, anger, sulkUntil)
│       │   ├── use-companion-chat.ts        # SSE chat stream + fallback knowledge lokal
│       │   └── use-guided-tour.ts           # Orkestrasi tur antar section (#home, #about, #wisdom, #works, #contact)
│       ├── data/
│       │   ├── portfolio-knowledge.ts       # Basis pengetahuan terstruktur profil, karya, & filosofi Ferdinand
│       │   ├── chatter-lines.ts             # Koleksi sapaan & celetukan bilingual (ID/EN) x persona (sopan/rebel)
│       │   └── tour-steps.ts                # Definisi langkah tur elemen [data-guide]
│       ├── types/
│       │   └── companion.ts                 # Tipe state soul, prefs, mood mapping, pesan chat
│       └── index.ts
├── stores/                          # (Opsional jika dibutuhkan lintas route, atau React Context lokal di features/chatbot)
└── routes/
    ├── __root.tsx                   # Mount <CompanionDock /> secara global di atas halaman
    └── api/
        └── assistant.chat.ts        # Endpoint POST SSE streaming AI (dengan graceful fallback)
```

---

## 5. Spesifikasi Fitur Inti

### 5.1 Posisi Default & Mekanisme Eksplorasi Horizontal (X-Only Rail)

Ini adalah perilaku spasial utama yang membedakan companion ini dari widget chatbot statis biasa:

1. **Posisi Default:**
   - Muncul pertama kali di **kanan bawah** (`bottom: 16px–24px` + `env(safe-area-inset-bottom)`, `right: 24px` desktop / `16px` mobile).
   - Ukuran dasar maskot responsif: **`72px`** di mobile (`< 768px`) dan **`96px`** di desktop, dapat diskalakan oleh user via slider **`0.6x` – `1.6x`** (mengikuti referensi Dots `qr`–`Jr`).

2. **Batasan Sumbu Ketat (Horizontal-Only Constraint):**
   - Maskot bergerak **hanya sepanjang sumbu horizontal (`translateX`)** pada rel bawah viewport (`[minX, maxX]`).
   - `minX` dan `maxX` dihitung dinamis berdasarkan `window.innerWidth`, lebar maskot aktif, dan margin aman tepi layar (`16px` mobile, `24px` desktop).
   - **Larangan sumbu Y:** Baik eksplorasi otonom maupun *pointer drag* oleh pengguna **terkunci pada rel bawah (`ΔY = 0` pada container rel)**. Gerakan vertikal kecil hanya berupa animasi *micro-hop* / mengambang ringan di dalam rig atau saat langkah pendek agar terasa hidup tanpa pernah naik menutupi konten atas halaman.

3. **Eksplorasi Otonom (`wander`):**
   - **Aktivasi Idle:** Wira diam dulu di pojok kanan bawah saat halaman baru dimuat, lalu mulai bereksplorasi setelah **idle ~10 detik** (jika `prefs.wander === true`, panel chat tertutup, tidak sedang hover/drag, tab aktif `document.visibilityState === 'visible'`, dan `prefers-reduced-motion` nonaktif).
   - **Jangkauan Responsif:**
     - **Desktop (`>= 640px`):** Bergerak leluasa di sepanjang rel horizontal bawah (`120–280px` per langkah atau menyeberang ke sisi kiri/tengah bawah) setiap `12–24 detik`.
     - **Mobile (`< 640px`):** Hanya melakukan pergeseran langkah pendek di area bawah agar tetap rapi dan tidak mengganggu kenyamanan membaca.
   - **Arah & Gerak Natural:** Saat berpindah ke kiri/kanan, container melakukan interpolasi spring lembut dengan micro-tilt ke arah gerak (`±4°`) + Rive state sementara (`Curious` / `Happy`), lalu berhenti santai di posisi baru.
   - **Anti-Tabrakan Elemen Bawah (`po()` Adaptation):**
     - Sebelum mengunci `targetX`, hook `use-horizontal-wander` memindai elemen interaktif yang terlihat di zona bawah layar (`a, button, [data-companion-avoid]`).
     - Jika kandidat `targetX` bertumpukan (*overlap*) dengan tombol CTA atau link footer yang sedang berada di zona bawah viewport, sistem mencari posisi X alternatif yang bersih atau tetap diam.

4. **Interaksi Drag Horizontal oleh Pengunjung:**
   - Pengunjung dapat menyeret (*drag*) maskot ke kiri atau kanan di sepanjang rel bawah.
   - Menggunakan threshold pembeda click vs drag (`distance > 6px` dianggap drag sehingga tidak otomatis membuka jendela chat).
   - Pelemparan horizontal ringan (*horizontal fling*) memicu reaksi `Surprised (3)` + efek pantul lembut saat mencapai batas tepi kiri/kanan layar.

---

### 5.2 Pemetaan Rive Rig (`MascotCore`) & Interaksi Fisik

Maskot memakai **transparent canvas** artboard `MascotCore` (`public/mascot/mascot.riv`) yang terhubung ke ViewModel `MascotVM`:

| Kondisi / Aktivitas Companion | `MascotVM.mood` | Properti Tambahan / Reaksi |
|---|---|---|
| Diam santai / ramah | `0` (`Happy`) | Pointer tracking mata & kepala aktif (`Joystick`) |
| Mendengarkan / hover / mengetik awal | `1` (`Curious`) | `isHovered = true` saat kursor di atas maskot |
| Menunggu balasan AI / memproses | `2` (`Thinking`) | Tangan ke dagu, mata menengok ke atas |
| Terkejut (dilempar horizontal / diklik cepat) | `3` (`Surprised`) | Mata melebar, bounce ringan |
| Error / pertanyaan di luar konteks | `4` (`Confused`) | Kepala miring, alis asimetris |
| Jawaban jenaka / *affection* tinggi / dielus | `5` (`Laughing`) | Mata tersenyum tertutup `^ ^` |
| Tidak ada interaksi lama (> 60 detik idle) | `6` (`Sleepy`) | Kelopak mata berat, jeda gerak horizontal |
| Ngambek (*sulky*) / permintaan maaf / empati | `7` (`Concerned`) | Alis turun, berhenti menanggapi celetukan ceria hingga diredakan |
| Sapaan awal / tur bagian baru | `8` (`Greeting`) | Tangan melambai, senyum ramah |
| Sedang menampilkan / streaming jawaban | `9` (`Speaking`) | `isSpeaking = true` selama streaming aktif, kembali `false` setelah selesai |

---

### 5.3 Persona Sopan & Emotional Soul Engine (16+ Emosi)

Menghadirkan kedalaman karakter seperti bagian 3 pada referensi Dots, namun difokuskan pada satu tutur bahasa yang konsisten:

1. **Gaya Bicara Tunggal — Sopan & Filosofis:**
   - **Wira** selalu berkomunikasi dengan **tutur kata sopan, hangat, dan bersahaja** (selaras filosofi *Rooted in Wisdom, Shaped by Creation*), baik ketika sedang ramah, antusias, maupun ketika sedang kesal/ngambek (misalnya: *"Mohon pelan-pelan ya, kepala saya agak pusing digeser secepat itu."* — tetap santun, tidak memakai gaya `rebel`/kasar).
2. **16+ Emosi Granular (`WiraEmotion`) & Pemetaan ke Rive + Micro-Motion:**
   - Di dalam Soul Engine, **Wira** melacak spektrum emosi yang kaya (adaptasi 16–17 emosi Dots) yang dipetakan ke kombinasi **`MascotVM.mood` (`0..9`)**, **gerak mikro `motion/react`**, dan **indikator status emosi** di panel/bubble:
     - `happy` -> `0 (Happy)` + senyum tenang
     - `excited` -> `0 (Happy)` / `8 (Greeting)` + *micro-hop* vertikal halus (`y: [0, -8, 0]`)
     - `proud` -> `0 (Happy)` + sedikit tegak/angkat dagu (`scale: 1.03`)
     - `playful` -> `5 (Laughing)` + goyang ringan (*wiggle*)
     - `curious` -> `1 (Curious)` + kepala condong mengikuti pointer
     - `thinking` -> `2 (Thinking)` + jeda tenang saat memproses jawaban
     - `confused` -> `4 (Confused)` + geleng halus (`rotate: [-3, 3, 0]`)
     - `concerned` -> `7 (Concerned)` + nada empatik
     - `apologetic` -> `7 (Concerned)` + membungkuk mikro (*bow*) saat meminta maaf
     - `annoyed` -> `7 (Concerned)` + sedikit mundur / menjauh di rel
     - `angry` -> `7 (Concerned)` + getar tegas singkat (*fume* mikro)
     - `sulky` -> `7 (Concerned)` + memalingkan wajah ringan selama 25 detik saat ngambek
     - `scared` -> `3 (Surprised)` + *tremble* halus saat dilempar horizontal terlalu cepat
     - `shy` -> `0 (Happy)` + rona hangat & menunduk halus saat dipuji/dielus
     - `loved` -> `5 (Laughing)` + pancaran hangat lembut (*warm glow*) saat *affection* tinggi
     - `sleepy` -> `6 (Sleepy)` + gerakan melambat saat lama tidak ada interaksi (> 60 detik)
     - `greeting` -> `8 (Greeting)` + lambaian ramah saat sapaan awal
3. **State Emosi Persisten (`nusantara-companion-soul` di `localStorage`):**
   - `affection` (`0–100`, baseline `55`):
     - `>= 70`: **Dekat** | `31–69`: **Biasa** | `<= 30`: **Renggang**
     - Meluruh bertahap kembali menuju baseline `55` sebesar `1 poin / 10 menit` (`600.000 ms`).
   - `anger` (`0–10`): Mereda `1 poin / 3 detik` (`3.000 ms`).
   - **Reaksi Sentuhan Fisik:**
     - **Tap/Poke berulang cepat (>= 4x dalam 3 detik):** Menaikkan `anger`; bertahap dari `annoyed` -> `angry` -> mode ngambek (`sulky` selama `25 detik`, tetap dengan celetukan protes yang sopan).
     - **Kebijakan Layanan Chat saat `sulky`:** Wira **tetap selalu menjawab** pertanyaan pengunjung/recruiter di chat dengan sopan meski sedikit cemberut/tersipu (`Concerned`/`Apologetic`), tidak pernah menolak menjawab.
     - **Elus/Hover lembut atau menggeser pelan saat tidak marah:** Menaikkan `affection` (`+2`), memicu emosi `shy`, `happy`, atau `loved`.
     - **Usapan berulang saat ngambek:** Mengurangi durasi `sulkUntil` sebesar `9 detik` per usapan hingga kembali memaafkan (`apologetic` -> `happy`).
   - **Konteks ke LLM:** Nilai ringkas `{ emotion, mood, bond, affection, locale }` disertakan dalam payload chat sehingga AI merespons dengan pilihan kata sopan yang sesuai dengan suasana hati Wira saat itu.

---

### 5.4 Sistem Chatter, Penjelasan Halaman & Guided Tour

1. **Speech Bubble (`CompanionBubble`):**
   - Muncul di atas maskot (otomatis mengarah ke dalam layar agar tidak terpotong jika maskot sedang berada di sisi paling kiri atau paling kanan rel).
   - Menampilkan celetukan singkat bilingual (`id` / `en`) ketika `prefs.chatter === true` dan chat panel tertutup, dengan tombol dismiss cepat (`×`) serta **auto-hide setelah 6 detik**.
   - **Ritme Terkendali (Anti-Spam):** Sapaan awal muncul **1×** saat kunjungan pertama, penjelasan section (`prefs.explain`) muncul **maksimal 1× per section** baru yang dimasuki via `IntersectionObserver`, dan celetukan ringan saat idle berjarak **~35 detik**.
2. **Guided Tour (*"Ajak keliling portofolio"*):**
   - Mengadaptasi mekanisme `mo()` & `po()` dari referensi Dots:
   - Memindai target DOM ber-atribut `[data-guide="act-1"]`, `[data-guide="act-2"]`, `[data-guide="act-3"]`, `[data-guide="epilogue"]`.
   - Menggulirkan halaman secara halus (`scrollIntoView`), memindahkan maskot di rel bawah ke sisi X yang **berseberangan/tidak menutupi** elemen target, serta menampilkan *callout* langkah demi langkah (`Selanjutnya`, `Lewati`).

---

### 5.5 Antarmuka Chat Panel & Preferensi Otonom

Mengikuti alur **Two-Tier Component Pipeline** (`AGENTS.md` Section 1.8):
1. **Panel Chat (`CompanionChatPanel`):**
   - **Desktop (`md+`):** Popover/floating surface berukuran ~`380×520px` yang muncul di atas posisi horizontal maskot (dengan clamping agar tetap di dalam viewport meski maskot berada di paling kiri/tengah/kanan).
   - **Mobile (`< 768px`):** Bottom sheet / floating card selebar penuh (`calc(100vw - 24px)`, tinggi maks `72dvh`) agar nyaman mengetik di layar sempit.
   - **Estetika Nusantara (`DESIGN.md`):** Permukaan `soft-ivory/95` (`deep-charcoal/95` di dark mode), `backdrop-blur-xl`, border `antique-gold/25`, header menggunakan *Cormorant Garamond*, isi pesan *Manrope*, status/label teknis *Geist Mono*.
   - **Fitur di Dalam Chat:**
     - Chip pertanyaan cepat (*Quick Prompts*): *"Siapa Ferdinand?"*, *"Tunjukkan proyek terbaik"*, *"Ceritakan filosofi Wayang"*, *"Cara menghubungi / unduh CV"*.
     - Indikator status Rive (`"Sedang berpikir..."` / `"Sedang berbicara..."`).
     - Tombol pintas **"Ajak Keliling"**.
2. **Menu Pengaturan & Kontrol Hide/Collapse (`CompanionSettingsMenu` & `CollapsedLauncher`):**
   - Slider **Ukuran Maskot**: `0.6x` – `1.6x`.
   - Toggle **Preferensi Otonom** (disimpan di `localStorage` kunci `nusantara-companion-prefs`):
     1. `chatter` (*Bicara sendiri / celetukan*) — default `true`
     2. `acts` (*Ekspresi & gestur sendiri*) — default `true`
     3. `wander` (*Eksplorasi horizontal kiri–kanan*) — default `true`
     4. `explain` (*Tawarkan penjelasan section*) — default `true`
   - Tombol **"Reset ke Kanan Bawah"** untuk langsung mengembalikan posisi Wira ke pojok kanan bawah kapan saja.
   - **Sembunyikan / Collapse Wira (`isHidden`):**
     - Pengunjung dapat menyembunyikan Wira kapan saja jika merasa terganggu melalui tombol *Collapse / Sembunyikan* (ikon minus/chevron kecil di hover kontrol maskot, di header chat panel, atau tombol di speech bubble).
     - Saat disembunyikan: kanvas Rive, speech bubble, dan timer eksplorasi horizontal berhenti/unmount dengan rapi, digantikan oleh **tombol pemicu minimalis (*Compact Restore Pill*)** di pojok kanan bawah (ukuran sentuh minimum `44×44px`, bertuliskan ikon/badge *"Wira"* bergaya *Soft Ivory / Warm Parchment* tipis) agar pengunjung dapat memunculkan Wira kembali dalam satu klik kapan saja.
     - Status `isHidden` tersimpan di `localStorage` agar tetap konsisten saat halaman dimuat ulang.

---

### 5.6 Aksesibilitas, Performa & Reduced Motion

- **WCAG AA & Keyboard Navigation:**
  - Maskot dapat difokuskan via `Tab` (`role="button"`, `aria-expanded`, `aria-label` dinamis sesuai `locale`).
  - Mendukung shortcut keyboard `Enter`/`Space` untuk membuka chat, `Escape` untuk menutup panel chat/tour, serta panah `ArrowLeft`/`ArrowRight` saat maskot terfokus untuk menggesernya secara horizontal oleh pengguna keyboard!
  - Seluruh kontrol UI di chat & pengaturan mematuhi tap target minimal `44×44px` dan fokus ring `terracotta`.
- **`prefers-reduced-motion`:**
  - Terintegrasi dengan `MotionProvider` (`src/components/providers/motion-provider.tsx`) proyek.
  - Saat aktif: `wander` otomatis dijeda (maskot tetap tenang di posisi user/kanan bawah), transisi panel menggunakan fade singkat tanpa bounce/spring berlebihan.
- **Performa & SSR Safety (TanStack Start):**
  - Komponen canvas Rive dimuat hanya di client (`client-only` mount guard / lazy import) sehingga **bebas hydration mismatch** pada SSR `RootDocument` dan tidak memblokir LCP Hero section Raden Saleh!
  - Audio interaksi (jika ditambahkan efek suara lembut di masa depan) wajib terikat ke global `sound` opt-in setting proyek (muted by default).

---

## 6. Code Style & Pola Implementasi (Contoh Kontrak State)

```ts
// src/features/chatbot/types/companion.ts
export type WiraEmotion =
  | "neutral"
  | "happy"
  | "excited"
  | "proud"
  | "playful"
  | "curious"
  | "thinking"
  | "confused"
  | "concerned"
  | "apologetic"
  | "annoyed"
  | "angry"
  | "sulky"
  | "scared"
  | "shy"
  | "loved"
  | "sleepy"
  | "greeting"

export type MascotMood =
  | 0 // Happy
  | 1 // Curious
  | 2 // Thinking
  | 3 // Surprised
  | 4 // Confused
  | 5 // Laughing
  | 6 // Sleepy
  | 7 // Concerned
  | 8 // Greeting
  | 9 // Speaking

export interface CompanionPrefs {
  size: number // 0.6 .. 1.6 (default 1)
  chatter: boolean
  acts: boolean
  wander: boolean
  explain: boolean
  isHidden: boolean // Hide / Collapse state
}

export interface CompanionSoulState {
  affection: number // 0 .. 100 (baseline 55)
  anger: number // 0 .. 10
  emotion: WiraEmotion
  sulkUntil: number | null
  updatedAt: number
}
```

---

## 7. Strategi Pengujian (Testing Strategy)

- **Unit Test (`bun test tests/`):**
  - Clamp rel horizontal `calculateSafeHorizontalBounds()` & logika anti-tabrakan bounding box horizontal.
  - Decay matematis `use-companion-soul` (`affection` menuju `55` per `10 menit`, `anger` turun `1` per `3 detik`, pengurangan `sulkUntil` `-9 detik` saat diusap).
  - Pemilihan `MascotMood` (`0..9`) berdasarkan state aktivitas + kondisi emosi.
  - Matching knowledge fallback lokal ketika endpoint LLM offline / API key belum tersedia.
- **Browser & Visual Verification (DevTools / Responsive Check):**
  - Uji posisi default di kanan bawah pada desktop (`1440px`) dan mobile (`375px`), tanpa horizontal scrollbar/overflow.
  - Uji eksplorasi horizontal kiri–kanan (tidak pernah bergeser vertikal dari rel bawah) dan penyesuaian posisi gelembung bicara di tepi kiri vs kanan layar.
  - Uji SSR hydration clean (nol warning di console) serta `prefers-reduced-motion` aktif.

---

## 8. Boundaries

- **Always do:**
  - Gunakan Two-Tier pipeline: scaffold komponen dasar UI via `npx shadcn@latest add` di `src/components/ui/`, lalu refine ke `src/components/refined/` sesuai `DESIGN.md`.
  - Patuhi batas gerak **horizontal-only (`X`-axis)** pada posisi default kanan bawah.
  - Pastikan SSR-safe mounting untuk `<canvas>` Rive (no hydration mismatch) dan lazy loading agar tidak menghambat LCP Hero.
  - Biarkan seluruh perubahan tetap uncommitted sampai diminta user.
- **Ask first:**
  - Penambahan dependensi baru di `package.json` (`@rive-app/react-webgl2` / `@rive-app/react-canvas`, library markdown/sanitasi, atau SDK LLM seperti `@google/genai`).
  - Pilihan penyedia LLM atau penambahan endpoint API server baru & environment variables.
  - Penambahan atribut `data-guide` pada komponen section yang sudah ada (`home`, `about`, `wisdom`, `works`, `footer`).
- **Never do:**
  - Mengizinkan maskot mengambang bebas di sumbu Y atau menutupi teks utama/Hero CTA secara permanen.
  - Mengubah `src/components/ui/` secara ad-hoc di page/feature tanpa lapisan `refined/`.
  - Memutar audio secara otomatis (*autoplay*) atau mengabaikan `prefers-reduced-motion`.
  - Memaksa API key/secret LLM ke kode client-side.

---

## 9. Kriteria Keberhasilan (Success Criteria)

1. Maskot Wayang Rive tampil tajam tanpa kotak latar belakang (transparan) di **kanan bawah** secara default pada seluruh halaman.
2. Saat `wander` aktif, maskot bereksplorasi secara otonom ke **kiri dan kanan hanya sepanjang sumbu horizontal** bawah layar, menghindar dari elemen interaktif bawah yang tumpang tindih, dan dapat digeser horizontal dengan pointer atau keyboard (`ArrowLeft`/`ArrowRight`).
3. Seluruh **10 ekspresi `MascotVM`** (`0..9`), `isSpeaking`, `isHovered`, *pointer gaze*, serta **16+ emosi granular `WiraEmotion`** berfungsi sinkron dengan percakapan Hybrid AI/Fallback dan Emotional Soul Engine (`affection`, `anger`, `sulky`) dengan tutur kata sopan.
4. Pengunjung dapat membuka chat, **menyembunyikan (*hide/collapse*) dan memunculkan kembali Wira** lewat pemicu ringkas di kanan bawah, mengatur skala ukuran (`0.6x–1.6x`), menonaktifkan toggle otonom, dan menjalankan Guided Tour di seluruh babak portofolio dengan mulus di desktop maupun mobile (`WCAG AA`, `CLS = 0`, build & tests lulus 100%).

---

## 10. Keputusan Final yang Disepakati (Confirmed Decisions)

1. **Nama Maskot:** **Wira**.
2. **Backend Chat AI:** **Hybrid** — TanStack Start Server Route SSE ke LLM (mis. Gemini API) dengan **fallback lokal** berbasis knowledge portofolio jika API key belum dikonfigurasi.
3. **Artboard Rive:** **`MascotCore`** (latar transparan) agar menyatu langsung di atas halaman portofolio.
4. **Tutur Bahasa & Emosi:** Tutur bahasa tunggal **sopan & filosofis** (tanpa mode `rebel`), dipadukan dengan **16+ emosi granular** (`WiraEmotion`) yang diekspresikan melalui `MascotVM.mood`, micro-motion `motion/react`, dan respons kontekstual.
5. **Kontrol Visibilitas:** Mendukung **Hide / Collapse** untuk menyembunyikan Wira saat pengunjung merasa terganggu, serta **Compact Restore Pill** di pojok kanan bawah untuk memunculkannya kembali kapan saja.
6. **Pemangkasan Scope Dots:** Tidak mengikutsertakan *Tauri desktop app*, *sticky notes/reminders*, dan *activity learning telemetry* di fase ini.
