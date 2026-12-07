"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight, Images, Newspaper } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { formatNewsDate, type NewsItem } from "@/lib/news"
import { ComingSoon } from "@/components/coming-soon"

function NewsCover({ item, className }: { item: NewsItem; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-primary via-primary to-accent ${className}`}>
      {item.images[0] ? (
        <img
          src={item.images[0]}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
          <Newspaper className="relative h-14 w-14 text-white/90" strokeWidth={1.25} />
        </div>
      )}
      {item.images.length > 1 && (
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
          <Images className="h-3.5 w-3.5" />
          {item.images.length}
        </span>
      )}
    </div>
  )
}

/** Noticia principal: foto grande a un lado y texto al otro */
function FeaturedNewsCard({ item }: { item: NewsItem }) {
  const { language } = useLanguage()
  const es = language === "es"
  return (
    <Link
      href={`/news/${item.slug}`}
      className="group block overflow-hidden rounded-3xl bg-card shadow-[0_8px_40px_rgba(0,0,0,0.08)] ring-1 ring-foreground/5 transition-shadow duration-300 hover:shadow-[0_16px_50px_rgba(0,0,0,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
    >
      <NewsCover item={item} className="aspect-[16/10] md:aspect-auto md:min-h-80" />
      <div className="flex flex-col justify-center p-6 md:p-10">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {es ? "Última noticia" : "Latest news"}
        </span>
        <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground text-balance md:text-3xl">{item[language].title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{formatNewsDate(item.publishedAt, language)}</p>
        <p className="mt-4 line-clamp-4 leading-relaxed text-muted-foreground">{item[language].excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {es ? "Leer la noticia" : "Read the story"}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

function NewsCard({ item }: { item: NewsItem }) {
  const { language } = useLanguage()
  return (
    <Link
      href={`/news/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_8px_30px_rgba(0,0,0,0.06)] ring-1 ring-foreground/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <NewsCover item={item} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{formatNewsDate(item.publishedAt, language)}</p>
        <h3 className="mt-2 line-clamp-3 text-lg font-semibold leading-snug tracking-tight text-foreground group-hover:text-primary">
          {item[language].title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item[language].excerpt}</p>
      </div>
    </Link>
  )
}

interface NewsSectionProps {
  news: NewsItem[]
  /** Máximo de noticias a mostrar (vista previa de inicio) */
  limit?: number
  /** Muestra el enlace "Ver todas" junto al título */
  showAllLink?: boolean
}

export function NewsSection({ news, limit, showAllLink = false }: NewsSectionProps) {
  const { language } = useLanguage()
  const t = translations[language]
  const es = language === "es"

  const visible = limit ? news.slice(0, limit) : news
  const [latest, ...rest] = visible

  return (
    <div className="container mx-auto max-w-5xl px-4">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{t.news.title}</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            {es ? "La vida de nuestra diócesis, al día" : "The life of our diocese, up to date"}
          </p>
        </div>
        {showAllLink && (
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary ring-1 ring-primary/20 transition-colors hover:bg-primary/5"
          >
            {es ? "Ver todas las noticias" : "View all news"}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        )}
      </header>

      <div className="space-y-8">
        <FeaturedNewsCard item={latest} />
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <NewsCard key={item.slug} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Vista previa para la página de inicio: las últimas noticias, o "Próximamente" si aún no hay ninguna */
export function NewsPreview() {
  const [news, setNews] = useState<NewsItem[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch("/api/news")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((data: NewsItem[]) => {
        if (!cancelled) setNews(data)
      })
      .catch((error) => {
        console.error("Error cargando noticias:", error)
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (failed || (news && news.length === 0)) return <ComingSoon type="news" />

  if (!news) {
    return (
      <div className="container mx-auto max-w-5xl px-4" aria-busy="true">
        <div className="mb-10 h-12 w-56 animate-pulse rounded-xl bg-foreground/10" />
        <div className="h-80 animate-pulse rounded-3xl bg-foreground/10" />
      </div>
    )
  }

  // Inicio: la última noticia en grande y hasta tres más
  return <NewsSection news={news} limit={4} showAllLink />
}
