"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { useState, useRef } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, Download, Clock, FileText } from "lucide-react"
import { Card } from "@/components/ui/card"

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
  const [playingAudio, setPlayingAudio] = useState<string | null>(null)
  const [audioElements, setAudioElements] = useState<{ [key: string]: HTMLAudioElement }>({})
  const [audioProgress, setAudioProgress] = useState<{ [key: string]: number }>({})
  const [audioDuration, setAudioDuration] = useState<{ [key: string]: number }>({})
  const [audioLoading, setAudioLoading] = useState<{ [key: string]: boolean }>({})
  const [audioBuffered, setAudioBuffered] = useState<{ [key: string]: number }>({})

  // ⬇️ AQUÍ AGREGAS MÁS DOCUMENTOS
  // El 'slug' debe coincidir con el slug en tu tabla public_content de Supabase
  const storageImages = [
    { name: 'Imagen 1', slug: 'image-1' },
    { name: 'Imagen 2', slug: 'image-2' },
    { name: 'Imagen 3', slug: 'image-3' },
    // Para agregar más, simplemente añade:
    // { name: 'Nombre que quieras mostrar', slug: 'el-slug-de-tu-bd' },
  ]

  const getImageUrl = (slug: string) => {
    // Esta función construye la URL de la API que buscará el slug en la BD
    return `/api/storage-image/${slug}`
  }

  const getAudioUrl = (slug: string) => {
    // Usa la misma API que las imágenes (sirve para cualquier tipo de archivo)
    return `/api/storage-image/${slug}`
  }

  const toggleAudio = (slug: string) => {
    if (playingAudio === slug) {
      // Pausar
      audioElements[slug]?.pause()
      setPlayingAudio(null)
    } else {
      // Pausar cualquier otro audio que esté reproduciendo
      if (playingAudio && audioElements[playingAudio]) {
        audioElements[playingAudio].pause()
      }

      // Reproducir el nuevo audio
      if (!audioElements[slug]) {
        const audio = new Audio(getAudioUrl(slug))
        
        // Event listeners para tracking
        audio.addEventListener('loadstart', () => {
          setAudioLoading({ ...audioLoading, [slug]: true })
        })
        
        audio.addEventListener('loadedmetadata', () => {
          setAudioDuration({ ...audioDuration, [slug]: audio.duration })
        })
        
        audio.addEventListener('canplay', () => {
          setAudioLoading({ ...audioLoading, [slug]: false })
        })
        
        audio.addEventListener('timeupdate', () => {
          setAudioProgress({ ...audioProgress, [slug]: audio.currentTime })
        })
        
        audio.addEventListener('progress', () => {
          if (audio.buffered.length > 0) {
            const bufferedEnd = audio.buffered.end(audio.buffered.length - 1)
            const duration = audio.duration
            if (duration > 0) {
              setAudioBuffered({ ...audioBuffered, [slug]: (bufferedEnd / duration) * 100 })
            }
          }
        })
        
        audio.addEventListener('ended', () => {
          setPlayingAudio(null)
          setAudioProgress({ ...audioProgress, [slug]: 0 })
        })
        
        setAudioElements({ ...audioElements, [slug]: audio })
        audio.play()
      } else {
        audioElements[slug].play()
      }
      setPlayingAudio(slug)
    }
  }

  const seekAudio = (slug: string, percentage: number) => {
    const audio = audioElements[slug]
    if (audio && audioDuration[slug]) {
      const newTime = (percentage / 100) * audioDuration[slug]
      audio.currentTime = newTime
      setAudioProgress({ ...audioProgress, [slug]: newTime })
    }
  }

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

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
            <div className="flex items-center justify-center py-8">
              <div className="text-center space-y-3 max-w-md">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 border border-primary/20 mb-2">
                  <FileText className="w-7 h-7 text-primary/70" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {language === 'es' ? 'Vida Cristiana' : 'Christian Life'}
                </h3>
                <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                  <Clock className="w-3.5 h-3.5" />
                  <p>{language === 'es' ? 'Próximamente' : 'Coming Soon'}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'es'
                    ? 'Materiales de formación espiritual y catequesis.'
                    : 'Spiritual formation and catechesis materials.'}
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="programa-radio" className="mt-6">
            <div className="space-y-8">
              {/* ⬇️⬇️⬇️ AQUÍ CONFIGURAS LOS PROGRAMAS DE RADIO ⬇️⬇️⬇️ */}
              {/* Cambia el "audioSlug" por el slug que tienes en tu base de datos Supabase */}
              {[
                {
                  audioSlug: "p1.mp3", // 👈 PON AQUÍ TU SLUG DE LA BD
                  es: {
                    title: "En clave de fe - Domingo 15 de Diciembre 2025",
                    description: "Reflexiones espirituales y noticias de la comunidad diocesana.",
                  },
                  en: {
                    title: "En clave de fe - December 15, 2025",
                    description: "Spiritual reflections and news from the diocesan community.",
                  },
                },
                {
                  audioSlug: "entrevista-padre-juan", // 👈 PON AQUÍ TU SLUG DE LA BD
                  es: {
                    title: "Entrevista con Padre Juan - Adviento",
                    description: "Conversación sobre el tiempo de Adviento y preparación para Navidad.",
                  },
                  en: {
                    title: "Interview with Father Juan - Advent",
                    description: "Conversation about Advent season and Christmas preparation.",
                  },
                },
              ].map((program, index) => {
                const isPlaying = playingAudio === program.audioSlug
                return (
                  <div key={index} className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.01]">
                    <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
                    
                    <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                      
                      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
                        style={{
                          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
                        }}
                      />

                      <div className="relative z-10 p-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-foreground mb-2 tracking-tight">
                              {program[language].title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                              {program[language].description}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            {/* Botón Play/Pause */}
                            <button
                              onClick={() => toggleAudio(program.audioSlug)}
                              className="group/btn relative overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:scale-110"
                            >
                              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/80 via-primary/60 to-primary/40" />
                              <div className="relative rounded-full backdrop-blur-2xl bg-primary/90 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
                                {isPlaying ? (
                                  <Pause className="h-8 w-8 text-primary-foreground" fill="currentColor" />
                                ) : (
                                  <Play className="h-8 w-8 text-primary-foreground" fill="currentColor" />
                                )}
                              </div>
                            </button>

                            {/* Botón Descargar */}
                            <a
                              href={getAudioUrl(program.audioSlug)}
                              download={`${program[language].title}.mp3`}
                              className="group/btn relative overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:scale-110"
                            >
                              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 via-white/40 to-white/30" />
                              <div className="relative rounded-full backdrop-blur-2xl bg-white/30 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
                                <Download className="h-6 w-6 text-foreground" />
                              </div>
                            </a>
                          </div>
                        </div>

                        {/* Barra de progreso y controles */}
                        <div className="mt-6 space-y-3">
                          {/* Loading indicator */}
                          {audioLoading[program.audioSlug] && (
                            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                              <span>{language === 'es' ? 'Cargando...' : 'Loading...'}</span>
                            </div>
                          )}

                          {/* Barra de progreso */}
                          {audioDuration[program.audioSlug] && (
                            <div className="space-y-2">
                              <div 
                                className="relative h-2 bg-white/20 rounded-full overflow-hidden cursor-pointer group/progress"
                                onClick={(e) => {
                                  const rect = e.currentTarget.getBoundingClientRect()
                                  const x = e.clientX - rect.left
                                  const percentage = (x / rect.width) * 100
                                  seekAudio(program.audioSlug, percentage)
                                }}
                              >
                                {/* Barra de buffering (cuánto se ha cargado) */}
                                <div 
                                  className="absolute inset-y-0 left-0 bg-white/30 transition-all duration-300"
                                  style={{ width: `${audioBuffered[program.audioSlug] || 0}%` }}
                                />
                                
                                {/* Barra de progreso (cuánto se ha reproducido) */}
                                <div 
                                  className="absolute inset-y-0 left-0 bg-primary transition-all duration-100"
                                  style={{ 
                                    width: `${audioDuration[program.audioSlug] 
                                      ? ((audioProgress[program.audioSlug] || 0) / audioDuration[program.audioSlug]) * 100 
                                      : 0}%` 
                                  }}
                                />
                                
                                {/* Thumb que aparece al hover */}
                                <div 
                                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
                                  style={{ 
                                    left: `${audioDuration[program.audioSlug] 
                                      ? ((audioProgress[program.audioSlug] || 0) / audioDuration[program.audioSlug]) * 100 
                                      : 0}%`,
                                    transform: 'translate(-50%, -50%)'
                                  }}
                                />
                              </div>

                              {/* Tiempos */}
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{formatTime(audioProgress[program.audioSlug] || 0)}</span>
                                <span>{formatTime(audioDuration[program.audioSlug] || 0)}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Visualización de ondas cuando está reproduciendo */}
                        {isPlaying && !audioLoading[program.audioSlug] && (
                          <div className="mt-6 flex items-center justify-center gap-1 h-12">
                            {[...Array(20)].map((_, i) => (
                              <div
                                key={i}
                                className="w-1 bg-primary/60 rounded-full animate-wave"
                                style={{
                                  animationDelay: `${i * 0.1}s`,
                                  height: '100%',
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="revista-imago" className="mt-6">
            <div className="flex items-center justify-center py-8">
              <div className="text-center space-y-3 max-w-md">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 border border-primary/20 mb-2">
                  <FileText className="w-7 h-7 text-primary/70" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {language === 'es' ? 'Revista Imago' : 'Imago Magazine'}
                </h3>
                <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                  <Clock className="w-3.5 h-3.5" />
                  <p>{language === 'es' ? 'Próximamente' : 'Coming Soon'}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'es'
                    ? 'Ediciones digitales con artículos, reflexiones y testimonios.'
                    : 'Digital editions with articles, reflections and testimonies.'}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
