import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Article } from "@/lib/content"

export function RelatedStories({ articles }: { articles: Article[] }) {
  if (!articles || articles.length === 0) return null

  return (
    <section className="border-t border-border bg-background py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              Further Reading
            </span>
            <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              Related Stories
            </h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground sm:block">
            Curated from the archive
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((item) => (
            <Link
              key={item.id}
              href={`/articles/${item.slug || item.id}`}
              className="group flex flex-col justify-between bg-background p-5 transition-shadow hover:shadow-sm"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
                  <span>{item.category}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {item.subtitle || item.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span>By {item.author}</span>
                <div className="flex items-center gap-1">
                  <span>{item.readTime}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
