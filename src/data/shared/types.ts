export type LocaleCode = "id" | "en"
export type ProjectLocale = LocaleCode

export interface LocalizedText {
  id: string
  en: string
}

// ============================================================================
// About, Achievements & Timeline Types
// ============================================================================

export type TimelineCategory = "career" | "education"
export type TimelineFilterCategory = "all" | TimelineCategory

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

// ============================================================================
// Works, Projects & Case Flow Types
// ============================================================================

export type ProjectCategory = "systems" | "frontend" | "platform"
export type ProjectFilterCategory = "all" | ProjectCategory
export type CaseFlowLaneStep = "problem" | "solution" | "result"

export type CaseFlowIconKey =
  | "activity"
  | "alert"
  | "boxes"
  | "check"
  | "clock"
  | "cpu"
  | "database"
  | "eye"
  | "git-branch"
  | "keyboard"
  | "layers"
  | "lock"
  | "message"
  | "radio"
  | "refresh"
  | "rocket"
  | "shield"
  | "sparkles"
  | "zap"

export interface CaseFlowLaneMeta {
  step: CaseFlowLaneStep
  stepNumber: string
  label: LocalizedText
  stepLabel: LocalizedText
}

export interface CaseFlowAction {
  id: string
  icon: CaseFlowIconKey
  title: LocalizedText
  metric: LocalizedText
  details: LocalizedText
  points: {
    id: string[]
    en: string[]
  }
  edgeToNextLabel?: LocalizedText
}

export interface ProjectCaseFlow {
  problem: CaseFlowAction[]
  solution: CaseFlowAction[]
  result: CaseFlowAction[]
  feedbackEdgeLabel?: LocalizedText
}

export interface ProjectItem {
  id: string
  featured: boolean
  year: string
  category: ProjectCategory
  categoryLabel: LocalizedText
  title: string
  subtitle: LocalizedText
  description: LocalizedText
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
