import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsSection } from "@/components/news-section"
import { LanguageProvider } from "@/contexts/language-context"

export default function NewsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <NewsSection />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
