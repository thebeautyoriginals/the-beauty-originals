import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  getArticlesBySection,
  getFeaturedArticleForSection,
  getSectionById,
  sections,
} from "@/lib/content"
import { CategoryTemplate } from "@/components/category-template"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return sections.map((section) => ({
    slug: section.id,
  }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const section = getSectionById(slug)

  if (!section) {
    return {
      title: "Section Not Found — The Beauty Originals",
    }
  }

  return {
    title: `${section.title} — The Beauty Originals`,
    description:
      section.description ||
      `${section.title}: ${section.tagline}. Discover in-depth reporting and original beauty insights.`,
    openGraph: {
      title: `${section.title} — The Beauty Originals`,
      description: section.description || section.tagline,
      type: "website",
      images: [
        {
          url: section.image,
          alt: section.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${section.title} — The Beauty Originals`,
      description: section.description || section.tagline,
      images: [section.image],
    },
  }
}

export default async function SectionPage({ params }: PageProps) {
  const { slug } = await params
  const section = getSectionById(slug)

  if (!section) {
    notFound()
  }

  const featuredArticle = getFeaturedArticleForSection(section.id)
  const allSectionArticles = getArticlesBySection(section.id)

  // Filter out featured article from latest stories grid if present
  const latestArticles = featuredArticle
    ? allSectionArticles.filter(
        (a) => a.id !== featuredArticle.id && a.slug !== featuredArticle.slug
      )
    : allSectionArticles

  return (
    <CategoryTemplate
      section={section}
      featuredArticle={featuredArticle}
      articles={latestArticles}
    />
  )
}
