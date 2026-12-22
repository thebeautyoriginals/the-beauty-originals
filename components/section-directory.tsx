import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { sections } from "@/lib/content"

export function SectionDirectory() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight md:text-3xl">
            Explore The Beauty Originals
          </h2>
          <span className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">
            Six ways in
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link key={s.id} href={`/sections/${s.id}`} className="group flex flex-col">
              <div className="aspect-[5/4] overflow-hidden bg-muted">
                <img
                  src={s.image || "/placeholder.svg"}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {s.tagline}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
