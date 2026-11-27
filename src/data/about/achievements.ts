import type { AchievementItem } from "../shared/types"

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
