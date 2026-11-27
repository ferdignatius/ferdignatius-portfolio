export const TESTIMONIALS_UI_COPY = {
  defaultPinnedIndex: 1,
  groupAriaLabel: {
    id: "Testimoni rekan kerja dan kolaborator",
    en: "Testimonials from colleagues and collaborators",
  },
  epilogue: {
    heading: {
      id: "Dibangun untuk Kolaborasi",
      en: "Built with People in Mind",
    },
    description: {
      id: "Tertarik mendiskusikan peran rekayasa, arsitektur sistem, atau proyek bermakna? Geser bilah di bawah untuk langsung mengirim email.",
      en: "Interested in discussing engineering leadership, system architecture, or meaningful products? Slide below to open an email directly.",
    },
    backdropSrc:
      "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg",
  },
} as const

export interface CollaboratorTestimonial {
  id: string
  name: string
  initials: string
  role: {
    id: string
    en: string
  }
  quote: {
    id: string
    en: string
  }
  /** Solid Nusantara background color while awaiting real portrait photography */
  cardBgClass: string
  cardTextClass: string
  /** Optional portrait image path; renders automatically when provided */
  photoSrc?: string
  tiltDeg: number
  archOffsetClass: string
}

export const COLLABORATOR_TESTIMONIALS: CollaboratorTestimonial[] = [
  {
    id: "person-1",
    name: "Raka Pratama",
    initials: "RP",
    role: {
      id: "Engineering Lead · Rekan Tim",
      en: "Engineering Lead · Teammate",
    },
    quote: {
      id: "Ferdinand selalu menjaga ketenangan tim saat rilis besar dan merapikan arsitektur sebelum menjadi utang teknis.",
      en: "Ferdinand keeps releases calm under pressure and resolves architectural bottlenecks before they become tech debt.",
    },
    cardBgClass: "bg-forest-ink",
    cardTextClass: "text-soft-ivory",
    tiltDeg: -8,
    archOffsetClass: "translate-y-4 sm:translate-y-5",
  },
  {
    id: "person-2",
    name: "Nadia Kusuma",
    initials: "NK",
    role: {
      id: "Product Designer · Kolaborator",
      en: "Product Designer · Collaborator",
    },
    quote: {
      id: "Detail interaksi dan kepekaannya terhadap tipografi membuat transisi dari desain ke kode terasa menyatu.",
      en: "His attention to motion details and typography makes every handoff from design to production feel effortless.",
    },
    cardBgClass: "bg-terracotta",
    cardTextClass: "text-soft-ivory",
    tiltDeg: -4,
    archOffsetClass: "translate-y-1 sm:translate-y-2",
  },
  {
    id: "person-3",
    name: "Bagas Santoso",
    initials: "BS",
    role: {
      id: "Systems Architect · Mentor",
      en: "Systems Architect · Mentor",
    },
    quote: {
      id: "Cepat menangkap akar masalah sistem terdistribusi dan konsisten menulis kode yang mudah dirawat tim.",
      en: "Quick to pinpoint root causes in distributed systems and consistent in writing maintainable production code.",
    },
    cardBgClass: "bg-ocean-slate",
    cardTextClass: "text-soft-ivory",
    tiltDeg: 0,
    archOffsetClass: "translate-y-0",
  },
  {
    id: "person-4",
    name: "Siti Rahmawati",
    initials: "SR",
    role: {
      id: "Product Manager · Klien",
      en: "Product Manager · Client",
    },
    quote: {
      id: "Pekerjaan selesai lebih cepat, terukur, dan komunikasinya selalu jelas dari tahap spesifikasi hingga rilis.",
      en: "Work ships reliably and calmly, with clear communication from early scoping through production launch.",
    },
    cardBgClass: "bg-moss-green",
    cardTextClass: "text-soft-ivory",
    tiltDeg: 4,
    archOffsetClass: "translate-y-1 sm:translate-y-2",
  },
  {
    id: "person-5",
    name: "Dimas Wijaya",
    initials: "DW",
    role: {
      id: "Frontend Engineer · Rekan",
      en: "Frontend Engineer · Peer",
    },
    quote: {
      id: "Standar aksesibilitas dan kerapian komponen yang ia bangun mempermudah seluruh tim bergerak lebih cepat.",
      en: "The accessibility standards and clean primitives he set up helped our entire frontend team ship faster.",
    },
    cardBgClass: "bg-antique-gold",
    cardTextClass: "text-deep-charcoal",
    tiltDeg: 8,
    archOffsetClass: "translate-y-4 sm:translate-y-5",
  },
]
