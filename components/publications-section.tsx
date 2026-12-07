"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { useEffect, useRef, useState } from "react"
import type { DocumentItem, Publications, RadioProgram } from "@/lib/publications"
import { ArrowUpRight, BookOpen, Download, FileText, Loader2, Pause, Play, Radio, X } from "lucide-react"

type TabId = "programa-radio" | "revista-lumen" | "vida-cristiana"

const formatTime = (seconds: number) => {
  if (!seconds || isNaN(seconds) || !isFinite(seconds)) return "0:00"
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function PublicationsSection() {
  const { language } = useLanguage()
  const t = translations[language]
  const es = language === "es"

  const [activeTab, setActiveTab] = useState<TabId>("programa-radio")
  const [publications, setPublications] = useState<Publications | null>(null)
  const [loadError, setLoadError] = useState(false)

  // Reproductor: un único <audio> para toda la página
  const audioRef = useRef<HTMLAudioElement>(null)
  const featuredRef = useRef<HTMLElement>(null)
  const [current, setCurrent] = useState<RadioProgram | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)

  // Las publicaciones se leen de Supabase Storage (ver lib/publications.ts):
  // subir un archivo al bucket lo publica y borrarlo lo quita, sin tocar este código.
  useEffect(() => {
    let cancelled = false
    fetch("/api/publications")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((data: Publications) => {
        if (!cancelled) setPublications(data)
      })
      .catch((error) => {
        console.error("Error cargando publicaciones:", error)
        if (!cancelled) setLoadError(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const radioPrograms = publications?.radio ?? []
  const revistaLumen = publications?.revistaLumen ?? []
  const vidaCristiana = publications?.vidaCristiana ?? []

  const togglePlay = (program: RadioProgram) => {
    const audio = audioRef.current
    if (!audio) return

    if (current?.name === program.name) {
      if (audio.paused) audio.play().catch(() => setIsBuffering(false))
      else audio.pause()
      return
    }

    // El programa elegido pasa a la tarjeta grande: se lleva la vista hasta ella
    const featuredName = current?.name ?? radioPrograms[0]?.name
    if (program.name !== featuredName) {
      requestAnimationFrame(() => featuredRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }))
    }

    setCurrent(program)
    setProgress(0)
    setDuration(0)
    setIsBuffering(true)
    audio.src = program.audioUrl
    audio.play().catch(() => setIsBuffering(false))
  }

  const closePlayer = () => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.removeAttribute("src")
      audio.load()
    }
    setCurrent(null)
    setIsPlaying(false)
    setIsBuffering(false)
  }

  const seek = (seconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = seconds
    setProgress(seconds)
  }

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "programa-radio", label: t.documents.programa_radio, count: radioPrograms.length },
    { id: "revista-lumen", label: t.documents.revista_lumen, count: revistaLumen.length },
    { id: "vida-cristiana", label: t.documents.vida_cristiana, count: vidaCristiana.length },
  ]

  // Estado común: error o sección sin archivos
  const renderEmpty = (icon: React.ReactNode) => (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-foreground/15 px-6 py-20 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">{icon}</div>
      <p className="text-lg font-semibold text-foreground">
        {loadError
          ? es ? "No se pudieron cargar las publicaciones" : "Publications could not be loaded"
          : es ? "Próximamente" : "Coming soon"}
      </p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {loadError
          ? es ? "Inténtalo de nuevo más tarde." : "Please try again later."
          : es ? "Aún no hay contenido en esta sección." : "There is no content in this section yet."}
      </p>
    </div>
  )

  const renderPlayButton = (program: RadioProgram, size: "lg" | "sm") => {
    const isCurrent = current?.name === program.name
    const iconSize = size === "lg" ? "h-6 w-6" : "h-4 w-4"
    return (
      <button
        type="button"
        onClick={() => togglePlay(program)}
        aria-label={`${isCurrent && isPlaying ? (es ? "Pausar" : "Pause") : (es ? "Reproducir" : "Play")}: ${program[language].title}`}
        className={`flex shrink-0 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          size === "lg"
            ? "h-14 w-14 bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:scale-105"
            : isCurrent
              ? "h-10 w-10 bg-primary text-primary-foreground"
              : "h-10 w-10 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
        }`}
      >
        {isCurrent && isBuffering ? (
          <Loader2 className={`${iconSize} animate-spin`} />
        ) : isCurrent && isPlaying ? (
          <Pause className={iconSize} fill="currentColor" />
        ) : (
          <Play className={`${iconSize} translate-x-[1px]`} fill="currentColor" />
        )}
      </button>
    )
  }

  const renderRadio = () => {
    if (!publications && !loadError) {
      return (
        <div className="space-y-6" aria-busy="true">
          <div className="h-64 animate-pulse rounded-3xl bg-foreground/10" />
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-foreground/10" />
            ))}
          </div>
        </div>
      )
    }
    if (radioPrograms.length === 0) return renderEmpty(<Radio className="h-7 w-7" />)

    // La tarjeta grande muestra el programa que se está escuchando; si no hay ninguno, el más reciente
    const newest = radioPrograms[0]
    const latest = radioPrograms.find((program) => program.name === current?.name) ?? newest
    const previous = radioPrograms.filter((program) => program.name !== latest.name)
    const featuredIsNewest = latest.name === newest.name

    return (
      <div className="space-y-10">
        {/* Programa destacado */}
        <article
          ref={featuredRef}
          className={`scroll-mt-28 overflow-hidden rounded-3xl bg-card shadow-[0_8px_40px_rgba(0,0,0,0.08)] ring-1 ring-foreground/5 md:grid md:items-center ${
            latest.imageUrl ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-stretch"
          }`}
        >
          <div
            className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary to-accent ${
              latest.imageUrl ? "aspect-video" : "h-48 md:h-full md:min-h-64"
            }`}
          >
            {latest.imageUrl ? (
              <img src={latest.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <>
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
                <div className="absolute -bottom-16 -left-8 h-56 w-56 rounded-full bg-white/5" />
                <Radio className="relative h-20 w-20 text-white/90" strokeWidth={1.25} />
              </>
            )}
          </div>

          <div className={`flex flex-col justify-center gap-5 p-6 ${latest.imageUrl ? "md:p-8" : "md:p-10"}`}>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {featuredIsNewest ? (es ? "Último programa" : "Latest episode") : es ? "Escuchando ahora" : "Now listening"}
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">{latest[language].title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{latest[language].date}</p>
            </div>

            <div className="flex items-center gap-4">
              {renderPlayButton(latest, "lg")}
              <span className="text-sm font-medium text-foreground">
                {current?.name === latest.name && isPlaying ? (es ? "Reproduciendo" : "Now playing") : es ? "Escuchar ahora" : "Listen now"}
              </span>
              <a
                href={latest.audioUrl}
                download={`${latest[language].title}.mp3`}
                className="ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground ring-1 ring-foreground/10 transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">{es ? "Descargar" : "Download"}</span>
              </a>
            </div>
          </div>
        </article>

        {/* Resto de programas */}
        {previous.length > 0 && (
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {featuredIsNewest ? (es ? "Programas anteriores" : "Previous episodes") : es ? "Más programas" : "More episodes"}
            </h3>
            <ul className="divide-y divide-foreground/5 overflow-hidden rounded-3xl bg-card shadow-[0_8px_40px_rgba(0,0,0,0.06)] ring-1 ring-foreground/5">
              {previous.map((program) => {
                const isCurrent = current?.name === program.name
                return (
                  <li
                    key={program.name}
                    className={`group flex items-center gap-4 px-4 py-3 transition-colors md:px-6 ${isCurrent ? "bg-primary/5" : "hover:bg-foreground/[0.03]"}`}
                  >
                    {renderPlayButton(program, "sm")}
                    {program.imageUrl && (
                      <img src={program.imageUrl} alt="" loading="lazy" className="hidden aspect-video h-12 shrink-0 rounded-lg object-cover sm:block" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className={`flex items-center gap-2 font-medium ${isCurrent ? "text-primary" : "text-foreground"}`}>
                        <span className="truncate">{program[language].title}</span>
                        {program.name === newest.name && (
                          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                            {es ? "Nuevo" : "New"}
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-muted-foreground">{program[language].date}</p>
                    </div>
                    <a
                      href={program.audioUrl}
                      download={`${program[language].title}.mp3`}
                      aria-label={`${es ? "Descargar" : "Download"}: ${program[language].title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    )
  }

  const renderDocuments = (items: DocumentItem[], icon: React.ReactNode) => {
    if (!publications && !loadError) {
      return (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-foreground/10" />
          ))}
        </div>
      )
    }
    if (items.length === 0) return renderEmpty(icon)

    return (
      <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <article key={item.name} className="group">
            {/* Portada */}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-accent p-5 text-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
              <div className="absolute inset-y-0 left-0 w-2 bg-black/15" />
              <div className="relative flex items-center justify-between">
                <span className="rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-semibold tracking-wider">PDF</span>
                <ArrowUpRight className="h-5 w-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="relative">
                <FileText className="mb-3 h-7 w-7 text-white/80" strokeWidth={1.5} />
                <p className="line-clamp-4 text-base font-semibold leading-snug md:text-lg">{item[language].title}</p>
              </div>
            </a>

            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="min-w-0 truncate text-sm text-muted-foreground">{item[language].date}</p>
              <a
                href={item.url}
                download={item.name}
                aria-label={`${es ? "Descargar" : "Download"}: ${item[language].title}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                <Download className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    )
  }

  return (
    <section className={`relative py-10 md:py-16 ${current ? "pb-36 md:pb-40" : ""}`}>
      <div className="container mx-auto max-w-5xl px-4">
        <header className="mb-8 md:mb-10">
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{t.documents.title}</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            {es ? "Recursos espirituales y contenido diocesano" : "Spiritual resources and diocesan content"}
          </p>
        </header>

        {/* Pestañas */}
        <div
          role="tablist"
          aria-label={t.documents.title}
          className="mb-8 flex gap-1 overflow-x-auto rounded-full bg-foreground/5 p-1 md:mb-10 md:inline-flex"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:flex-none md:px-5 ${
                  selected ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${selected ? "bg-primary text-primary-foreground" : "bg-foreground/10"}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
          {activeTab === "programa-radio" && renderRadio()}
          {activeTab === "revista-lumen" && renderDocuments(revistaLumen, <BookOpen className="h-7 w-7" />)}
          {activeTab === "vida-cristiana" && renderDocuments(vidaCristiana, <FileText className="h-7 w-7" />)}
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        onError={() => setIsBuffering(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false)
          setProgress(0)
        }}
      />

      {/* Reproductor fijo: sigue sonando al cambiar de pestaña */}
      {current && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 md:px-6 md:pb-6">
          <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl bg-card p-3 shadow-[0_12px_48px_rgba(0,0,0,0.35)] ring-1 ring-foreground/10 md:gap-4 md:p-4">
            {renderPlayButton(current, "sm")}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="truncate text-sm font-semibold text-foreground">{current[language].title}</p>
                <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {formatTime(progress)} / {formatTime(duration)}
                </p>
              </div>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={1}
                value={Math.min(progress, duration || 0)}
                disabled={!duration}
                onChange={(event) => seek(Number(event.target.value))}
                aria-label={es ? "Posición del audio" : "Audio position"}
                className="mt-2 block h-1.5 w-full cursor-pointer accent-primary disabled:cursor-default"
              />
            </div>
            <button
              type="button"
              onClick={closePlayer}
              aria-label={es ? "Cerrar reproductor" : "Close player"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
