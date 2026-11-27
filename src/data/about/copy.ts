import type { LocalizedText, TimelineFilterCategory } from "../shared/types"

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
