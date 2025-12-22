"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Documentos de Vida Cristiana
const vidaCristianaItems = [
  {
    es: {
      title: "Catecismo de la Iglesia Católica",
      excerpt: "Compendio completo de la doctrina católica y enseñanzas fundamentales.",
    },
    en: {
      title: "Catechism of the Catholic Church",
      excerpt: "Complete compendium of Catholic doctrine and fundamental teachings.",
    },
    date: "2024",
  },
  {
    es: {
      title: "Carta Pastoral del Obispo",
      excerpt: "Orientaciones pastorales para el año litúrgico 2024-2025.",
    },
    en: {
      title: "Bishop's Pastoral Letter",
      excerpt: "Pastoral guidelines for the liturgical year 2024-2025.",
    },
    date: "2024",
  },
  {
    es: {
      title: "Guía de Oración Diaria",
      excerpt: "Recursos para fortalecer la vida espiritual y la oración cotidiana.",
    },
    en: {
      title: "Daily Prayer Guide",
      excerpt: "Resources to strengthen spiritual life and daily prayer.",
    },
    date: "2024",
  },
]

// Programa de Radio
const programaRadioItems = [
  {
    es: {
      title: "Programa Radial Semanal",
      excerpt: "Reflexiones espirituales y noticias de la comunidad diocesana.",
    },
    en: {
      title: "Weekly Radio Program",
      excerpt: "Spiritual reflections and news from the diocesan community.",
    },
    date: "Todos los domingos / Every Sunday",
  },
  {
    es: {
      title: "Entrevistas con Sacerdotes",
      excerpt: "Conversaciones sobre temas de fe y vida cristiana.",
    },
    en: {
      title: "Interviews with Priests",
      excerpt: "Conversations about faith and Christian life topics.",
    },
    date: "Mensuales / Monthly",
  },
  {
    es: {
      title: "Archivo de Programas",
      excerpt: "Accede a programas anteriores y contenido especial.",
    },
    en: {
      title: "Program Archive",
      excerpt: "Access previous programs and special content.",
    },
    date: "2024",
  },
]

// Revista Imago
const revistaImagoItems = [
  {
    es: {
      title: "Revista Imago - Edición Diciembre 2024",
      excerpt: "Artículos sobre Adviento, Navidad y testimonios de fe.",
    },
    en: {
      title: "Imago Magazine - December 2024 Edition",
      excerpt: "Articles about Advent, Christmas and testimonies of faith.",
    },
    date: "Diciembre / December 2024",
  },
  {
    es: {
      title: "Revista Imago - Edición Noviembre 2024",
      excerpt: "Reflexiones sobre los santos y la comunión de los fieles.",
    },
    en: {
      title: "Imago Magazine - November 2024 Edition",
      excerpt: "Reflections on the saints and the communion of the faithful.",
    },
    date: "Noviembre / November 2024",
  },
  {
    es: {
      title: "Revista Imago - Edición Octubre 2024",
      excerpt: "Especial sobre el mes misionero y evangelización.",
    },
    en: {
      title: "Imago Magazine - October 2024 Edition",
      excerpt: "Special about missionary month and evangelization.",
    },
    date: "Octubre / October 2024",
  },
]

export function DocumentsSection() {
  const { language } = useLanguage()
  const t = translations[language]
  const [activeTab, setActiveTab] = useState("vida-cristiana")

  const renderDocumentCards = (items: typeof vidaCristianaItems) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div key={index} className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
            
            <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
              <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
              
              <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
                }}
              />

              <div className="relative z-10">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center backdrop-blur-sm">
                  <div className="w-16 h-16 rounded-full backdrop-blur-xl bg-background/30 flex items-center justify-center border border-white/30 shadow-lg">
                    <span className="text-2xl font-bold text-primary">{index + 1}</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground/80 mb-2 tracking-wide">{item.date}</p>
                  <h3 className="text-xl font-semibold text-foreground mb-3 tracking-tight">{item[language].title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{item[language].excerpt}</p>
                  <div className="group/btn relative overflow-hidden rounded-2xl p-[1px] transition-all duration-300 hover:scale-[1.02]">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/30" />
                    <button className="relative w-full rounded-[15px] backdrop-blur-2xl bg-white/30 px-4 py-3 font-medium transition-all duration-300 hover:bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
                      <div className="absolute inset-0 rounded-[15px] bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                      <div className="absolute inset-0 rounded-[15px] opacity-[0.02] mix-blend-overlay pointer-events-none"
                        style={{
                          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
                        }}
                      />
                      <span className="relative z-10 text-foreground font-semibold">
                        {language === 'es' ? 'Ver Documento' : 'View Document'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-br from-primary/25 to-transparent rounded-full blur-[90px] animate-float" />
        <div className="absolute bottom-[10%] left-[15%] w-[500px] h-[500px] bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s', animationDuration: '9s' }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">{t.documents.title}</h2>
          <p className="text-lg text-muted-foreground/90">
            {language === 'es' 
              ? 'Recursos espirituales y contenido diocesano' 
              : 'Spiritual resources and diocesan content'}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-3 mb-8 bg-background/50 backdrop-blur-xl p-1 rounded-2xl border border-white/40">
            <TabsTrigger value="vida-cristiana" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              {t.documents.vida_cristiana}
            </TabsTrigger>
            <TabsTrigger value="programa-radio" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              {t.documents.programa_radio}
            </TabsTrigger>
            <TabsTrigger value="revista-imago" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              {t.documents.revista_imago}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="vida-cristiana" className="mt-6">
            {renderDocumentCards(vidaCristianaItems)}
          </TabsContent>

          <TabsContent value="programa-radio" className="mt-6">
            {renderDocumentCards(programaRadioItems)}
          </TabsContent>

          <TabsContent value="revista-imago" className="mt-6">
            {renderDocumentCards(revistaImagoItems)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
