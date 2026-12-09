import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Privacy Policy — The Beauty Originals",
  description: "Privacy policy and data protection practices at The Beauty Originals.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 md:px-8 md:pt-10 md:pb-16">
            <div className="mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home / Privacy Policy</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Legal & Governance
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Privacy Policy
            </h1>

            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Last Updated: August 2026
            </p>
          </div>
        </section>

        <section className="border-b border-border bg-background py-14 md:py-20">
          <div className="mx-auto max-w-3xl px-5 md:px-8">
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground md:text-base">
              <div>
                <h2 className="font-serif text-xl font-medium text-foreground">
                  1. Information We Collect
                </h2>
                <p className="mt-3">
                  The Beauty Originals collects information you provide directly to us when subscribing to our newsletter, contacting our editorial team, or interacting with our digital features.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-foreground">
                  2. Use of Information
                </h2>
                <p className="mt-3">
                  We use the information we collect to deliver weekly editorial dispatches, administer subscriber preferences, respond to inquiries, and improve our reader experience. We do not sell your personal data.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-foreground">
                  3. Contact
                </h2>
                <p className="mt-3">
                  For privacy-related inquiries, please email{" "}
                  <span className="font-mono text-foreground font-medium">
                    privacy@thebeautyoriginals.com
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
