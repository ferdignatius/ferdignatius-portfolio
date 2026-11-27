export type TimelineCategory = "career" | "education"
export type TimelineFilterCategory = "all" | TimelineCategory

export interface LocalizedText {
  id: string
  en: string
}

export const TIMELINE_FILTER_OPTIONS: {
  value: TimelineFilterCategory
  label: LocalizedText
}[] = [
  { value: "all", label: { id: "Semua", en: "All" } },
  { value: "career", label: { id: "Karir", en: "Career" } },
  { value: "education", label: { id: "Edukasi", en: "Education" } },
]

export const ABOUT_UI_COPY = {
  homeSection: {
    label: { id: "Tentang", en: "About" },
    heading: {
      id: "Harmoni Rekayasa dan Kebijaksanaan Nusantara",
      en: "Harmony of Systems and Archipelago Wisdom",
    },
    description: {
      id: "Merancang arsitektur sistem skala tinggi dengan kepekaan rasa Nusantara. Kode dibangun untuk keandalan jangka panjang, sistem tangguh, dan antarmuka presisi.",
      en: "Engineering high-throughput distributed systems anchored in Nusantara craftsmanship. Built for production resilience, maintainability, and tactile interfaces.",
    },
    seeMore: { id: "Selengkapnya", en: "See More" },
    downloadCv: { id: "Unduh CV", en: "Download CV" },
    resumeHref: "/resume.pdf",
    imageHint: "Ferdinand Ignatius Surya",
    images: [
      "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg",
      "/mascot/build/mood0_happy.png",
      "/mascot/build/mood8_greeting.png",
      "/mascot/build/look_test.png",
    ],
  },
  aboutPage: {
    label: { id: "Tentang Saya", en: "About Me" },
    name: "Ferdinand Ignatius Surya",
    tagline: {
      id: "Berakar pada Kearifan, Dibentuk oleh Karya",
      en: "Rooted in Wisdom, Shaped by Creation",
    },
    bio: {
      id: "Software engineer yang merancang sistem web skala tinggi, fondasi fullstack yang tangguh, serta antarmuka presisi bernapaskan kepekaan rasa Nusantara.",
      en: "Software engineer building high-throughput web systems, resilient fullstack architectures, and precise interfaces inspired by Nusantara craftsmanship.",
    },
    downloadCv: { id: "Unduh CV", en: "Download CV" },
    contactMe: { id: "Hubungi Saya", en: "Contact Me" },
    resumeHref: "/resume.pdf",
  },
  achievements: {
    label: { id: "02 · Pencapaian", en: "02 · Achievements" },
    heading: { id: "Pencapaian & Dampak", en: "Achievements & Impact" },
    description: {
      id: "Tonggak kontribusi arsitektur sistem, standar aksesibilitas, serta pengakuan rekayasa produk digital.",
      en: "Selected milestones in distributed system scale, accessibility craftsmanship, and technical leadership.",
    },
  },
  timeline: {
    label: { id: "03 · Karir & Edukasi", en: "03 · Career & Education" },
    heading: { id: "Perjalanan Karir & Edukasi", en: "Career & Education" },
    description: {
      id: "Linimasa kronologis pengalaman rekayasa perangkat lunak dan landasan akademik.",
      en: "Chronological record of engineering roles and academic computer science foundations.",
    },
    filterAriaLabel: { id: "Filter lini masa", en: "Filter timeline" },
    highlightsLabel: { id: "Sorotan & Dampak", en: "Highlights & Impact" },
    emptyMessage: {
      id: "Belum ada entri untuk kategori ini.",
      en: "No timeline entries match this category.",
    },
    showAllLabel: { id: "Tampilkan Semua", en: "Show All" },
    countTemplate: {
      id: "Menampilkan {count} entri lini masa.",
      en: "Showing {count} timeline entries.",
    },
    categoryLabels: {
      career: { id: "Karir", en: "Career" },
      education: { id: "Edukasi", en: "Education" },
    },
  },
} as const

export interface TimelineEntry {
  id: string
  category: TimelineCategory
  period: string
  title: LocalizedText
  organization: string
  location: string
  summary: LocalizedText
  highlights: {
    id: string[]
    en: string[]
  }
}

export interface AchievementItem {
  id: string
  year: string
  category: LocalizedText
  title: LocalizedText
  description: LocalizedText
  metric?: string
}

export interface PhilosophyPillar {
  id: string
  name: string
  sanskritOrNusantara?: string
  title: LocalizedText
  description: LocalizedText
}

export interface AboutTocItem {
  id: string
  code: string
  label: LocalizedText
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: "responsibility",
    name: "Responsibility",
    sanskritOrNusantara: "Tanggung Jawab",
    title: {
      id: "Kepemilikan & Keandalan Penuh",
      en: "Ownership & Production Reliability",
    },
    description: {
      id: "Bertanggung jawab dari arsitektur hingga operasional produksi: kode teruji, batas keamanan terukur, observabilitas jelas, dan sistem tahan gangguan.",
      en: "Responsible from architecture to production operations: tested code, measured security boundaries, clear observability, and fault-tolerant systems.",
    },
  },
  {
    id: "wisdom",
    name: "Wisdom",
    sanskritOrNusantara: "Kebijaksanaan",
    title: {
      id: "Penyelesaian Akar Masalah",
      en: "Problem-First Engineering",
    },
    description: {
      id: "Pahami konteks masalah, kebutuhan pengguna, dan trade-off arsitektur sebelum menulis kode agar solusi tepat sasaran.",
      en: "Understand the core problem, user needs, and architectural trade-offs before writing code so solutions hit the mark.",
    },
  },
  {
    id: "sustainability",
    name: "Sustainability",
    sanskritOrNusantara: "Keberlanjutan",
    title: {
      id: "Arsitektur Modular & Rawat-Mudah",
      en: "Maintainable & Modular Architecture",
    },
    description: {
      id: "Membangun fondasi modular dengan pengujian otomatis agar mudah dikembangkan lintas tim dan siap menghadapi pertumbuhan beban kerja.",
      en: "Build modular foundations with automated tests that stay easy to maintain across teams and adapt to growing workloads.",
    },
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "distributed-throughput",
    year: "2025",
    category: {
      id: "Arsitektur Sistem",
      en: "Systems Architecture",
    },
    title: {
      id: "Optimasi Pipeline Terdistribusi",
      en: "Distributed Pipeline Optimization",
    },
    description: {
      id: "Merancang pipeline asinkron dan caching berlapis untuk menangani lonjakan beban trafik produksi tanpa downtime.",
      en: "Designed asynchronous pipelines and multi-tier caching to handle production load spikes with zero downtime.",
    },
    metric: "10x Scale",
  },
  {
    id: "nusantara-design-system",
    year: "2024",
    category: {
      id: "Frontend & Aksesibilitas",
      en: "Frontend & Accessibility",
    },
    title: {
      id: "Sistem Desain & Aksesibilitas WCAG AA",
      en: "Design System & WCAG AA Compliance",
    },
    description: {
      id: "Membangun pustaka komponen dengan dukungan navigasi keyboard lengkap, kontras adaptif, dan preferensi reduced-motion.",
      en: "Built component library with full keyboard navigation support, adaptive contrast, and reduced-motion preferences.",
    },
    metric: "WCAG AA",
  },
  {
    id: "engineering-showcase",
    year: "2023",
    category: {
      id: "Kompetisi & Inovasi",
      en: "Competition & Innovation",
    },
    title: {
      id: "Finalis Rekayasa Produk Digital",
      en: "Digital Product Engineering Finalist",
    },
    description: {
      id: "Memimpin arsitektur teknis dalam kompetisi software engineering nasional, meraih penghargaan untuk keandalan sistem dan pengalaman pengguna.",
      en: "Led technical architecture in a national software engineering competition, recognized for system reliability and user experience.",
    },
    metric: "Top 3",
  },
]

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

export const ABOUT_TOC_ITEMS: AboutTocItem[] = [
  {
    id: "about-intro",
    code: "01",
    label: {
      id: "Intro & CV",
      en: "Intro & CV",
    },
  },
  {
    id: "about-achievements",
    code: "02",
    label: {
      id: "Pencapaian",
      en: "Achievements",
    },
  },
  {
    id: "about-timeline",
    code: "03",
    label: {
      id: "Karir & Edukasi",
      en: "Career & Education",
    },
  },
  {
    id: "about-contact",
    code: "04",
    label: {
      id: "Contact Me",
      en: "Contact Me",
    },
  },
]
