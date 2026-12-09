import { SiteHeader } from "@/components/site-header"
import { CategoryHeader } from "@/components/category/category-header"
import { CategoryFeatured } from "@/components/category/category-featured"
import { CategoryGrid } from "@/components/category/category-grid"
import { Newsletter } from "@/components/newsletter"
import { SiteFooter } from "@/components/site-footer"
import type { Article, Section } from "@/lib/content"

interface CategoryTemplateProps {
  section: Section
  featuredArticle?: Article
  articles?: Article[]
}

export function CategoryTemplate({
  section,
  featuredArticle,
  articles = [],
}: CategoryTemplateProps) {
  const totalCount = (featuredArticle ? 1 : 0) + articles.length

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <CategoryHeader section={section} articleCount={totalCount} />
        {featuredArticle && <CategoryFeatured article={featuredArticle} />}
        <CategoryGrid section={section} articles={articles} />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}
