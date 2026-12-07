import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsArticle } from "@/components/news-article"
import { LanguageProvider } from "@/contexts/language-context"
import { getNewsItem } from "@/lib/news-server"

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = await getNewsItem(slug).catch(() => null)
  if (!item) return { title: "Noticias" }

  // Título, resumen y portada: es lo que se ve al compartir el enlace
  return {
    title: item.es.title,
    description: item.es.excerpt,
    openGraph: {
      type: "article",
      title: item.es.title,
      description: item.es.excerpt,
      publishedTime: item.publishedAt,
      images: item.images[0] ? [{ url: item.images[0] }] : undefined,
    },
  }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const item = await getNewsItem(slug)
  if (!item) notFound()

  return (
    <LanguageProvider>
      <Header />
      <main>
        <NewsArticle item={item} />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
