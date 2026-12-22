import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Contribute — The Beauty Originals",
  description:
    "Editorial pitch guidelines and submission criteria for writers, cosmetic chemists, and industry researchers.",
}

export default function ContributePage() {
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
                <span>Home / Contribute</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Pitches & Submissions
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Write for The Beauty Originals
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Original Perspectives · Rigorous Reporting
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              We commission investigative reporting, technical formulation breakdowns, founder dialogues, and cultural criticism. Here is what our editors look for when reviewing pitches.
            </p>
          </div>
        </section>

        {/* Guidelines Section */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="space-y-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  What We Commission
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Stories with conviction and specialized insight
                </h2>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  <li className="border-l-2 border-primary pl-4">
                    <strong className="text-foreground">In-Depth Profiles:</strong> Uncompromising portraits of visionary founders, chemists, and operators redefining supply chains, packaging, or brand philosophy.
                  </li>
                  <li className="border-l-2 border-primary pl-4">
                    <strong className="text-foreground">Formulation & Science Breakdowns:</strong> Deconstructions of active ingredients, clinical trial methodologies, biotechnology, and cellular mechanics written with scientific literacy.
                  </li>
                  <li className="border-l-2 border-primary pl-4">
                    <strong className="text-foreground">Market Investigations:</strong> Analyses of private equity maneuvers, indie brand valuations, regulatory shifts, and global retail dynamics.
                  </li>
                  <li className="border-l-2 border-primary pl-4">
                    <strong className="text-foreground">Cultural Essays:</strong> Critical examinations of shifting aesthetic ideals, generational skincare rituals, and the sociology of beauty.
                  </li>
                </ul>
              </div>

              <div className="border-t border-border pt-10">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  How to Pitch
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Submission format
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Keep your pitch focused and concise (300 to 500 words). Include:
                </p>
                <div className="mt-6 space-y-3 rounded-sm border border-border bg-card p-6 text-sm text-foreground">
                  <p>1. Working Headline and Subtitle (Deck)</p>
                  <p>2. The Core Premise: What is the revelation or central thesis?</p>
                  <p>3. Sources & Access: Whom will you interview or what proprietary research will you draw upon?</p>
                  <p>4. Target Vertical: Specify which section (The Originals, Behind Beauty, Brand Stories, etc.) your story belongs to.</p>
                  <p>5. Bio & Clips: Links to 2–3 previously published articles demonstrating your reporting caliber.</p>
                </div>
              </div>

              <div className="border-t border-border pt-10">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Editorial Contact
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  Submit your proposal
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Send your pitches to{" "}
                  <span className="font-mono text-foreground font-medium">
                    editorial@thebeautyoriginals.com
                  </span>{" "}
                  with the subject line: <code className="border border-border bg-background px-2 py-0.5 text-xs text-foreground">Pitch: [Story Title]</code>. Our editors review submissions weekly.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Go to Contact Form
                    <ArrowUpRight className="h-4 w-4" />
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
