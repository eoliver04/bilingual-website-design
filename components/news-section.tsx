"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const newsItems = [
  {
    es: {
      title: "Nueva Capilla Inaugurada",
      excerpt: "Se inaugura la nueva capilla en el corazón de la diócesis con una ceremonia solemne.",
    },
    en: {
      title: "New Chapel Inaugurated",
      excerpt: "The new chapel is inaugurated in the heart of the diocese with a solemn ceremony.",
    },
    date: "15 Nov 2024",
  },
  {
    es: {
      title: "Retiro Espiritual Anual",
      excerpt: "Invitamos a todos los fieles a nuestro retiro espiritual anual de reflexión y oración.",
    },
    en: {
      title: "Annual Spiritual Retreat",
      excerpt: "We invite all the faithful to our annual spiritual retreat for reflection and prayer.",
    },
    date: "10 Nov 2024",
  },
  {
    es: {
      title: "Programa de Catequesis",
      excerpt: "Nuevo programa de catequesis para jóvenes y adultos en toda la diócesis.",
    },
    en: {
      title: "Catechesis Program",
      excerpt: "New catechesis program for youth and adults throughout the diocese.",
    },
    date: "5 Nov 2024",
  },
]

export function NewsSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* iOS-style background mesh */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-br from-primary/25 to-transparent rounded-full blur-[90px] animate-float" />
        <div className="absolute bottom-[10%] left-[15%] w-[500px] h-[500px] bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s', animationDuration: '9s' }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">{t.news.title}</h2>
          <p className="text-lg text-muted-foreground/90">Últimas noticias de la diócesis / Latest diocesan news</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <div key={index} className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
              {/* iOS-style border gradient */}
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              
              {/* Main glass card */}
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                {/* Subtle inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                
                {/* Noise texture */}
                <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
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
                          style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`}}
                        />
                        <span className="relative z-10 text-foreground font-semibold">{t.news.readMore}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
