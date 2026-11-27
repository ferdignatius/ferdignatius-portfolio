import type { PhilosophyPillar } from "../shared/types"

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
