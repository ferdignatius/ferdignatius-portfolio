import { createFileRoute } from "@tanstack/react-router"
import { ContactSection, Hero } from "@/features/home/components"
import { AboutSection } from "@/features/about/components"
import { ProjectsSection } from "@/features/works/components"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return (
    <div data-home-snap="true">
      {/* Act I — Living Landscape Hero (min-h-[100dvh]) */}
      <Hero />

      {/* About Section — Centered 100dvh Focus Stage */}
      <div data-guide="about">
        <AboutSection />
      </div>

      {/* Selected Works — Centered 100dvh Focus Stage */}
      <ProjectsSection />

      {/* Epilogue / Contact — Centered 100dvh Focus Stage */}
      <ContactSection />
    </div>
  )
}
