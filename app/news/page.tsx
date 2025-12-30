import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"
import { LanguageProvider } from "@/contexts/language-context"

export default function NewsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <ComingSoon type="news" />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
