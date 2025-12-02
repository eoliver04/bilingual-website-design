import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ParishesSection } from "@/components/parishes-section"
import { LanguageProvider } from "@/contexts/language-context"

export default function ParishesPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <ParishesSection />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
