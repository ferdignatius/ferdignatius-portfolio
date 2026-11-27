import { PROJECT_CASE_FLOWS } from "./case-flows"
import type { ProjectItem } from "../shared/types"

// ============================================================================
// Featured & Archived Engineering Projects
// ============================================================================

export const PROJECTS: ProjectItem[] = [
  {
    id: "high-throughput-distributed-system",
    featured: true,
    year: "2025",
    category: "systems",
    categoryLabel: { id: "Sistem · Produksi", en: "Systems · Production" },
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
    caseFlow: PROJECT_CASE_FLOWS["high-throughput-distributed-system"],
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
    categoryLabel: { id: "Frontend · Sistem Desain", en: "Frontend · Design System" },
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
    caseFlow: PROJECT_CASE_FLOWS["nusantara-design-engine"],
    tags: ["React 19", "TanStack Start", "Tailwind v4", "WCAG AA"],
    imageSrc: "/ocean/build/ocean.png",
    imageAlt: "Nusantara Design Engine ocean horizon preview",
  },
  {
    id: "wira-wayang-companion",
    featured: true,
    year: "2025",
    category: "platform",
    categoryLabel: { id: "Interaktif · AI Companion", en: "Interactive · AI Companion" },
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
    caseFlow: PROJECT_CASE_FLOWS["wira-wayang-companion"],
    tags: ["TypeScript", "Motion", "SSE Streaming", "SVG"],
    imageSrc: "/mascot/build/look_test.png",
    imageAlt: "Wira Digital Wayang Companion preview",
  },
  {
    id: "event-driven-ledger-pipeline",
    featured: false,
    year: "2024",
    category: "systems",
    categoryLabel: { id: "Backend · Data Pipeline", en: "Backend · Data Pipeline" },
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
    caseFlow: PROJECT_CASE_FLOWS["event-driven-ledger-pipeline"],
    tags: ["Event Sourcing", "PostgreSQL", "Worker Queue", "TypeScript"],
    imageSrc: "/mascot/build/mood0_happy.png",
    imageAlt: "Idempotent Event Ledger Pipeline preview",
  },
  {
    id: "realtime-telemetry-console",
    featured: false,
    year: "2024",
    category: "platform",
    categoryLabel: { id: "Platform · Observabilitas", en: "Platform · Observability" },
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
    caseFlow: PROJECT_CASE_FLOWS["realtime-telemetry-console"],
    tags: ["React", "Telemetry", "Streaming", "Design Systems"],
    imageSrc: "/mascot/build/mood8_greeting.png",
    imageAlt: "Unified Telemetry & Release Console preview",
  },
]
