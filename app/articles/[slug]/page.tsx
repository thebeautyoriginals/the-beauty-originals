import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { articles, getArticleBySlug, getRelatedArticles } from "@/lib/content"
import { ArticleTemplate } from "@/components/article-template"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    return {
      title: "Article Not Found — The Beauty Originals",
    }
  }

  return {
    title: `${article.title} — The Beauty Originals`,
    description: article.subtitle || article.excerpt,
    openGraph: {
      title: article.title,
      description: article.subtitle || article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [
        {
          url: article.image,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.subtitle || article.excerpt,
      images: [article.image],
    },
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getRelatedArticles(article.id)

  return (
    <ArticleTemplate
      article={article}
      relatedArticles={relatedArticles}
    />
  )
}
