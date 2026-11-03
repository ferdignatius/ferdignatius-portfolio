import { PageContainer } from "@/components/layout/page-container"
import { OrnamentalDivider } from "@/components/refined/ornamental-divider"
import { EditorialLabel } from "@/components/refined/typography"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="w-full border-t border-border/40 py-12 text-sm text-muted-foreground transition-colors duration-200">
      <PageContainer>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-display text-lg text-foreground font-medium">
              The Living Archipelago
            </span>
            <p className="font-sans text-xs">
              Rooted in Wisdom, Shaped by Creation.
            </p>
          </div>

          <EditorialLabel accent="antique-gold">
            Indonesian in Identity · Apple-grade in Execution
          </EditorialLabel>

          <div className="text-center md:text-right font-sans text-xs">
            <p>© {currentYear} Ferdinand Ignatius. All rights reserved.</p>
          </div>
        </div>

        <OrnamentalDivider symbol="diamond" className="py-4" />
      </PageContainer>
    </footer>
  )
}

