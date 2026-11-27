import { createFileRoute } from "@tanstack/react-router"
import { PaperGrainOverlay } from "@/components/refined"
import { ContactSection, Hero } from "@/features/home/components"
import { AboutSection } from "@/features/about/components"
import { ProjectsSection } from "@/features/works/components"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return (
    <div data-home-snap="true">
      {/* Act I — Living Landscape Hero (min-h-[100dvh]) */}
      <Hero />

      {/* Post-Hero Nusantara Sections layered with subtle archival paper grain */}
      <div className="relative">
        <PaperGrainOverlay />

        {/* About Section — Centered 100dvh Focus Stage */}
        <div data-guide="about" className="relative z-10">
          <AboutSection />
        </div>

        {/* Selected Works — Centered 100dvh Elevated Ivory Stage */}
        <div className="relative z-10">
          <ProjectsSection />
        </div>

        {/* Epilogue / Contact — Centered 100dvh Focus Stage */}
        <div className="relative z-10">
          <ContactSection />
        </div>
      </div>
    </div>
  )
}
