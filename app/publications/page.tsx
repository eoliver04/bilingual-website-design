import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PublicationsSection } from "@/components/publications-section"
import { LanguageProvider } from "@/contexts/language-context"

export default function PublicationsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <PublicationsSection />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
