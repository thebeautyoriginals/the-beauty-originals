import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { sections } from "@/lib/content"

export const metadata: Metadata = {
  title: "About — The Beauty Originals",
  description:
    "A global digital media platform exploring the people, ideas, innovations, and businesses shaping the future of beauty.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        {/* Header Section */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 md:px-8 md:pt-10 md:pb-16">
            <div className="mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home / About</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                The Publication
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              About The Beauty Originals
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              The Future of Beauty
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              A global digital media platform exploring the people, ideas, innovations, and businesses shaping the future of beauty. Trends, founders, brands, technology, culture, and innovation.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="space-y-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Our Mission
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Serious, independent inquiry into the world of beauty
                </h2>
                <p className="mt-4 text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
                  The Beauty Originals was established to treat beauty not as disposable marketing or fleeting surface aesthetics, but as one of the world’s most dynamic cultural, scientific, and commercial ecosystems. We report at the intersection of biotechnology, founder autonomy, formulation chemistry, and societal rituals.
                </p>
              </div>

              <div className="border-t border-border pt-10">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  The Six Editorial Pillars
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  How we structure our journalism
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {sections.map((section) => (
                    <Link
                      key={section.id}
                      href={`/sections/${section.id}`}
                      className="group border border-border bg-card p-6 transition-colors hover:border-primary"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-medium text-foreground transition-colors group-hover:text-primary">
                          {section.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </div>
                      <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
                        {section.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {section.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-10">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Editorial Independence
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Transparency and rigor
                </h2>
                <p className="mt-4 text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
                  Our reporting is governed by strict editorial independence. We do not accept payment in exchange for positive product reviews, and all brand partnerships or commercial collaborations are clearly demarcated.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/editorial-team"
                    className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Meet the Editorial Team
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Contact the Newsroom
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
