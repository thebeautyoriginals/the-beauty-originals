import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Advertise & Partner — The Beauty Originals",
  description:
    "Partner with The Beauty Originals to reach innovators, founders, cosmetic chemists, and discerning beauty leaders.",
}

const partnershipTiers = [
  {
    title: "Editorial Co-Creation",
    description:
      "Deeply researched, beautifully designed longform storytelling produced by our creative studio, highlighting breakthrough technology and founder missions.",
    deliverables: "Digital Feature · Dedicated Photography · Multi-platform Syndication",
  },
  {
    title: "The Weekly Dispatch Sponsorship",
    description:
      "Direct integration into our high-engagement Sunday newsletter read by C-level executives, brand founders, investors, and formulation chemists.",
    deliverables: "Exclusive Header Placement · Curated Product Callout · Subscriber Reach",
  },
  {
    title: "TBO Selects Integration",
    description:
      "Editorially vetted placement within our dedicated curation showcase, highlighting high-performance products and innovative formulations.",
    deliverables: "Homepage Showcase · Archive Feature · Editorial Photography",
  },
  {
    title: "Bespoke Industry Salons",
    description:
      "Intimate roundtables and panel events bringing together founders, scientists, and investors for off-the-record dialogues on beauty’s next horizon.",
    deliverables: "Curated Guest List · Event Production · Video / Audio Capture",
  },
]

export default function AdvertisePage() {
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
                <span>Home / Advertise</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Partnerships & Media
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Partner with The Beauty Originals
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              High-Conviction Audience · Editorial Excellence
            </p>

            <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              Connect with an influential audience of brand founders, formulation chemists, retail executives, venture investors, and discerning consumers shaping the next chapter of beauty.
            </p>
          </div>
        </section>

        {/* Partnership Opportunities Section */}
        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-10 max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Opportunities
              </span>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                Collaborative formats
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                We craft bespoke commercial partnerships tailored to brands with genuine conviction, scientific integrity, and elevated design.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {partnershipTiers.map((tier) => (
                <div
                  key={tier.title}
                  className="flex flex-col justify-between border border-border bg-card p-8"
                >
                  <div>
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      {tier.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {tier.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      Includes:
                    </span>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {tier.deliverables}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Media Kit CTA */}
            <div className="mt-16 border-t border-border pt-12 text-center">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                Request our 2026 Media Kit
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                Receive demographic data, readership metrics, editorial calendar themes, and custom collaboration rate cards.
              </p>
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-primary px-6 py-3 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Contact Partnerships Team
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
