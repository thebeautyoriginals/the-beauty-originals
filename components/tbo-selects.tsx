import Link from "next/link"
import { tboSelects } from "@/lib/content"

export function TboSelects() {
  return (
    <section id="tbo-selects" className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="mb-10 max-w-xl">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            TBO Selects
          </span>
          <h2 className="mt-4 text-balance font-serif text-2xl font-medium leading-tight tracking-tight md:text-4xl">
            Curated beauty discoveries
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            The products, tools, and scents our editors are testing, debating,
            and returning to — vetted with the same rigor we bring to the page.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {tboSelects.map((item) => {
            const href = item.slug ? `/articles/${item.slug}` : "/sections/the-edit"
            return (
              <Link key={item.id} href={href} className="group flex flex-col">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <span className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {item.label}
                </span>
                <h3 className="mt-2 text-pretty font-serif text-lg font-medium leading-snug tracking-tight transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

