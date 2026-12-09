"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Article, Section } from "@/lib/content"

interface CategoryGridProps {
  section: Section
  articles: Article[]
  initialLimit?: number
}

export function CategoryGrid({
  section,
  articles,
  initialLimit = 24,
}: CategoryGridProps) {
  const [visibleCount, setVisibleCount] = useState(initialLimit)

  if (!articles || articles.length === 0) {
    return (
      <section className="border-b border-border bg-background py-16 text-center text-muted-foreground">
        <p className="font-serif text-lg">No additional stories found in this section.</p>
      </section>
    )
  }

  const displayedArticles = articles.slice(0, visibleCount)
  const hasMore = visibleCount < articles.length

  return (
    <section className="border-b border-border bg-background py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Header */}
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              The Archive
            </span>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              Latest in {section.title}
            </h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground sm:block">
            {articles.length} {articles.length === 1 ? "Article" : "Articles"}
          </span>
        </div>

        {/* Editorial Articles Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {displayedArticles.map((item) => {
            const articleUrl = `/articles/${item.slug || item.id}`

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Image Frame */}
                  <Link
                    href={articleUrl}
                    className="block aspect-[16/10] overflow-hidden bg-muted"
                  >
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>

                  {/* Category Pill */}
                  <div className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
                    <span>{item.category}</span>
                  </div>

                  {/* Headline */}
                  <Link href={articleUrl} className="mt-2 block">
                    <h3 className="font-serif text-xl font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary md:text-2xl">
                      {item.title}
                    </h3>
                  </Link>

                  {/* Excerpt */}
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {item.subtitle || item.excerpt}
                  </p>
                </div>

                {/* Meta Byline */}
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <span className="text-foreground font-medium">{item.author}</span>
                    <span aria-hidden>·</span>
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{item.readTime}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Scalable Load More Pagination for Large Archives */}
        {hasMore && (
          <div className="mt-14 flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="border border-foreground bg-background px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              Load More Stories
            </button>
            <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              Showing {displayedArticles.length} of {articles.length} stories
            </span>
          </div>
        )}
      </div>
    </section>
  )
}

