import { createFileRoute } from "@tanstack/react-router"
import { ContactSection, Hero } from "@/features/home/components"
import { AboutSection } from "@/features/about/components"
import { ProjectsSection } from "@/features/works/components"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return (
    <div className="pb-24">
      {/* Act I — Living Landscape Hero */}
      <Hero />

      {/* About Section — Editorial Collage */}
      <div data-guide="about">
        <AboutSection />
      </div>

      <div className="space-y-20 pt-16 sm:space-y-24 sm:pt-24">
        {/* Selected Works (Top 3 Featured + See More -> /projects) */}
        <ProjectsSection />

        {/* Epilogue / Contact */}
        <ContactSection />
      </div>
    </div>
  )
}
