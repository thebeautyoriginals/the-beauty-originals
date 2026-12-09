"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Check, Copy, Share2 } from "lucide-react"
import type { Article } from "@/lib/content"

export function ArticleHero({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section className="border-b border-border bg-background">
      {/* Top Breadcrumb / Back Link */}
      <div className="mx-auto max-w-5xl px-5 pt-8 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Main Article Header Information */}
      <div className="mx-auto max-w-5xl px-5 pt-6 pb-10 md:px-8 md:pt-10 md:pb-12">
        {/* Category & Meta Banner */}
        <div className="mb-6 flex items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            {article.category}
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {article.date}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-balance font-serif text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-foreground">
          {article.title}
        </h1>

        {/* Subtitle / Deck */}
        {article.subtitle && (
          <p className="mt-6 text-pretty font-sans text-lg leading-relaxed text-muted-foreground md:text-xl lg:text-2xl">
            {article.subtitle}
          </p>
        )}

        {/* Author Byline & Social Actions */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-serif text-base font-semibold text-primary-foreground">
              {article.author.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">
                By {article.author}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                {article.authorRole && <span>{article.authorRole}</span>}
                {article.authorRole && <span aria-hidden>·</span>}
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span className="text-primary">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Image Container */}
      <div className="mx-auto max-w-6xl px-5 pb-12 md:px-8 md:pb-16">
        <div className="overflow-hidden bg-muted">
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
          />
        </div>
        {(article.heroCaption || article.heroCredit) && (
          <div className="mt-3 flex flex-col justify-between gap-1 text-xs text-muted-foreground sm:flex-row">
            {article.heroCaption && (
              <span className="italic">{article.heroCaption}</span>
            )}
            {article.heroCredit && (
              <span className="uppercase tracking-wider font-medium text-[11px]">
                {article.heroCredit}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
