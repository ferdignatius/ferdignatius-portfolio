import { PageContainer } from "@/components/layout/page-container"
import { OrnamentalDivider } from "@/components/refined/ornamental-divider"
import { EditorialLabel } from "@/components/refined/typography"
import { FooterOcean } from "./footer-ocean"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="footer"
      className="relative w-full snap-end text-sm text-soft-ivory/80 transition-colors duration-200"
    >
      {/* 4K-crisp Nusantara Ocean Motion Graphic Horizon */}
      <FooterOcean />

      {/* Deep Ocean Floor Body */}
      <div className="bg-[#1F342E] pt-8 pb-12 dark:bg-[#14201C]">
        <PageContainer>
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex flex-col items-center gap-1 md:items-start">
              <span className="font-display text-lg font-medium text-soft-ivory">
                The Living Archipelago
              </span>
              <p className="font-sans text-xs text-soft-ivory/75">
                Rooted in Wisdom, Shaped by Creation.
              </p>
            </div>

            <EditorialLabel accent="antique-gold">
              Indonesian in Identity · Apple-grade in Execution
            </EditorialLabel>

            <div className="text-center font-sans text-xs text-soft-ivory/75 md:text-right">
              <p>© {currentYear} Ferdinand Ignatius. All rights reserved.</p>
            </div>
          </div>

          <OrnamentalDivider
            symbol="diamond"
            className="py-4 text-antique-gold/60"
          />
        </PageContainer>
      </div>
    </footer>
  )
}
