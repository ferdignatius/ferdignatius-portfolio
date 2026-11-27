import type { TourStep } from "@/features/chatbot/types/companion"

export const PORTFOLIO_TOUR_STEPS: ReadonlyArray<TourStep> = [
  {
    id: "act-1",
    selector: '[data-guide="act-1"]',
    title: {
      id: "Babak I — Lanskap Nusantara",
      en: "Act I — The Living Landscape",
    },
    description: {
      id: "Portal pembuka bertema Nusantara Romanticism dengan karya Raden Saleh (ca. 1867) yang menegaskan harmoni 70% alam dan 30% peradaban.",
      en: "An opening Nusantara Romanticism portal featuring Raden Saleh's 1867 landscape, framing a 70% nature to 30% civilization balance.",
    },
  },
  {
    id: "about",
    selector: '[data-guide="about"]',
    title: {
      id: "Tentang & Filosofi Rekayasa",
      en: "About & Engineering Craft",
    },
    description: {
      id: "Ringkasan bagaimana Ferdinand memadukan arsitektur sistem terdistribusi dengan ketelitian UI berstandar Apple HIG.",
      en: "How Ferdinand pairs high-throughput distributed systems with Apple-grade interface precision.",
    },
  },
  {
    id: "act-2",
    selector: '[data-guide="act-2"]',
    title: {
      id: "Babak II — Teater Kebijaksanaan",
      en: "Act II — Interactive Wayang Theatre",
    },
    description: {
      id: "Ruang kontemplasi tempat nilai kearifan Wayang Nusantara menjadi kompas pengambilan keputusan teknis.",
      en: "A contemplative stage where Wayang cultural wisdom informs long-term technical stewardship.",
    },
  },
  {
    id: "act-3",
    selector: '[data-guide="act-3"]',
    title: {
      id: "Babak III — Arsip Karya & CV",
      en: "Act III — Engineering Works & CV",
    },
    description: {
      id: "Kumpulan proyek inti — mulai dari sistem terdistribusi hingga Nusantara Design Engine — lengkap dengan tautan unduh CV PDF.",
      en: "Core engineering works spanning distributed systems and the Nusantara Design Engine, alongside the downloadable PDF CV.",
    },
  },
  {
    id: "epilogue",
    selector: '[data-guide="epilogue"]',
    title: {
      id: "Epilogue — Mari Berkolaborasi",
      en: "Epilogue — Leave a Legacy",
    },
    description: {
      id: "Pintu kontak langsung untuk peluang kepemimpinan teknik, arsitektur produk, maupun kolaborasi kreatif.",
      en: "Direct contact point for technical leadership, product engineering, and meaningful collaborations.",
    },
  },
]
