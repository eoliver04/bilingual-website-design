"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"

// ═══════════════════════════════════════════════════════════════════
// 🎨 CONFIGURACIÓN DE TEMPORADAS LITÚRGICAS
// ═══════════════════════════════════════════════════════════════════
// Aquí puedes cambiar fácilmente los colores según la temporada
// ═══════════════════════════════════════════════════════════════════

type LiturgicalSeason = {
  name: { es: string; en: string }
  colors: {
    primary: string      // Color principal
    secondary: string    // Color secundario
    accent: string       // Color de acento
    gradientFrom: string // Inicio del gradiente
    gradientTo: string   // Final del gradiente
  }
}

// 📅 CAMBIA AQUÍ LA TEMPORADA ACTUAL
const CURRENT_SEASON: "ordinary" | "advent" | "christmas" | "lent" | "easter" | "holyWeek" = "ordinary"

const LITURGICAL_SEASONS: Record<string, LiturgicalSeason> = {
  // Tiempo Ordinario (Verde)
  ordinary: {
    name: { es: "Tiempo Ordinario", en: "Ordinary Time" },
    colors: {
      primary: "from-green-500/40 to-green-600/40",
      secondary: "from-green-400/30 to-green-500/30",
      accent: "text-green-600",
      gradientFrom: "from-green-500/25",
      gradientTo: "to-green-600/20",
    },
  },
  // Adviento (Morado/Púrpura)
  advent: {
    name: { es: "Adviento", en: "Advent" },
    colors: {
      primary: "from-purple-500/40 to-purple-700/40",
      secondary: "from-purple-400/30 to-purple-600/30",
      accent: "text-purple-700",
      gradientFrom: "from-purple-500/25",
      gradientTo: "to-purple-700/20",
    },
  },
  // Navidad (Blanco/Dorado)
  christmas: {
    name: { es: "Navidad", en: "Christmas" },
    colors: {
      primary: "from-amber-200/50 to-yellow-300/50",
      secondary: "from-amber-100/40 to-yellow-200/40",
      accent: "text-amber-600",
      gradientFrom: "from-amber-200/30",
      gradientTo: "to-yellow-300/25",
    },
  },
  // Cuaresma (Morado)
  lent: {
    name: { es: "Cuaresma", en: "Lent" },
    colors: {
      primary: "from-purple-600/40 to-violet-700/40",
      secondary: "from-purple-500/30 to-violet-600/30",
      accent: "text-purple-800",
      gradientFrom: "from-purple-600/25",
      gradientTo: "to-violet-700/20",
    },
  },
  // Semana Santa (Rojo/Blanco)
  holyWeek: {
    name: { es: "Semana Santa", en: "Holy Week" },
    colors: {
      primary: "from-red-500/35 to-white/50",
      secondary: "from-red-400/25 to-white/40",
      accent: "text-red-700",
      gradientFrom: "from-red-500/20",
      gradientTo: "to-white/30",
    },
  },
  // Pascua (Blanco/Dorado)
  easter: {
    name: { es: "Pascua", en: "Easter" },
    colors: {
      primary: "from-white/60 to-amber-100/50",
      secondary: "from-white/50 to-amber-50/40",
      accent: "text-amber-700",
      gradientFrom: "from-white/40",
      gradientTo: "to-amber-100/30",
    },
  },
}

// ═══════════════════════════════════════════════════════════════════
// 📋 EVENTOS - AGREGA O EDITA AQUÍ TUS EVENTOS
// ═══════════════════════════════════════════════════════════════════

type Event = {
  id: number
  title: { es: string; en: string }
  community: { es: string; en: string }
  date: string // Formato: "2026-01-15"
  time: string // Formato: "10:00 AM"
  location: { es: string; en: string }
  description: { es: string; en: string }
  type: "mass" | "celebration" | "meeting" | "special" // Tipo de evento
}

const EVENTS: Event[] = [
  // � Eventos temporalmente deshabilitados - Mostrando mensaje "Próximamente"
  // 👇 Cuando tengas eventos listos, descomenta estos ejemplos y edítalos:
  
  // {
  //   id: 1,
  //   title: { 
  //     es: "Misa Dominical", 
  //     en: "Sunday Mass" 
  //   },
  //   community: { 
  //     es: "Parroquia San Eugenio de la Palma", 
  //     en: "San Eugenio de la Palma Parish" 
  //   },
  //   date: "2026-01-11",
  //   time: "10:00 AM",
  //   location: { 
  //     es: "Catedral Diocesana", 
  //     en: "Diocesan Cathedral" 
  //   },
  //   description: {
  //     es: "Celebración Eucarística presidida por Mons. Arturo González.",
  //     en: "Eucharistic Celebration presided by Mons. Arturo González.",
  //   },
  //   type: "mass",
  // },
  // {
  //   id: 2,
  //   title: { 
  //     es: "Reunión de Catequistas", 
  //     en: "Catechists Meeting" 
  //   },
  //   community: { 
  //     es: "Comunidad Santa María", 
  //     en: "Santa María Community" 
  //   },
  //   date: "2026-01-15",
  //   time: "7:00 PM",
  //   location: { 
  //     es: "Salón Parroquial", 
  //     en: "Parish Hall" 
  //   },
  //   description: {
  //     es: "Reunión mensual de catequistas para planificar las actividades del mes.",
  //     en: "Monthly catechists meeting to plan the month's activities.",
  //   },
  //   type: "meeting",
  // },
  // 🔄 Agrega más eventos aquí siguiendo el mismo formato
]

// ═══════════════════════════════════════════════════════════════════
// 🎭 COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════

export function EventsCalendar() {
  const { language } = useLanguage()
  const [showEventsModal, setShowEventsModal] = useState(false)
  const season = LITURGICAL_SEASONS[CURRENT_SEASON]

  // Ordenar eventos por fecha
  const sortedEvents = [...EVENTS].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  // Próximo evento
  const nextEvent = sortedEvents[0]

  // Formatear fecha
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return language === "es"
      ? date.toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
      : date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
  }

  // Icono según tipo de evento
  const getEventIcon = (type: Event["type"]) => {
    switch (type) {
      case "mass": return "✝️"
      case "celebration": return "🎉"
      case "meeting": return "👥"
      case "special": return "⭐"
      default: return "📅"
    }
  }

  // Si no hay eventos, mostrar mensaje profesional "Próximamente"
  if (!nextEvent) {
    return (
      <div className="relative max-w-5xl mx-auto">
        <div className="group relative overflow-hidden rounded-[32px] p-[2px] transition-all duration-500">
          {/* Border gradient */}
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/70 via-white/50 to-white/40 transition-all duration-500" />
          
          <div className="relative rounded-[30px] backdrop-blur-3xl bg-gradient-to-br from-background/80 via-background/70 to-background/60 overflow-hidden shadow-[0_16px_56px_rgba(0,0,0,0.2)] border border-white/40">
            {/* Glass overlay */}
            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-white/20 via-white/5 to-transparent opacity-80" />
            
            {/* Noise texture */}
            <div className="absolute inset-0 rounded-[30px] opacity-[0.03] mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
              }}
            />

            <div className="relative z-10 p-12 md:p-16">
              <div className="text-center space-y-6">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border border-primary/20">
                  <svg className="w-10 h-10 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-2">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                    {language === "es" ? "Calendario de Eventos" : "Events Calendar"}
                  </h2>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-base font-medium">
                      {language === "es" ? "Próximamente" : "Coming Soon"}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  {language === "es"
                    ? "Estamos preparando el calendario de eventos parroquiales y diocesanos. Pronto podrás consultar todas las actividades de nuestra comunidad."
                    : "We are preparing the calendar of parish and diocesan events. Soon you will be able to check all the activities of our community."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Card de Preview - Similar a San Eugenio */}
      <button
        onClick={() => setShowEventsModal(true)}
        className="w-full group relative overflow-hidden rounded-[32px] p-[2px] transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
      >
        {/* Border gradient */}
        <div className={`absolute inset-0 rounded-[32px] bg-gradient-to-br ${season.colors.primary} group-hover:${season.colors.secondary} transition-all duration-500`} />
        
        <div className="relative rounded-[30px] backdrop-blur-3xl bg-gradient-to-br from-background/80 via-background/70 to-background/60 overflow-hidden shadow-[0_16px_56px_rgba(0,0,0,0.2)] border border-white/40">
          {/* Animated blobs */}
          <div className={`absolute top-4 right-4 w-32 h-32 bg-gradient-to-br ${season.colors.secondary} blur-[80px] animate-pulse rounded-full`} />
          <div className={`absolute bottom-4 left-4 w-32 h-32 bg-gradient-to-br ${season.colors.primary} blur-[80px] animate-pulse rounded-full`} style={{ animationDelay: "1s" }} />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br ${season.colors.secondary} blur-[90px] animate-pulse rounded-full`} style={{ animationDelay: "2s" }} />
          
          {/* Glass overlay */}
          <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-white/20 via-white/5 to-transparent opacity-80" />
          
          {/* Noise texture */}
          <div className="absolute inset-0 rounded-[30px] opacity-[0.03] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
            }}
          />

          {/* Content */}
          <div className="relative z-10 p-8 md:p-12">
            {/* Header con temporada */}
            <div className="text-center mb-8">
              <div className="inline-block mb-4">
                <span className={`text-sm font-semibold px-4 py-2 rounded-full bg-gradient-to-r ${season.colors.primary} backdrop-blur-xl border border-white/30`}>
                  {season.name[language]}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
                {language === "es" ? "Próximos Eventos" : "Upcoming Events"}
              </h2>
            </div>

            {/* Preview del próximo evento */}
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className={`w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br ${season.colors.primary} flex items-center justify-center backdrop-blur-xl border-2 border-white/50 shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-5xl md:text-6xl">{getEventIcon(nextEvent.type)}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className={`text-3xl md:text-4xl font-bold ${season.colors.accent} group-hover:scale-[1.02] transition-all mb-3 tracking-tight`}>
                  {nextEvent.title[language]}
                </h3>
                <p className="text-lg md:text-xl text-muted-foreground/90 mb-2">
                  📍 {nextEvent.community[language]}
                </p>
                <p className="text-base md:text-lg text-muted-foreground/80 mb-4">
                  📅 {formatDate(nextEvent.date)} • 🕐 {nextEvent.time}
                </p>
                <p className="text-base text-muted-foreground/90 mb-4 line-clamp-2">
                  {nextEvent.description[language]}
                </p>
                <div className={`inline-flex items-center gap-2 ${season.colors.accent} font-semibold text-lg group-hover:gap-4 transition-all duration-300`}>
                  <span>
                    {language === "es"
                      ? `Ver todos los eventos (${sortedEvents.length})`
                      : `View all events (${sortedEvents.length})`}
                  </span>
                  <svg
                    className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>

      {/* Modal con lista completa de eventos */}
      {showEventsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setShowEventsModal(false)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-[32px] p-[2px] animate-in fade-in zoom-in duration-300">
            <div className={`absolute inset-0 rounded-[32px] bg-gradient-to-br ${season.colors.primary}`} />

            <div className="relative rounded-[30px] backdrop-blur-3xl bg-gradient-to-br from-background/95 via-background/90 to-background/85 overflow-y-auto max-h-[90vh] shadow-[0_20px_70px_rgba(0,0,0,0.3)] border border-white/40">
              {/* Animated blobs */}
              <div className={`absolute top-4 right-4 w-40 h-40 bg-gradient-to-br ${season.colors.secondary} blur-[80px] animate-pulse rounded-full`} />
              <div className={`absolute bottom-4 left-4 w-40 h-40 bg-gradient-to-br ${season.colors.primary} blur-[80px] animate-pulse rounded-full`} style={{ animationDelay: "1s" }} />

              <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-80" />
              <div
                className="absolute inset-0 rounded-[30px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                }}
              />

              {/* Close Button */}
              <button
                onClick={() => setShowEventsModal(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-xl border border-white/30 flex items-center justify-center hover:bg-foreground/20 transition-colors"
              >
                <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="relative z-10 p-8 md:p-12">
                {/* Header */}
                <div className="text-center mb-8">
                  <div className="inline-block mb-4">
                    <span className={`text-sm font-semibold px-4 py-2 rounded-full bg-gradient-to-r ${season.colors.primary} backdrop-blur-xl border border-white/30`}>
                      {season.name[language]}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
                    {language === "es" ? "Calendario de Eventos" : "Events Calendar"}
                  </h2>
                  <p className="text-lg text-muted-foreground/90">
                    {language === "es" 
                      ? `${sortedEvents.length} eventos programados` 
                      : `${sortedEvents.length} scheduled events`}
                  </p>
                </div>

                {/* Lista de eventos */}
                <div className="space-y-4">
                  {sortedEvents.map((event, index) => (
                    <div
                      key={event.id}
                      className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300"
                    >
                      {/* Blob decorativo */}
                      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${season.colors.secondary} blur-[60px] opacity-50 rounded-full`} />
                      
                      <div className="relative z-10">
                        {/* Header del evento */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${season.colors.primary} flex items-center justify-center shadow-lg`}>
                            <span className="text-3xl">{getEventIcon(event.type)}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className={`text-2xl font-bold ${season.colors.accent} mb-2`}>
                              {event.title[language]}
                            </h3>
                            <p className="text-base font-medium text-muted-foreground/90 mb-1">
                              📍 {event.community[language]}
                            </p>
                            <p className="text-sm text-muted-foreground/80">
                              📍 {event.location[language]}
                            </p>
                          </div>
                        </div>

                        {/* Fecha y hora */}
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${season.colors.secondary} border border-white/20`}>
                            <span>📅</span>
                            <span className="text-sm font-medium">{formatDate(event.date)}</span>
                          </div>
                          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${season.colors.secondary} border border-white/20`}>
                            <span>🕐</span>
                            <span className="text-sm font-medium">{event.time}</span>
                          </div>
                        </div>

                        {/* Descripción */}
                        <p className="text-muted-foreground/90 leading-relaxed">
                          {event.description[language]}
                        </p>

                        {/* Número de evento */}
                        {index === 0 && (
                          <div className="mt-4">
                            <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold ${season.colors.accent} bg-white/10`}>
                              {language === "es" ? "Próximo" : "Next"}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
