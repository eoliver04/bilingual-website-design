import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"
import { LanguageProvider } from "@/contexts/language-context"

export default function EventsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        <ComingSoon type="events" />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
