export type ProjectCategory = "systems" | "frontend" | "platform"
export type ProjectFilterCategory = "all" | ProjectCategory
export type ProjectLocale = "id" | "en"
export type CaseFlowLaneStep = "problem" | "solution" | "result"

export interface CaseFlowLaneMeta {
  step: CaseFlowLaneStep
  stepNumber: string
  label: Record<ProjectLocale, string>
  stepLabel: Record<ProjectLocale, string>
}

export const CASE_FLOW_LANES: CaseFlowLaneMeta[] = [
  {
    step: "problem",
    stepNumber: "01",
    label: { id: "Problem", en: "Problem" },
    stepLabel: { id: "01 · Problem", en: "01 · Problem" },
  },
  {
    step: "solution",
    stepNumber: "02",
    label: { id: "Solution", en: "Solution" },
    stepLabel: { id: "02 · Solution", en: "02 · Solution" },
  },
  {
    step: "result",
    stepNumber: "03",
    label: { id: "Result", en: "Result" },
    stepLabel: { id: "03 · Result", en: "03 · Result" },
  },
]

export const PROJECT_FILTER_OPTIONS: {
  value: ProjectFilterCategory
  label: Record<ProjectLocale, string>
}[] = [
  { value: "all", label: { id: "Semua", en: "All" } },
  { value: "systems", label: { id: "Sistem", en: "Systems" } },
  { value: "frontend", label: { id: "Frontend", en: "Frontend" } },
  { value: "platform", label: { id: "Platform", en: "Platform" } },
]

export const WORKS_UI_COPY = {
  homeSection: {
    label: { id: "Karya Pilihan", en: "Selected Works" },
    heading: { id: "Arsip Rekayasa & Karya", en: "Engineering Works" },
    seeMore: { id: "Lihat Semua", en: "See More" },
    detailLabel: { id: "Lihat detail", en: "View details" },
    closeLabel: { id: "Tutup detail proyek", en: "Close project details" },
  },
  archivePage: {
    label: { id: "Arsip Karya", en: "Engineering Archive" },
    heading: { id: "Semua Proyek & Eksplorasi", en: "All Works & Explorations" },
    description: {
      id: "Kumpulan arsitektur sistem terdistribusi, platform produksi, dan sistem desain yang dibangun dengan ketelitian teknis.",
      en: "Selected distributed architectures, production platforms, and design systems built for long-term resilience.",
    },
    filterAriaLabel: {
      id: "Filter kategori proyek",
      en: "Filter project category",
    },
    closeLabel: { id: "Tutup detail proyek", en: "Close project details" },
  },
  drawer: {
    liveDemoLabel: { id: "Demo Langsung", en: "Live Demo" },
    sourceCodeLabel: { id: "Kode Sumber", en: "Source Code" },
  },
  caseFlow: {
    heading: { id: "Alur Kasus", en: "Case Flow" },
    subheading: {
      id: "Klik tiap node aksi untuk membaca rincian Problem, Solution, dan Result",
      en: "Click any action node to inspect the Problem, Solution, and Result breakdown",
    },
    closeTooltipLabel: { id: "Tutup tooltip", en: "Close tooltip" },
  },
} as const

export interface CaseFlowAction {
  id: string
  title: {
    id: string
    en: string
  }
  metric: {
    id: string
    en: string
  }
  details: {
    id: string
    en: string
  }
  points: {
    id: string[]
    en: string[]
  }
  edgeToNextLabel?: {
    id: string
    en: string
  }
}

export interface ProjectCaseFlow {
  problem: CaseFlowAction[]
  solution: CaseFlowAction[]
  result: CaseFlowAction[]
  feedbackEdgeLabel?: {
    id: string
    en: string
  }
}

export interface ProjectItem {
  id: string
  featured: boolean
  year: string
  category: ProjectCategory
  categoryLabel: {
    id: string
    en: string
  }
  title: string
  subtitle: {
    id: string
    en: string
  }
  description: {
    id: string
    en: string
  }
  highlights: {
    id: string[]
    en: string[]
  }
  caseFlow: ProjectCaseFlow
  tags: string[]
  imageSrc: string
  imageAlt: string
  repoUrl?: string
  liveUrl?: string
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "high-throughput-distributed-system",
    featured: true,
    year: "2025",
    category: "systems",
    categoryLabel: {
      id: "Sistem · Produksi",
      en: "Systems · Production",
    },
    title: "High-Throughput Distributed System",
    subtitle: {
      id: "Arsitektur microservices terdistribusi dengan fault-tolerance tinggi",
      en: "Fault-tolerant distributed microservices built for sustained throughput",
    },
    description: {
      id: "Dirancang untuk menangani lonjakan trafik tinggi secara konsisten dengan isolasi kegagalan, observabilitas menyeluruh, efisiensi memori, serta zero-downtime deployment.",
      en: "Engineered to sustain high request throughput with strict failure isolation, end-to-end observability, memory efficiency, and zero-downtime deployments.",
    },
    highlights: {
      id: [
        "Isolasi fault-domain dan retry backoff adaptif untuk menjaga reliabilitas layanan inti.",
        "Telemetry terstruktur dengan pelacakan latensi per-tahap dan alert otomatis.",
        "Pipeline rilis zero-downtime dengan verifikasi kesehatan sebelum cutover trafik.",
      ],
      en: [
        "Fault-domain isolation and adaptive retry policies protecting core service availability.",
        "Structured telemetry tracking stage-level latency and automated anomaly alerts.",
        "Zero-downtime deployment pipeline with automated health gates before traffic cutover.",
      ],
    },
    caseFlow: {
      problem: [
        {
          id: "traffic-surge",
          title: { id: "Lonjakan Trafik", en: "Traffic Surge" },
          metric: { id: "p99 > 1.8s", en: "p99 > 1.8s" },
          details: {
            id: "Beban puncak mendadak membuat layanan hilir melambat dan worker menahan koneksi terlalu lama.",
            en: "Sudden burst traffic slowed downstream dependencies while workers held connections open.",
          },
          points: {
            id: [
              "Lonjakan request bersamaan memicu antrean thread/goroutine menumpuk.",
              "Tidak ada batas waktu propagasi deadline antar-hop.",
            ],
            en: [
              "Concurrent request bursts piled up worker queues rapidly.",
              "Missing end-to-end deadline propagation across service hops.",
            ],
          },
          edgeToNextLabel: { id: "memicu", en: "triggers" },
        },
        {
          id: "pool-exhaustion",
          title: { id: "Saturasi Pool DB", en: "Pool Saturation" },
          metric: { id: "retry storm", en: "retry storm" },
          details: {
            id: "Retry serentak tanpa jitter menghabiskan pool koneksi database dan memicu kegagalan berantai.",
            en: "Synchronized retries without jitter exhausted database pools and caused cascading failures.",
          },
          points: {
            id: [
              "Pool koneksi cepat penuh saat terjadi pelambatan parsial.",
              "Layanan non-kritis ikut menggerus kapasitas jalur utama.",
            ],
            en: [
              "Connection pools saturated quickly during partial slowdowns.",
              "Non-critical workloads starved core request capacity.",
            ],
          },
          edgeToNextLabel: { id: "diisolasi", en: "isolated by" },
        },
      ],
      solution: [
        {
          id: "domain-bulkhead",
          title: { id: "Bulkhead Domain", en: "Domain Bulkhead" },
          metric: { id: "pool terpisah", en: "isolated pools" },
          details: {
            id: "Memisahkan worker kritis dan background ke bulkhead masing-masing dengan batas konkurensi dinamis.",
            en: "Separated critical and background workloads into dedicated bulkheads with dynamic concurrency caps.",
          },
          points: {
            id: [
              "Kegagalan satu domain tidak merembet ke domain inti.",
              "Circuit breaker otomatis terbuka saat error rate melewati ambang.",
            ],
            en: [
              "Single-domain degradations stay contained without cross-impact.",
              "Circuit breakers trip automatically when error thresholds breach.",
            ],
          },
          edgeToNextLabel: { id: "dilindungi", en: "paired with" },
        },
        {
          id: "jittered-retry",
          title: { id: "Retry Jitter + Trace", en: "Jittered Retry" },
          metric: { id: "OTel spans", en: "OTel spans" },
          details: {
            id: "Menerapkan exponential backoff dengan full jitter dan pelacakan OpenTelemetry di tiap boundary.",
            en: "Applied exponential backoff with full jitter alongside OpenTelemetry spans at every boundary.",
          },
          points: {
            id: [
              "Menghilangkan gelombang retry serentak saat pemulihan.",
              "Deadline propagation membatalkan kerja sia-sia di layanan hilir.",
            ],
            en: [
              "Eliminated thundering-herd retries during recovery windows.",
              "Deadline propagation cancels stale downstream work early.",
            ],
          },
          edgeToNextLabel: { id: "lolos gate", en: "passes gate" },
        },
      ],
      result: [
        {
          id: "bounded-latency",
          title: { id: "Latensi Terkendali", en: "Bounded p99" },
          metric: { id: "stabil saat puncak", en: "stable under load" },
          details: {
            id: "Klaster bertahan menghadapi lonjakan trafik tanpa retry storm dan visibilitas bottleneck real-time.",
            en: "Cluster absorbed burst traffic with zero retry storms and real-time bottleneck visibility.",
          },
          points: {
            id: [
              "Jejak latensi per-tahap langsung terlihat di dasbor observabilitas.",
              "Waktu diagnosa insiden turun drastis saat anomali muncul.",
            ],
            en: [
              "Stage-level latency traces surfaced directly in observability dashboards.",
              "Incident root-cause triage time dropped significantly.",
            ],
          },
          edgeToNextLabel: { id: "cutover", en: "cutover" },
        },
        {
          id: "zero-downtime",
          title: { id: "Rilis Zero-Downtime", en: "Zero-Downtime" },
          metric: { id: "auto health gate", en: "auto health gate" },
          details: {
            id: "Pipeline rilis otomatis memverifikasi kesehatan layanan sebelum mengarahkan trafik produksi.",
            en: "Release pipeline automatically verified service health before shifting production traffic.",
          },
          points: {
            id: [
              "Rollout aman tanpa memutus koneksi aktif pengguna.",
              "Rollback instan bila metrik error budget menyimpang.",
            ],
            en: [
              "Safe rollouts without dropping active user connections.",
              "Instant rollback triggers if error-budget metrics drift.",
            ],
          },
        },
      ],
      feedbackEdgeLabel: { id: "telemetry loop", en: "telemetry loop" },
    },
    tags: ["Distributed Systems", "Go", "PostgreSQL", "Observability"],
    imageSrc:
      "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg",
    imageAlt: "High-Throughput Distributed System visual preview",
  },
  {
    id: "nusantara-design-engine",
    featured: true,
    year: "2025",
    category: "frontend",
    categoryLabel: {
      id: "Frontend · Sistem Desain",
      en: "Frontend · Design System",
    },
    title: "Nusantara Design Engine",
    subtitle: {
      id: "Identitas visual Indonesia berpadu presisi Apple HIG",
      en: "Indonesian editorial craft paired with Apple HIG precision",
    },
    description: {
      id: "Sistem desain dua lapis di atas Tailwind v4, TanStack Start, dan primitif aksesibel WCAG AA dengan dukungan penuh prefers-reduced-motion serta token warna adaptif.",
      en: "A two-tier design system built on Tailwind v4, TanStack Start, and WCAG AA primitives with full prefers-reduced-motion compliance and adaptive surface tokens.",
    },
    highlights: {
      id: [
        "Arsitektur komponen dua tahap: primitif aksesibel di ui/ dan lapisan identitas Nusantara di refined/.",
        "Kontras teks WCAG AA teruji di mode terang (Soft Ivory) maupun gelap (Deep Charcoal).",
        "Animasi GPU 60fps menggunakan kurva ease-out terpusat tanpa layout shift.",
      ],
      en: [
        "Two-tier component pipeline separating accessible primitives from Nusantara design refinements.",
        "Verified WCAG AA contrast across Light (Soft Ivory) and Dark (Deep Charcoal) surfaces.",
        "60fps GPU-composited motion on a unified ease-out curve with zero layout shift.",
      ],
    },
    caseFlow: {
      problem: [
        {
          id: "adhoc-styles",
          title: { id: "Style Ad-Hoc", en: "Ad-Hoc Styling" },
          metric: { id: "token tersebar", en: "token drift" },
          details: {
            id: "Komponen halaman menduplikasi kelas mentah sehingga jarak dan warna mudah melenceng.",
            en: "Page components duplicated raw utility classes, causing spacing and color drift.",
          },
          points: {
            id: [
              "Perubahan tema terang/gelap rawan inkonsisten.",
              "Belum ada batas jelas antara primitif dan komponen desain.",
            ],
            en: [
              "Light and dark theme parity required manual per-page fixes.",
              "No clear boundary between primitives and design tokens.",
            ],
          },
          edgeToNextLabel: { id: "memengaruhi", en: "impacts" },
        },
        {
          id: "a11y-gaps",
          title: { id: "Celah Aksesibilitas", en: "A11y & Motion Gaps" },
          metric: { id: "kontras & focus", en: "contrast & focus" },
          details: {
            id: "Kontras teks WCAG AA dan prefers-reduced-motion belum dijaga secara terpusat.",
            en: "WCAG AA contrast and prefers-reduced-motion guards were not enforced centrally.",
          },
          points: {
            id: [
              "Focus ring dan keyboard navigation berbeda antar widget.",
              "Animasi belum seragam menghormati reduced-motion.",
            ],
            en: [
              "Focus rings and keyboard navigation varied across widgets.",
              "Animations lacked a unified reduced-motion guard.",
            ],
          },
          edgeToNextLabel: { id: "dipecah jadi", en: "refactored" },
        },
      ],
      solution: [
        {
          id: "ui-primitives",
          title: { id: "Primitif ui/", en: "ui/ Primitives" },
          metric: { id: "Base UI + ARIA", en: "Base UI + ARIA" },
          details: {
            id: "Membangun primitif aksesibel di src/components/ui/ dengan manajemen fokus dan ARIA baku.",
            en: "Built accessible primitives in src/components/ui/ with standardized focus and ARIA behavior.",
          },
          points: {
            id: [
              "Drawer, Dialog, dan Badge memakai primitif Base UI & shadcn.",
              "Aman untuk SSR TanStack Start tanpa hydration mismatch.",
            ],
            en: [
              "Drawer, Dialog, and Badge wrap Base UI & shadcn primitives.",
              "SSR-safe for TanStack Start with zero hydration mismatch.",
            ],
          },
          edgeToNextLabel: { id: "di-refine ke", en: "refined to" },
        },
        {
          id: "refined-layer",
          title: { id: "Lapisan refined/", en: "refined/ Layer" },
          metric: { id: "Tailwind v4 tokens", en: "Tailwind v4 tokens" },
          details: {
            id: "Menyatukan palet Nusantara, tipografi Cormorant/Manrope/Geist Mono, dan motion 60fps.",
            en: "Unified Nusantara palettes, Cormorant/Manrope/Geist Mono typography, and 60fps motion.",
          },
          points: {
            id: [
              "Soft Ivory & Deep Charcoal terpetakan ke semantic CSS tokens.",
              "Kurva ease-out terpusat hanya menganimasikan transform & opacity.",
            ],
            en: [
              "Soft Ivory & Deep Charcoal mapped cleanly to semantic CSS tokens.",
              "Unified ease-out curve animating transform and opacity only.",
            ],
          },
          edgeToNextLabel: { id: "menghasilkan", en: "delivers" },
        },
      ],
      result: [
        {
          id: "wcag-parity",
          title: { id: "Kontras WCAG AA", en: "WCAG AA Parity" },
          metric: { id: "Light & Dark", en: "Light & Dark" },
          details: {
            id: "Seluruh rute berbagi kontras teks dan target sentuh >= 44px yang konsisten.",
            en: "Every route shares verified text contrast and >= 44px touch targets.",
          },
          points: {
            id: [
              "Teks tetap terbaca di mode terang maupun mode gelap.",
              "Navigasi keyboard & screen reader bekerja seragam.",
            ],
            en: [
              "Readable typography across both light and dark modes.",
              "Consistent keyboard navigation and screen reader semantics.",
            ],
          },
          edgeToNextLabel: { id: "performa", en: "performance" },
        },
        {
          id: "zero-cls",
          title: { id: "60fps Bebas CLS", en: "60fps Zero CLS" },
          metric: { id: "0 layout shift", en: "0 layout shift" },
          details: {
            id: "Komponen baru dapat dirakit cepat tanpa menulis ulang style dasar atau memicu layout shift.",
            en: "New features compose rapidly without rewriting base styles or triggering layout shifts.",
          },
          points: {
            id: [
              "Bundle bersih dan modular antara ui/ dan refined/.",
              "Patuh penuh pada preferensi prefers-reduced-motion.",
            ],
            en: [
              "Clean modular split between ui/ and refined/.",
              "Full compliance with prefers-reduced-motion.",
            ],
          },
        },
      ],
      feedbackEdgeLabel: { id: "design tokens", en: "design tokens" },
    },
    tags: ["React 19", "TanStack Start", "Tailwind v4", "WCAG AA"],
    imageSrc: "/ocean/build/ocean.png",
    imageAlt: "Nusantara Design Engine ocean horizon preview",
  },
  {
    id: "wira-wayang-companion",
    featured: true,
    year: "2025",
    category: "platform",
    categoryLabel: {
      id: "Interaktif · AI Companion",
      en: "Interactive · AI Companion",
    },
    title: "Wira Digital Wayang Companion",
    subtitle: {
      id: "Pendamping interaktif Nusantara dengan ekspresi & tur terpandu",
      en: "Interactive Nusantara companion with expressive states and guided tours",
    },
    description: {
      id: "Asisten portofolio interaktif berbasis vector 60fps, state machine emosi, penjelajahan rel bawah, dan streaming jawaban kontekstual melalui server route TanStack Start.",
      en: "Interactive portfolio companion combining a 60fps vector mascot, emotional state engine, bottom-rail physics, and streaming contextual replies via TanStack Start.",
    },
    highlights: {
      id: [
        "Maskot vector 10 ekspresi dengan pelacakan scroll meja Hero ke dock kanan bawah.",
        "Permukaan Apple Liquid Glass dengan dukungan mode fokus dan tur halaman terpandu.",
        "Integrasi streaming SSE ringan dengan fallback pengetahuan lokal yang akurat.",
      ],
      en: [
        "10-mood vector mascot with smooth scroll-linked transition from Hero desk to bottom dock.",
        "Apple Liquid Glass surfaces paired with guided spotlight portfolio walkthroughs.",
        "Lightweight SSE streaming integration with accurate local fallback knowledge.",
      ],
    },
    caseFlow: {
      problem: [
        {
          id: "static-widget",
          title: { id: "Widget Terpisah", en: "Disconnected Widget" },
          metric: { id: "terasa tempelan", en: "bolted-on UI" },
          details: {
            id: "Chatbot konvensional hanya diam di pojok tanpa keterikatan visual dengan Hero Nusantara.",
            en: "Conventional chat widgets sit in a corner with no visual continuity with the Hero stage.",
          },
          points: {
            id: [
              "Tidak ada transisi dari elemen halaman ke asisten.",
              "Z-index panel sering bertabrakan dengan drawer/modal lain.",
            ],
            en: [
              "No physical continuity from the Hero stage to the assistant.",
              "Floating panels risked z-index collisions with drawers and modals.",
            ],
          },
          edgeToNextLabel: { id: "memicu", en: "leads to" },
        },
        {
          id: "slow-replies",
          title: { id: "Respons Kaku", en: "Rigid Replies" },
          metric: { id: "latensi tinggi", en: "high latency" },
          details: {
            id: "Jawaban AI terasa lambat jika tanpa streaming dan fallback pengetahuan lokal.",
            en: "AI responses felt sluggish without SSE streaming and local contextual fallback.",
          },
          points: {
            id: [
              "Pengunjung menunggu lama sebelum teks muncul.",
              "Gagal menjawab cepat ketika API eksternal tidak aktif.",
            ],
            en: [
              "Visitors waited for full responses before seeing text.",
              "No instant fallback when external LLM endpoints are offline.",
            ],
          },
          edgeToNextLabel: { id: "diatasi", en: "solved by" },
        },
      ],
      solution: [
        {
          id: "hero-to-dock",
          title: { id: "Transisi Hero → Dock", en: "Hero → Dock GPU" },
          metric: { id: "10 mood vector", en: "10 vector moods" },
          details: {
            id: "Maskot Wira bergerak mulus dari belakang meja Hero ke dock kanan bawah via GPU transform.",
            en: "Wira mascot glides from behind the Hero desk into the bottom-right dock via GPU transforms.",
          },
          points: {
            id: [
              "Tanpa layout reflow selama scroll berlangsung.",
              "Layering z-index rapi di bawah Drawer proyek.",
            ],
            en: [
              "Zero layout reflows while scrolling the page.",
              "Clean z-index hierarchy beneath project drawers.",
            ],
          },
          edgeToNextLabel: { id: "didukung", en: "powered by" },
        },
        {
          id: "sse-tour",
          title: { id: "SSE + Tur Spotlight", en: "SSE + Guided Tour" },
          metric: { id: "local fallback", en: "local fallback" },
          details: {
            id: "Server route SSE streaming dipadukan dengan tur spotlight interaktif antar-section.",
            en: "SSE streaming server route paired with interactive section-by-section spotlight tours.",
          },
          points: {
            id: [
              "Token jawaban tampil instan secara streaming.",
              "Mode Liquid Glass menjaga keterbacaan teks di atas halaman.",
            ],
            en: [
              "Streamed tokens appear immediately as they arrive.",
              "Apple Liquid Glass surfaces keep chat text crisp over content.",
            ],
          },
          edgeToNextLabel: { id: "hasilnya", en: "yields" },
        },
      ],
      result: [
        {
          id: "guided-story",
          title: { id: "Tur Terpandu Hidup", en: "Live Guided Tours" },
          metric: { id: "60fps smooth", en: "60fps smooth" },
          details: {
            id: "Pengunjung dapat menjelajahi tiap section dan menanyakan detail proyek secara langsung.",
            en: "Visitors navigate sections via guided spotlight tours and ask project questions inline.",
          },
          points: {
            id: [
              "Transisi mulus di desktop maupun mobile.",
              "Menghormati prefers-reduced-motion sepenuhnya.",
            ],
            en: [
              "Smooth transitions across both desktop and mobile viewports.",
              "Fully respects prefers-reduced-motion settings.",
            ],
          },
          edgeToNextLabel: { id: "cadangan", en: "resilience" },
        },
        {
          id: "always-available",
          title: { id: "Selalu Responsif", en: "Always Responsive" },
          metric: { id: "zero dead-end", en: "zero dead-end" },
          details: {
            id: "Fallback pengetahuan lokal memastikan Wira tetap membantu kapan pun dibutuhkan.",
            en: "Local knowledge fallback ensures Wira stays helpful even without external API access.",
          },
          points: {
            id: [
              "Pertanyaan umum tentang keahlian & proyek dijawab instan.",
              "Pengalaman konsisten di seluruh rute portofolio.",
            ],
            en: [
              "Common questions on skills and projects resolve instantaneously.",
              "Consistent companion experience across all portfolio routes.",
            ],
          },
        },
      ],
      feedbackEdgeLabel: { id: "mood state", en: "mood state" },
    },
    tags: ["TypeScript", "Motion", "SSE Streaming", "SVG"],
    imageSrc: "/mascot/build/look_test.png",
    imageAlt: "Wira Digital Wayang Companion preview",
  },
  {
    id: "event-driven-ledger-pipeline",
    featured: false,
    year: "2024",
    category: "systems",
    categoryLabel: {
      id: "Backend · Data Pipeline",
      en: "Backend · Data Pipeline",
    },
    title: "Idempotent Event Ledger Pipeline",
    subtitle: {
      id: "Pemrosesan transaksi berbasis event dengan jaminan konsistensi ketat",
      en: "Event-driven transaction processing with strict idempotency guarantees",
    },
    description: {
      id: "Pipeline pemrosesan event transaksi dengan outbox pattern, deduplikasi deterministik, dan rekonsiliasi otomatis untuk menjaga integritas data finansial.",
      en: "Transaction event pipeline built around the transactional outbox pattern, deterministic deduplication, and automated reconciliation for financial data integrity.",
    },
    highlights: {
      id: [
        "Outbox pattern atomik untuk mencegah kehilangan event antar layanan.",
        "Idempotency key deterministik pada jalur retry dan dead-letter replay.",
      ],
      en: [
        "Atomic transactional outbox preventing cross-service event loss.",
        "Deterministic idempotency keys across retries and dead-letter replay.",
      ],
    },
    caseFlow: {
      problem: [
        {
          id: "dual-write",
          title: { id: "Celah Dual-Write", en: "Dual-Write Gap" },
          metric: { id: "event hilang", en: "event loss risk" },
          details: {
            id: "Commit DB dan publish ke message broker yang terpisah rawan kehilangan event saat crash.",
            en: "Separate DB commits and broker publishes risked losing events on process crashes.",
          },
          points: {
            id: [
              "State ledger antar layanan bisa menyimpang.",
              "Sulit melacak event mana yang gagal terkirim.",
            ],
            en: [
              "Cross-service ledger state could drift silently.",
              "Hard to pinpoint which uncommitted events were dropped.",
            ],
          },
          edgeToNextLabel: { id: "berisiko", en: "causes" },
        },
        {
          id: "dup-replay",
          title: { id: "Replay Ganda", en: "Duplicate Replay" },
          metric: { id: "mutasi ganda", en: "double apply" },
          details: {
            id: "Retry worker tanpa kunci unik deterministik berisiko memproses transaksi lebih dari sekali.",
            en: "Worker retries without deterministic keys risked double-applying financial mutations.",
          },
          points: {
            id: [
              "Dead-letter replay butuh verifikasi manual.",
              "Audit rekonsiliasi memakan waktu saat beban tinggi.",
            ],
            en: [
              "Dead-letter replay required manual verification.",
              "Reconciliation audits slowed down high-volume operations.",
            ],
          },
          edgeToNextLabel: { id: "diperbaiki", en: "fixed with" },
        },
      ],
      solution: [
        {
          id: "atomic-outbox",
          title: { id: "Outbox Atomik", en: "Atomic Outbox" },
          metric: { id: "1 transaksi ACID", en: "1 ACID tx" },
          details: {
            id: "Menyimpan mutasi ledger dan event outbox dalam satu transaksi PostgreSQL yang sama.",
            en: "Persisted ledger mutations and outbox rows within the exact same PostgreSQL transaction.",
          },
          points: {
            id: [
              "Relay worker membaca outbox dengan checkpoint aman.",
              "Menjamin setiap transaksi tercatat pasti memiliki event.",
            ],
            en: [
              "Relay worker tails the outbox with durable checkpoints.",
              "Guarantees every committed transaction emits an event.",
            ],
          },
          edgeToNextLabel: { id: "divalidasi", en: "guarded by" },
        },
        {
          id: "idempotency-key",
          title: { id: "Idempotency Key", en: "Idempotency Key" },
          metric: { id: "dedup deterministik", en: "deterministic dedup" },
          details: {
            id: "Setiap consumer memvalidasi idempotency key deterministik sebelum mengubah saldo.",
            en: "Every consumer validates a deterministic idempotency key before mutating balances.",
          },
          points: {
            id: [
              "Duplikasi event akibat retry otomatis diabaikan aman.",
              "Job rekonsiliasi berkala mencocokkan saldo akhir.",
            ],
            en: [
              "Duplicate deliveries on retry are safely discarded.",
              "Scheduled reconciliation jobs verify final ledger balances.",
            ],
          },
          edgeToNextLabel: { id: "menjamin", en: "ensures" },
        },
      ],
      result: [
        {
          id: "zero-loss",
          title: { id: "Zero Lost Events", en: "Zero Lost Events" },
          metric: { id: "100% teraudit", en: "100% auditable" },
          details: {
            id: "Integritas data finansial tetap terjaga meski worker atau broker sempat restart.",
            en: "Financial data integrity held firm across worker and broker restarts.",
          },
          points: {
            id: [
              "Tidak ada gap antara catatan transaksi dan event downstream.",
              "Jejak audit penuh tersedia untuk setiap mutasi.",
            ],
            en: [
              "No gap between committed transactions and downstream events.",
              "Complete audit trail preserved for every mutation.",
            ],
          },
          edgeToNextLabel: { id: "pemulihan", en: "recovery" },
        },
        {
          id: "safe-dlq",
          title: { id: "DLQ Replay Aman", en: "Safe DLQ Replay" },
          metric: { id: "at-most-once", en: "at-most-once" },
          details: {
            id: "Operator dapat memutar ulang batch gagal kapan saja tanpa efek samping ganda.",
            en: "Operators can replay failed batches safely without double-processing side effects.",
          },
          points: {
            id: [
              "Beban rekonsiliasi manual tim operasional turun drastis.",
              "Pemulihan insiden jauh lebih cepat dan terprediksi.",
            ],
            en: [
              "Manual reconciliation overhead dropped dramatically.",
              "Incident recovery became fast and predictable.",
            ],
          },
        },
      ],
      feedbackEdgeLabel: { id: "reconcile check", en: "reconcile check" },
    },
    tags: ["Event Sourcing", "PostgreSQL", "Worker Queue", "TypeScript"],
    imageSrc: "/mascot/build/mood0_happy.png",
    imageAlt: "Idempotent Event Ledger Pipeline preview",
  },
  {
    id: "realtime-telemetry-console",
    featured: false,
    year: "2024",
    category: "platform",
    categoryLabel: {
      id: "Platform · Observabilitas",
      en: "Platform · Observability",
    },
    title: "Unified Telemetry & Release Console",
    subtitle: {
      id: "Dasbor pemantauan rilis dan metrik latensi lintas lingkungan",
      en: "Release health and cross-environment latency monitoring console",
    },
    description: {
      id: "Antarmuka operasional untuk memantau status deployment, error budget, dan trace request secara ringkas agar tim teknik dapat mengambil keputusan cepat saat insiden.",
      en: "Operational console surfacing deployment status, error budgets, and request traces cleanly so engineering teams can triage incidents quickly.",
    },
    highlights: {
      id: [
        "Hierarki visual berbasis metrik kunci dan angka tabular-nums.",
        "Navigasi keyboard penuh dan filter cepat per layanan produksi.",
      ],
      en: [
        "Metric-first visual hierarchy using tabular-nums alignment.",
        "Full keyboard navigation and instant filtering across production services.",
      ],
    },
    caseFlow: {
      problem: [
        {
          id: "split-signals",
          title: { id: "Sinyal Terpisah", en: "Split Signals" },
          metric: { id: "banyak tab", en: "multi-tab triage" },
          details: {
            id: "Status deployment, error budget, dan trace tersebar di beberapa alat berbeda saat insiden.",
            en: "Deploy markers, error budgets, and traces lived across separate tools during incidents.",
          },
          points: {
            id: [
              "Sulit mencocokkan commit rilis dengan lonjakan latensi.",
              "Angka metrik tidak sejajar sehingga lambat dipindai.",
            ],
            en: [
              "Hard to correlate recent releases with latency spikes.",
              "Unaligned metric digits slowed visual scanning.",
            ],
          },
          edgeToNextLabel: { id: "disatukan", en: "unified into" },
        },
      ],
      solution: [
        {
          id: "unified-stream",
          title: { id: "Stream Terpadu", en: "Unified Stream" },
          metric: { id: "tabular-nums", en: "tabular-nums" },
          details: {
            id: "Menyatukan timeline rilis dan metrik latensi dalam satu konsol streaming dengan angka rata kolom.",
            en: "Combined release timelines and latency metrics into a single streaming console.",
          },
          points: {
            id: [
              "Seluruh angka memakai tabular-nums agar mudah dibandingkan.",
              "Korelasi langsung antara rilis dan error-budget burn.",
            ],
            en: [
              "All figures use tabular-nums for instant vertical comparison.",
              "Direct visual link between deployments and error-budget burn.",
            ],
          },
          edgeToNextLabel: { id: "ditambah", en: "paired with" },
        },
        {
          id: "kbd-filter",
          title: { id: "Navigasi Keyboard", en: "Keyboard Filter" },
          metric: { id: "staging / prod", en: "staging / prod" },
          details: {
            id: "Filter cepat lintas environment dan layanan produksi langsung dari keyboard.",
            en: "Instant cross-environment and service filtering directly from keyboard shortcuts.",
          },
          points: {
            id: [
              "Berpindah layanan tanpa melepas tangan dari keyboard.",
              "Mengurangi noise visual dengan hierarki metrik utama.",
            ],
            en: [
              "Switch services rapidly without leaving the keyboard.",
              "Reduced visual noise through metric-first hierarchy.",
            ],
          },
          edgeToNextLabel: { id: "menghasilkan", en: "delivers" },
        },
      ],
      result: [
        {
          id: "fast-triage",
          title: { id: "Triase Lebih Cepat", en: "Rapid Triage" },
          metric: { id: "1 layar terpadu", en: "1 unified view" },
          details: {
            id: "Tim on-call dapat memutuskan rollback atau mitigasi dalam satu tampilan yang tenang.",
            en: "On-call teams make rollback and mitigation calls inside one calm operational view.",
          },
          points: {
            id: [
              "Korelasi deployment-ke-anomali terbaca seketika.",
              "Nyaman dipantau berjam-jam di mode terang maupun gelap.",
            ],
            en: [
              "Deployment-to-anomaly correlation visible immediately.",
              "Comfortable for extended monitoring in light and dark modes.",
            ],
          },
        },
      ],
    },
    tags: ["React", "Telemetry", "Streaming", "Design Systems"],
    imageSrc: "/mascot/build/mood8_greeting.png",
    imageAlt: "Unified Telemetry & Release Console preview",
  },
]
