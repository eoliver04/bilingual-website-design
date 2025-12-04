"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CalendarIcon } from "@radix-ui/react-icons"
import { Description } from "@radix-ui/react-toast"

const events = [
  {
    es: {
      title: "No hay eventos disponibles",
      description: ""
      
    },
    en: {
      title: "Not events avialable",
      description: ""
      
    },
    date:"Not Found",
    time: "Not Found",
    location: "Not Found"
  },
  
]

export function EventsSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/5">
      {/* iOS-style background mesh */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-[30%] left-[5%] w-[450px] h-[450px] bg-gradient-to-br from-accent/25 to-transparent rounded-full blur-[95px] animate-float" style={{ animationDelay: '1s', animationDuration: '10s' }} />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-tl from-primary/20 to-transparent rounded-full blur-[85px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">{t.events.title}</h2>
          <p className="text-lg text-muted-foreground/90">Calendario de actividades diocesanas / Diocesan calendar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <div key={index} className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
              {/* iOS-style border gradient */}
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              
              {/* Accent border on left */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-primary via-primary to-primary/50 rounded-l-[28px]" />
              
              {/* Main glass card */}
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-6 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                {/* Subtle inner glow */}
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                
                {/* Noise texture */}
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1 tracking-tight">{event[language].title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{event[language].description}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-colors -ml-2">
                      <CalendarIcon className="w-4 h-4 text-primary" />
                      <span>
                        {event.date} • {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-colors -ml-2">
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="group/btn relative overflow-hidden rounded-2xl p-[1px] transition-all duration-300 hover:scale-[1.02]">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/30" />
                    <button className="relative w-full rounded-[15px] backdrop-blur-2xl bg-white/30 px-4 py-3 font-medium transition-all duration-300 hover:bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
                      <div className="absolute inset-0 rounded-[15px] bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                      <div className="absolute inset-0 rounded-[15px] opacity-[0.02] mix-blend-overlay pointer-events-none"
                        style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`}}
                      />
                      <span className="relative z-10 text-foreground font-semibold">{t.events.details}</span>
                    </button>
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
