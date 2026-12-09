import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Newsletter } from "@/components/newsletter"

export const metadata: Metadata = {
  title: "Newsletter — The Beauty Originals",
  description:
    "Subscribe to The Beauty Originals weekly dispatch on the people, ideas, and businesses shaping the future of beauty.",
}

const dispatchHighlights = [
  {
    title: "The Sunday Briefing",
    description:
      "A high-signal digest synthesizing the week's major corporate transactions, regulatory developments, and market shifts.",
  },
  {
    title: "Formulation of the Week",
    description:
      "A clinical deconstruction of an exceptional active ingredient or cosmetic formulation, vetted by cosmetic chemists.",
  },
  {
    title: "The Founder Dialogue",
    description:
      "Candid excerpts and unvarnished perspectives from pioneering operators and independent laboratory formulators.",
  },
  {
    title: "Curated Reading & The Edit",
    description:
      "Hand-selected dispatches, clinical trial papers, and objects worth knowing about from our global editorial desk.",
  },
]

export default function NewsletterPage() {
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
                <span>Home / Newsletter</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                The Weekly Dispatch
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              The Beauty Originals Newsletter
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Curated Intelligence · Every Sunday Morning
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              Join founders, cosmetic chemists, venture investors, and industry pioneers reading our weekly dispatch on the people, ideas, and businesses shaping modern beauty.
            </p>
          </div>
        </section>

        {/* Dedicated Subscription Component */}
        <Newsletter />

        {/* What to Expect Section */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Inside Every Issue
              </span>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                What subscribers receive
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {dispatchHighlights.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 border border-border bg-card p-6"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-serif text-lg font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
