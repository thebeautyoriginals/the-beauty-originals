import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Terms of Service — The Beauty Originals",
  description: "Terms and conditions governing the use of The Beauty Originals digital publication.",
}

export default function TermsPage() {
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
                <span>Home / Terms of Service</span>
              </Link>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Legal & Governance
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
              Terms of Service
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
                  1. Agreement to Terms
                </h2>
                <p className="mt-3">
                  By accessing or using The Beauty Originals website and editorial publications, you agree to be bound by these Terms of Service.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-foreground">
                  2. Intellectual Property Rights
                </h2>
                <p className="mt-3">
                  All articles, original photography, graphics, and design assets published on The Beauty Originals are the property of The Beauty Originals or licensed to us. Unauthorized reproduction or syndication is prohibited.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-foreground">
                  3. Contact
                </h2>
                <p className="mt-3">
                  Questions regarding our terms should be directed to{" "}
                  <span className="font-mono text-foreground font-medium">
                    legal@thebeautyoriginals.com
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
