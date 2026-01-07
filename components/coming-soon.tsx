"use client"

import { useLanguage } from "@/contexts/language-context"
import { Clock, FileText, Calendar, Newspaper } from "lucide-react"

interface ComingSoonProps {
  type: "news" | "events" | "documents"
}

export function ComingSoon({ type }: ComingSoonProps) {
  const { language } = useLanguage()

  const content = {
    news: {
      es: {
        title: "Noticias",
        subtitle: "Próximamente",
        description: "Estamos trabajando para traerte las últimas noticias de nuestra diócesis.",
      },
      en: {
        title: "News",
        subtitle: "Coming Soon",
        description: "We are working to bring you the latest news from our diocese.",
      },
      icon: Newspaper,
    },
    events: {
      es: {
        title: "Eventos",
        subtitle: "Próximamente",
        description: "Estamos preparando el calendario de eventos parroquiales y diocesanos.",
      },
      en: {
        title: "Events",
        subtitle: "Coming Soon",
        description: "We are preparing the calendar of parish and diocesan events.",
      },
      icon: Calendar,
    },
    documents: {
      es: {
        title: "Publicaciones",
        subtitle: "Próximamente",
        description: "Estamos organizando nuestra biblioteca de recursos espirituales.",
      },
      en: {
        title: "Publications",
        subtitle: "Coming Soon",
        description: "We are organizing our library of spiritual resources.",
      },
      icon: FileText,
    },
  }

  const currentContent = content[type]
  const text = language === "es" ? currentContent.es : currentContent.en
  const Icon = currentContent.icon

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-xl mx-auto py-12">
        <div className="text-center space-y-4">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20">
            <Icon className="w-8 h-8 text-primary/70" />
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {text.title}
            </h2>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <p className="text-sm font-medium">{text.subtitle}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground max-w-md mx-auto">
            {text.description}
          </p>
        </div>
      </div>
    </div>
  )
}
