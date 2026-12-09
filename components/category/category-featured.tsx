import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Article } from "@/lib/content"

export function CategoryFeatured({ article }: { article: Article }) {
  const articleUrl = `/articles/${article.slug || article.id}`

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Featured Story
                </span>
                <span className="h-px w-12 bg-border" />
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {article.date}
                </span>
              </div>

              <Link href={articleUrl} className="group block">
                <h2 className="text-balance font-serif text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl text-foreground transition-colors group-hover:text-primary">
                  {article.title}
                </h2>
              </Link>

              <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {article.subtitle || article.excerpt}
              </p>
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="text-foreground font-medium">By {article.author}</span>
                {article.authorRole && (
                  <>
                    <span aria-hidden>·</span>
                    <span className="hidden sm:inline">{article.authorRole}</span>
                  </>
                )}
                <span aria-hidden>·</span>
                <span>{article.readTime}</span>
              </div>

              <Link
                href={articleUrl}
                className="group mt-6 inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs font-medium uppercase tracking-widest text-foreground transition-all hover:border-primary hover:text-primary"
              >
                Read the story
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          {/* Media Image */}
          <div className="lg:col-span-6">
            <Link href={articleUrl} className="group block overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-muted md:aspect-[16/11]">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              {article.heroCaption && (
                <p className="mt-2 text-xs italic text-muted-foreground">
                  {article.heroCaption}
                </p>
              )}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
