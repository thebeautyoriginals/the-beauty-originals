import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { leadStory } from "@/lib/content"

export function Hero() {
  const articleUrl = `/articles/${leadStory.slug}`

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">
        <div className="mb-8 flex items-center gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            {leadStory.category}
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {leadStory.date}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Link href={articleUrl} className="group block">
                <h1 className="text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-foreground transition-colors group-hover:text-primary md:text-5xl lg:text-6xl">
                  {leadStory.title}
                </h1>
              </Link>
              <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {leadStory.excerpt}
              </p>
            </div>
            <div className="mt-8">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="text-foreground">By {leadStory.author}</span>
                <span aria-hidden>·</span>
                <span>{leadStory.readTime}</span>
              </div>
              <Link
                href={articleUrl}
                className="group mt-6 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium uppercase tracking-widest text-foreground transition-all hover:border-primary hover:text-primary"
              >
                Read the story
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Link href={articleUrl} className="group block overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-muted md:aspect-[16/10]">
                <img
                  src={leadStory.image || "/placeholder.svg"}
                  alt={leadStory.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
