import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Section } from "@/lib/content"

interface CategoryHeaderProps {
  section: Section
  articleCount?: number
}

export function CategoryHeader({ section, articleCount }: CategoryHeaderProps) {
  return (
    <section className="border-b border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 md:px-8 md:pt-10 md:pb-16">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home / Sections / {section.title}</span>
          </Link>
        </div>

        {/* Section Pill & Count */}
        <div className="mb-6 flex items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#800020]">
            Editorial Pillar
          </span>
          <span className="h-px flex-1 bg-border" />
          {articleCount !== undefined && articleCount > 0 && (
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {articleCount} {articleCount === 1 ? "Story" : "Stories"}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl text-foreground">
          {section.title}
        </h1>

        {/* Tagline / Subtitle */}
        {section.tagline && (
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#800020]">
            {section.tagline}
          </p>
        )}

        {/* Editorial Description */}
        {section.description && (
          <p className="mt-5 max-w-2xl text-pretty font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            {section.description}
          </p>
        )}
      </div>
    </section>
  )
}
