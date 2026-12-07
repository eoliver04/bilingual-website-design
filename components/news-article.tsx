"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { formatNewsDate, type NewsItem } from "@/lib/news"

export function NewsArticle({ item }: { item: NewsItem }) {
  const { language } = useLanguage()
  const es = language === "es"
  const text = item[language]

  const [cover, ...gallery] = item.images
  // Índice de la foto abierta a pantalla completa (null = cerrada)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const total = item.images.length

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback(
    (delta: number) => setOpenIndex((index) => (index === null ? null : (index + delta + total) % total)),
    [total],
  )

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") step(1)
      if (event.key === "ArrowLeft") step(-1)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [openIndex, close, step])

  const photoLabel = (index: number) => `${es ? "Ver foto" : "View photo"} ${index + 1} ${es ? "de" : "of"} ${total}`

  return (
    <article className="container mx-auto max-w-4xl px-4 py-10 md:py-16">
      <Link
        href="/news"
        className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        {es ? "Todas las noticias" : "All news"}
      </Link>

      <header className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{formatNewsDate(item.publishedAt, language)}</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl">{text.title}</h1>
      </header>

      {cover && (
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          aria-label={photoLabel(0)}
          className="mt-8 block w-full overflow-hidden rounded-3xl shadow-[0_12px_48px_rgba(0,0,0,0.15)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img src={cover} alt="" className="aspect-[16/10] w-full object-cover" />
        </button>
      )}

      <div className="mx-auto mt-10 max-w-2xl space-y-6 text-lg leading-relaxed text-foreground/90">
        {text.paragraphs.map((paragraph, index) => (
          <p key={index} className={index === 0 ? "text-xl font-medium leading-relaxed text-foreground" : undefined}>
            {paragraph}
          </p>
        ))}
        {item.credits && <p className="border-t border-foreground/10 pt-6 text-sm italic text-muted-foreground">{item.credits}</p>}
      </div>

      {gallery.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {es ? "Galería" : "Gallery"} · {gallery.length} {es ? "fotos" : "photos"}
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {gallery.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setOpenIndex(index + 1)}
                aria-label={photoLabel(index + 1)}
                className="group overflow-hidden rounded-2xl bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Foto a pantalla completa */}
      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={es ? "Galería de fotos" : "Photo gallery"}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={close}
        >
          <img
            src={item.images[openIndex]}
            alt=""
            className="max-h-full max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <p className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-sm tabular-nums text-white">
            {openIndex + 1} / {total}
          </p>
          <button
            type="button"
            onClick={close}
            aria-label={es ? "Cerrar" : "Close"}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  step(-1)
                }}
                aria-label={es ? "Foto anterior" : "Previous photo"}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  step(1)
                }}
                aria-label={es ? "Foto siguiente" : "Next photo"}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      )}
    </article>
  )
}
