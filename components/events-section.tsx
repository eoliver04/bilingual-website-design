"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CalendarIcon } from "@radix-ui/react-icons"

const events = [
  {
    es: {
      title: "Misa Dominical",
      description: "Misa principal con comunidad diocesana",
    },
    en: {
      title: "Sunday Mass",
      description: "Main mass with diocesan community",
    },
    date: "22 Dic",
    time: "10:00 AM",
    location: "Catedral Principal",
  },
  {
    es: {
      title: "Vigilia Navideña",
      description: "Celebración especial de Nochebuena",
    },
    en: {
      title: "Christmas Vigil",
      description: "Special Christmas Eve celebration",
    },
    date: "24 Dic",
    time: "11:00 PM",
    location: "Catedral Principal",
  },
  {
    es: {
      title: "Acción de Gracias",
      description: "Misa de fin de año en gratitud",
    },
    en: {
      title: "Thanksgiving Mass",
      description: "Year-end gratitude mass",
    },
    date: "31 Dic",
    time: "08:00 PM",
    location: "Catedral Principal",
  },
  {
    es: {
      title: "Nuevas Vocaciones",
      description: "Jornada de encuentro vocacional",
    },
    en: {
      title: "Vocational Meeting",
      description: "Vocational encounter day",
    },
    date: "15 Ene",
    time: "06:00 PM",
    location: "Centro Diocesano",
  },
]

export function EventsSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t.events.title}</h2>
          <p className="text-muted-foreground">Calendario de actividades diocesanas / Diocesan calendar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <Card key={index} className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">{event[language].title}</h3>
                  <p className="text-muted-foreground text-sm">{event[language].description}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-primary" />
                  <span>
                    {event.date} • {event.time}
                  </span>
                </div>
                <div className="flex items-center gap-2">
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

              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                {t.events.details}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
