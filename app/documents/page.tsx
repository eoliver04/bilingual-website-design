import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DocumentsSection } from "@/components/documents-sections"
import { LanguageProvider } from "@/contexts/language-context"

export default function DocumentsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <DocumentsSection />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
