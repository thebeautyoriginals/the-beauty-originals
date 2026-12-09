import { SiteHeader } from "@/components/site-header"
import { ArticleHero } from "@/components/article/article-hero"
import { ArticleBody } from "@/components/article/article-body"
import { RelatedStories } from "@/components/article/related-stories"
import { Newsletter } from "@/components/newsletter"
import { SiteFooter } from "@/components/site-footer"
import type { Article } from "@/lib/content"

interface ArticleTemplateProps {
  article: Article
  relatedArticles?: Article[]
}

export function ArticleTemplate({
  article,
  relatedArticles = [],
}: ArticleTemplateProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <ArticleHero article={article} />
        <ArticleBody article={article} />
        {relatedArticles.length > 0 && (
          <RelatedStories articles={relatedArticles} />
        )}
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}
