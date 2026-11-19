import { createFileRoute } from "@tanstack/react-router"
import { Hero } from "@/features/home/components"
import { AboutSection } from "@/features/about/components"
import {
  Card,
  CardHeader,
  CardDescription,
  CardContent,
  SectionHeading,
  EditorialLabel,
  BodyCopy,
  OrnamentalDivider,
  Button,
} from "@/components/refined"
import { PageContainer } from "@/components/layout"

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

          <div className="space-y-24 pt-24">
            {/* Act II — Wisdom / Wayang */}
            <section id="wisdom" data-guide="act-2" className="scroll-mt-24">
              <PageContainer>
                <Card variant="glass" className="p-8 sm:p-12">
                  <div className="max-w-2xl space-y-4">
                    <EditorialLabel accent="antique-gold">
                      Act II — Interactive Wayang Theatre
                    </EditorialLabel>
                    <SectionHeading as="h2">Filosofi & Kebijaksanaan</SectionHeading>
                    <BodyCopy>
                      Harmoni antara kemajuan teknologi dan kebijaksanaan leluhur.
                      Segera hadir sebagai teater bayangan digital interaktif berbasis
                      Canvas dan WebGL.
                    </BodyCopy>
                  </div>
                </Card>
              </PageContainer>
            </section>

            {/* Act III — Projects Section */}
            <section id="projects" data-guide="act-3" className="scroll-mt-24">
              <PageContainer>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <EditorialLabel accent="moss-green">
                        Act III — Journey of Creation
                      </EditorialLabel>
                      <SectionHeading as="h2" className="mt-1">
                        Arsip Rekayasa & Karya
                      </SectionHeading>
                    </div>
                    <Button variant="terracotta" size="sm" asChild>
                      <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        Unduh CV (PDF)
                      </a>
                    </Button>
                  </div>
                  <OrnamentalDivider symbol="diamond" />
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <EditorialLabel accent="muted">
                          Fullstack · Production
                        </EditorialLabel>
                        <SectionHeading as="h3" className="mt-1 text-xl">
                          High-Throughput Distributed System
                        </SectionHeading>
                        <CardDescription>
                          Arsitektur microservices terdistribusi dengan
                          fault-tolerance tinggi.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <BodyCopy size="sm">
                          Dibangun dengan penekanan pada reliabilitas sistem,
                          efisiensi memori, dan zero-downtime deployment.
                        </BodyCopy>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <EditorialLabel accent="muted">
                          Frontend · Design System
                        </EditorialLabel>
                        <SectionHeading as="h3" className="mt-1 text-xl">
                          Nusantara Design Engine
                        </SectionHeading>
                        <CardDescription>
                          Eksplorasi visual identity Indonesia dipadukan Apple HIG
                          precision.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <BodyCopy size="sm">
                          Integrasi Tailwind v4, TanStack Start, WCAG AA
                          accessibility, dan motion-safe micro-interactions.
                        </BodyCopy>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </PageContainer>
            </section>

            {/* Epilogue / Contact */}
            <section id="contact" data-guide="epilogue" className="scroll-mt-24">
              <PageContainer>
                <Card className="mx-auto max-w-2xl space-y-4 p-8 text-center sm:p-12">
                  <EditorialLabel accent="terracotta">
                    Epilogue — Leave a Legacy
                  </EditorialLabel>
                  <SectionHeading as="h2">Mari Berkolaborasi</SectionHeading>
                  <BodyCopy>
                    Tertarik mendiskusikan peluang kepemimpinan teknik, rekayasa
                    produk, atau proyek bermakna?
                  </BodyCopy>
                  <div className="pt-2">
                    <Button variant="default" size="lg" asChild>
                      <a href="mailto:contact@ferdignatius.com">Kirim Pesan</a>
                    </Button>
                  </div>
                </Card>
              </PageContainer>
            </section>
          </div>
      </div>
      )
}
