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
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t.news.title}</h2>
          <p className="text-muted-foreground">Últimas noticias de la diócesis / Latest diocesan news</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{index + 1}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{item.date}</p>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item[language].title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{item[language].excerpt}</p>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
                >
                  {t.news.readMore}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
