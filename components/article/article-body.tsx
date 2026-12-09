import type { Article, ContentBlock } from "@/lib/content"

export function ArticleBody({ article }: { article: Article }) {
  if (!article.content || article.content.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 text-center text-muted-foreground md:px-8">
        <p>This article has no content yet.</p>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-col space-y-6">
        {article.content.map((block, idx) => {
          switch (block.type) {
            case "paragraph": {
              const isFirst = idx === 0
              return (
                <p
                  key={idx}
                  className={`text-pretty font-sans text-base leading-[1.85] text-foreground/90 md:text-[1.125rem] ${
                    isFirst
                      ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-normal first-letter:leading-none first-letter:text-primary"
                      : ""
                  }`}
                >
                  {block.text}
                </p>
              )
            }

            case "heading": {
              if (block.level === 3) {
                return (
                  <h3
                    key={idx}
                    className="pt-6 font-serif text-xl font-medium tracking-tight text-foreground md:text-2xl"
                  >
                    {block.text}
                  </h3>
                )
              }
              return (
                <h2
                  key={idx}
                  className="mt-6 border-t border-border pt-10 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl"
                >
                  {block.text}
                </h2>
              )
            }

            case "pullquote": {
              return (
                <figure
                  key={idx}
                  className="my-10 border-y border-primary bg-background px-6 py-8 md:my-14 md:px-10"
                >
                  <blockquote className="font-serif text-xl font-normal italic leading-snug text-foreground md:text-2xl lg:text-[1.75rem]">
                    &ldquo;{block.quote}&rdquo;
                  </blockquote>
                  {block.attribution && (
                    <figcaption className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      — {block.attribution}
                    </figcaption>
                  )}
                </figure>
              )
            }

            case "image": {
              return (
                <figure
                  key={idx}
                  className="my-10 -mx-5 sm:-mx-8 md:-mx-12 lg:-mx-16"
                >
                  <div className="overflow-hidden bg-muted">
                    <img
                      src={block.src || "/placeholder.svg"}
                      alt={block.alt}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  {(block.caption || block.credit) && (
                    <div className="mt-3 flex flex-col justify-between gap-1 px-5 text-xs text-muted-foreground sm:flex-row sm:px-8 md:px-12 lg:px-16">
                      {block.caption && <span>{block.caption}</span>}
                      {block.credit && (
                        <span className="shrink-0 font-medium uppercase tracking-wider text-[11px]">
                          {block.credit}
                        </span>
                      )}
                    </div>
                  )}
                </figure>
              )
            }

            case "callout": {
              return (
                <aside
                  key={idx}
                  className="my-8 border-l-4 border-primary border-y border-r border-border bg-background p-6 md:p-8"
                >
                  {block.title && (
                    <h4 className="font-serif text-lg font-medium text-foreground">
                      {block.title}
                    </h4>
                  )}
                  <p className="mt-2 font-sans text-sm leading-relaxed text-foreground/85 md:text-base">
                    {block.text}
                  </p>
                </aside>
              )
            }

            default:
              return null
          }
        })}
      </div>

      {/* Author Bio Box */}
      <div className="mt-16 border-t border-border pt-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-lg font-semibold text-primary-foreground">
            {article.author.charAt(0)}
          </div>
          <div>
            <h4 className="font-serif text-base font-medium text-foreground">
              Written by {article.author}
            </h4>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
              {article.authorRole || "Editorial Contributor"} · {article.date}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Reporting on the crossroads of cosmetic science, luxury market strategy, and modern brand incubation for The Beauty Originals.
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
