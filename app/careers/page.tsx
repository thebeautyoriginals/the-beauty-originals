import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Careers — The Beauty Originals",
  description:
    "Join the team at The Beauty Originals shaping the global conversation on modern beauty.",
}

const openPositions = [
  {
    title: "Senior Market Reporter",
    department: "Editorial",
    location: "London / New York / Remote",
    type: "Full-Time",
    description:
      "Leading our business coverage of luxury mergers, founder financing, biotechnology licensing, and venture rounds across global cosmetic capitals.",
  },
  {
    title: "Formulation Science Correspondent",
    department: "Editorial / Science",
    location: "Munich / Paris / Remote",
    type: "Contributing / Part-Time",
    description:
      "Authoring deep clinical deconstructions, analyzing patent databases, and interviewing cosmetic chemists for our Behind Beauty vertical.",
  },
  {
    title: "Editorial Art Director",
    department: "Creative Studio",
    location: "Paris / Remote",
    type: "Full-Time",
    description:
      "Directing visual identity, bespoke feature photography, typography standards, and digital art assets across web and print publications.",
  },
]

export default function CareersPage() {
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
                <span>Home / Careers</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Opportunities
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Work With Us
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Building the Modern Authority on Beauty
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              We are assembling a team of journalists, researchers, designers, and operators dedicated to serious, nuanced, and visually stunning coverage of the beauty ecosystem.
            </p>
          </div>
        </section>

        {/* Open Roles Section */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Open Positions
              </span>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                Current openings
              </h2>
            </div>

            <div className="space-y-6">
              {openPositions.map((pos) => (
                <div
                  key={pos.title}
                  className="flex flex-col justify-between border border-border bg-card p-6 md:flex-row md:items-center md:gap-8"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-primary">
                      <span>{pos.department}</span>
                      <span aria-hidden>·</span>
                      <span className="text-muted-foreground">{pos.location}</span>
                      <span aria-hidden>·</span>
                      <span className="text-muted-foreground">{pos.type}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-medium text-foreground">
                      {pos.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pos.description}
                    </p>
                  </div>
                  <div className="mt-6 md:mt-0 md:shrink-0">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      Apply for role
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Speculative Applications */}
            <div className="mt-16 border-t border-border pt-12 text-center">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                Speculative Applications
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
                Don’t see your exact role? We are always interested in meeting exceptional writers, researchers, photo editors, and translators.
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                Send your CV and a brief note to{" "}
                <span className="font-mono text-foreground font-medium">
                  careers@thebeautyoriginals.com
                </span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
