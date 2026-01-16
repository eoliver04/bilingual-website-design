import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"
import { LanguageProvider } from "@/contexts/language-context"
// import { EventsSection } from "@/components/events-section" // 👈 Descomentar cuando esté listo

export default function EventsPage() {
  return (
    <LanguageProvider>
      <Header />
      <main className="py-12">
        {/* Mientras tanto mostramos Coming Soon */}
        <ComingSoon type="events" />
        
        {/* 👇 Cuando esté listo, comenta el <ComingSoon /> de arriba y descomenta esto: */}
        {/* <EventsSection /> */}
      </main>
      <Footer />
    </LanguageProvider>
  )
}

// 📝 NOTAS PARA EL FUTURO:
// 1. Crea el componente EventsSection en components/events-section.tsx
// 2. Define la estructura de eventos (fecha, título, descripción, ubicación, etc.)
// 3. Conecta con Supabase o define eventos estáticos
// 4. Descomenta la importación y el componente de arriba
