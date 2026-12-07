import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"
import { NewsSection } from "@/components/news-section"
import { LanguageProvider } from "@/contexts/language-context"
import { getNews } from "@/lib/news-server"
import type { NewsItem } from "@/lib/news"

// Las noticias se leen de Supabase; la página se regenera como mucho cada minuto
export const revalidate = 60

export const metadata: Metadata = {
  title: "Noticias",
  description: "Noticias de la Diócesis de Ciego de Ávila.",
}

export default async function NewsPage() {
  let news: NewsItem[] = []
  try {
    news = await getNews()
  } catch (error) {
    console.error("Error cargando noticias:", error)
  }

  return (
    <LanguageProvider>
      <Header />
      <main className="py-12 md:py-16">{news.length > 0 ? <NewsSection news={news} /> : <ComingSoon type="news" />}</main>
      <Footer />
    </LanguageProvider>
  )
}
