import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { EventsSection } from "@/components/events-section"
import { LanguageProvider } from "@/contexts/language-context"

export default function EventsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <EventsSection />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
