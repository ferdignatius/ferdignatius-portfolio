import type { TimelineEntry } from "../shared/types"

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "senior-product-engineer",
    category: "career",
    period: "2024 — Present",
    title: {
      id: "Software Engineer & System Builder",
      en: "Software Engineer & System Builder",
    },
    organization: "Independent & Product Engineering Studio",
    location: "Jakarta, Indonesia",
    summary: {
      id: "Membangun aplikasi web fullstack dan sistem terdistribusi dengan fokus pada keandalan produksi dan detail antarmuka pengguna.",
      en: "Building fullstack web applications and distributed systems focused on production reliability and refined UI details.",
    },
    highlights: {
      id: [
        "Merancang arsitektur API latensi rendah dan pipeline asinkron dengan observabilitas terstruktur.",
        "Membangun pustaka komponen modular berbasis TypeScript strict dan automated testing.",
      ],
      en: [
        "Designed low-latency API architectures and asynchronous pipelines with structured observability.",
        "Built modular component libraries with strict TypeScript types and automated tests.",
      ],
    },
  },
  {
    id: "fullstack-engineer",
    category: "career",
    period: "2022 — 2024",
    title: {
      id: "Fullstack Software Engineer",
      en: "Fullstack Software Engineer",
    },
    organization: "Nusantara Tech Collective",
    location: "Bandung, Indonesia",
    summary: {
      id: "Bekerja dalam tim produk untuk mengembangkan platform web dari skema database hingga antarmuka pengguna.",
      en: "Worked with product teams delivering web platforms from database schema design to frontend interfaces.",
    },
    highlights: {
      id: [
        "Optimasi query database dan antrean background job untuk menurunkan p95 latency endpoint utama.",
        "Menyusun dokumentasi arsitektur dan checklist code review untuk mempercepat onboarding tim.",
      ],
      en: [
        "Optimized database queries and background job queues, cutting p95 latency on core endpoints.",
        "Documented architecture patterns and code review checklists to speed up team onboarding.",
      ],
    },
  },
  {
    id: "bachelor-informatics",
    category: "education",
    period: "2019 — 2023",
    title: {
      id: "Sarjana Ilmu Komputer / Teknik Informatika",
      en: "B.Sc. in Computer Science / Informatics",
    },
    organization: "Institut Teknologi & Rekayasa Nusantara",
    location: "Indonesia",
    summary: {
      id: "Studi mendalam fondasi ilmu komputer: sistem terdistribusi, rekayasa perangkat lunak, algoritma, dan interaksi manusia-komputer.",
      en: "Core computer science studies: distributed systems, software engineering, algorithms, and human-computer interaction.",
    },
    highlights: {
      id: [
        "Tugas akhir tentang ketahanan komunikasi antarlayanan dan pola circuit breaker.",
        "Asisten laboratorium algoritma pemrograman dan mentor komunitas rekayasa perangkat lunak kampus.",
      ],
      en: [
        "Thesis on fault-tolerant service communication and circuit breaker patterns.",
        "Teaching assistant for algorithms lab and student mentor in software engineering.",
      ],
    },
  },
]
