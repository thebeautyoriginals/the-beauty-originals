import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Editorial Team — The Beauty Originals",
  description:
    "Meet the journalists, formulation chemists, and cultural critics directing coverage at The Beauty Originals.",
}

const teamMembers = [
  {
    name: "Nadia Okafor",
    role: "Senior Beauty & Business Editor",
    vertical: "The Originals · Behind Beauty",
    bio: "Covering cosmetics conglomerate M&A, private equity restructuring, and venture capital flows across European and North American beauty markets.",
  },
  {
    name: "Elena Rostova",
    role: "Features Editor",
    vertical: "The Originals · Brand Stories",
    bio: "Longform profiles of pioneering founders, independent formulation chemists, and heritage fragrance houses.",
  },
  {
    name: "Clara Vance",
    role: "Contributing Editor, Strategy & Markets",
    vertical: "Brand Stories · Industry Trends",
    bio: "Former luxury market strategist analyzing supply chain dynamics, packaging innovation, and emerging D2C brand mechanics.",
  },
  {
    name: "Dr. Simone Richter",
    role: "Contributing Science Editor",
    vertical: "Behind Beauty · Formulation Science",
    bio: "Doctor of Cosmetic Chemistry specializing in transdermal carrier systems, bioactive peptides, and skin barrier biology.",
  },
  {
    name: "Aris Thorne",
    role: "Olfactory Arts & Culture Writer",
    vertical: "Beauty Culture · The Edit",
    bio: "Investigating artisanal extraction methodologies in Grasse and contemporary conceptual perfumery movements.",
  },
  {
    name: "Maeve Lin",
    role: "Rituals & Wellness Contributor",
    vertical: "The Original Routine · Beauty Culture",
    bio: "Reporting on regional wellness traditions, dermatological minimalism, and morning-to-night routines of industry leaders.",
  },
]

export default function EditorialTeamPage() {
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
                <span>Home / Editorial Team</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Masthead & Contributors
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Our Editorial Team
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Critical Journalism · Formulation Science · Aesthetic Inquiry
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              The journalists, chemists, and critics guiding coverage across our six editorial verticals. Every story is developed with investigative rigor and technical clarity.
            </p>
          </div>
        </section>

        {/* Masthead Grid */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="flex flex-col justify-between border border-border bg-card p-6"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-serif text-lg font-semibold text-primary-foreground">
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary">
                      {member.role}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                      {member.vertical}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pitch / Submissions Link */}
            <div className="mt-16 border-t border-border pt-10 text-center">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                Interested in writing for The Beauty Originals?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
                We welcome pitches from journalists, cosmetic formulators, dermatologists, and industry researchers worldwide.
              </p>
              <div className="mt-6">
                <Link
                  href="/contribute"
                  className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  View Pitch Guidelines
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
