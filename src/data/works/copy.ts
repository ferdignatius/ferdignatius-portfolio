import type {
  CaseFlowLaneMeta,
  LocalizedText,
  ProjectFilterCategory,
} from "../shared/types"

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
  label: LocalizedText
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
