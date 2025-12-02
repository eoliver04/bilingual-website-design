import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { NewsSection } from "@/components/news-section"
import { EventsSection } from "@/components/events-section"
import { ParishesSection } from "@/components/parishes-section"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <NewsSection />
        <EventsSection />
        <ParishesSection />
      </main>
      <Footer />
    </>
  )
}
