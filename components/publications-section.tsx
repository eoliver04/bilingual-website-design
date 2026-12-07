"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { useState, useRef } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, Download, Clock, FileText } from "lucide-react"
import { Card } from "@/components/ui/card"

// ⬇️⬇️⬇️ DOCUMENTOS DE VIDA CRISTIANA ⬇️⬇️⬇️
// Para agregar un documento:
// 1. Sube el archivo a Supabase Storage
// 2. Crea un registro en la tabla public_content con el slug
// 3. Agrega el documento aquí con el mismo slug
const vidaCristianaItems = [
  {
    slug: "", // 👈 SLUG de la base de datos
    es: {
      title: "",
      excerpt: "",
    },
    en: {
      title: "",
      excerpt: "",
    },
    date: "",
  },
  //Para agregar más documentos:
  // {
  //   slug: "tu-slug-aqui",
  //   es: { title: "Título en español", excerpt: "Descripción" },
  //   en: { title: "English title", excerpt: "Description" },
  //   date: "2024",
  // },
]


// ⬇️⬇️⬇️ REVISTA LUMEN ⬇️⬇️⬇️
const revistaLumenItems = [
  {
    slug: "LumenAbr_Jun2025.pdf", // 👈 SLUG de la base de datos
    es: {
      title: "Revista Lumen - Edicion Abril Junio 2025",
      excerpt: "Articulos varios",
    },
    en: {
      title: "Lumen Magazine - April June 2025 Edition",
      excerpt: "Various articles",
    },
    date: "Abril / April 2025",
  },
  
]

export function PublicationsSection() {
  const { language } = useLanguage()
  const t = translations[language]
  const [activeTab, setActiveTab] = useState("vida-cristiana")
  const [playingAudio, setPlayingAudio] = useState<string | null>(null)
  const [audioElements, setAudioElements] = useState<{ [key: string]: HTMLAudioElement }>({})
  const [audioProgress, setAudioProgress] = useState<{ [key: string]: number }>({})
  const [audioDuration, setAudioDuration] = useState<{ [key: string]: number }>({})
  const [audioLoading, setAudioLoading] = useState<{ [key: string]: boolean }>({})
  const [audioBuffered, setAudioBuffered] = useState<{ [key: string]: number }>({})

  // ⬇️⬇️⬇️ PROGRAMAS DE RADIO ⬇️⬇️⬇️
  const radioPrograms = [
    {
      audioSlug: "11-1-26.mp3",
      es: {
        title: "En clave de fe 11 de enero",
        description: "",
      },
      en: {
        title: "En clave de fe January 11",
        description: "",
      },
      date: "11 Ene 2026",
    },
    {
      audioSlug: "18-1-26.mp3",
      es: {
        title: "En clave de fe 18 de enero",
        description: "",
      },
      en: {
        title: "En clave de fe January 18",
        description: "",
      },
      date: "18 Ene 2026",
    },
    {
      audioSlug: "25-1-26.mp3",
      es: {
        title: "En clave de fe 25 de enero",
        description: "",
      },
      en: {
        title: "En clave de fe January 25",
        description: "",
      },
      date: "25 Ene 2026",
    },
    {
      audioSlug: "1-2-26.mp3",
      es: {
        title: "En clave de fe 1 de febrero",
        description: "",
      },
      en: {
        title: "En clave de fe February 1",
        description: "",
      },
      date: "1 Feb 2026",
    },
    {
      audioSlug: "8-2-26.mp3",
      es: {
        title: "En clave de fe 8 de febrero",
        description: "",
      },
      en: {
        title: "En clave de fe February 8",
        description: "",
      },
      date: "8 Feb 2026",
    },
    {
      audioSlug: "15-2-26.mp3",
      es: {
        title: "En clave de fe 15 de febrero",
        description: "",
      },
      en: {
        title: "En clave de fe February 15",
        description: "",
      },
      date: "15 Feb 2026",
    },
    {
      audioSlug: "22-2-26.mp3",
      es: {
        title: "En clave de fe 22 de febrero",
        description: "",
      },
      en: {
        title: "En clave de fe February 22",
        description: "",
      },
      date: "22 Feb 2026",
    },
    {
      audioSlug: "1-3-26.mp3",
      es: {
        title: "En clave de fe 1 de marzo",
        description: "",
      },
      en: {
        title: "En clave de fe March 1",
        description: "",
      },
      date: "1 Mar 2026",
    },
    {
      audioSlug: "8-3-26.mp3",
      es: {
        title: "En clave de fe 8 de marzo",
        description: "",
      },
      en: {
        title: "En clave de fe March 8",
        description: "",
      },
      date: "8 Mar 2026",
    },
    {
      audioSlug: "15-3-26.mp3",
      es: {
        title: "En clave de fe 15 de marzo",
        description: "",
      },
      en: {
        title: "En clave de fe March 15",
        description: "",
      },
      date: "15 Mar 2026",
    },
    {
      audioSlug: "22-3-26.mp3",
      es: {
        title: "En clave de fe 22 de marzo",
        description: "",
      },
      en: {
        title: "En clave de fe March 22",
        description: "",
      },
      date: "22 Mar 2026",
    },
    {
      audioSlug: "29-3-26.mp3",
      es: {
        title: "En clave de fe 29 de marzo",
        description: "",
      },
      en: {
        title: "En clave de fe March 29",
        description: "",
      },
      date: "29 Mar 2026",
    },
    {
      audioSlug: "5-4-26.mp3",
      es: {
        title: "En clave de fe 5 de abril",
        description: "",
      },
      en: {
        title: "En clave de fe April 5",
        description: "",
      },
      date: "5 Apr 2026",
    },
    {
      audioSlug: "12-4-26.mp3",
      es: {
        title: "En clave de fe 12 de abril",
        description: "",
      },
      en: {
        title: "En clave de fe April 12",
        description: "",
      },
      date: "12 Apr 2026",
    },
    {
      audioSlug: "19-4-26.mp3",
      es: {
        title: "En clave de fe 19 de abril",
        description: "",
      },
      en: {
        title: "En clave de fe April 19",
        description: "",
      },
      date: "19 Apr 2026",
    },
    {
      audioSlug: "1-11-26.mp3",
      es: {
        title: "En clave de fe 1 de noviembre",
        description: "",
      },
      en: {
        title: "En clave de fe November 1",
        description: "",
      },
      date: "1 Nov 2026",
    },
    {
      audioSlug: "8-11-26.mp3",
      es: {
        title: "En clave de fe 8 de noviembre",
        description: "",
      },
      en: {
        title: "En clave de fe November 8",
        description: "",
      },
      date: "8 Nov 2026",
    },
    {
      audioSlug: "15-11-26.mp3",
      es: {
        title: "En clave de fe 15 de noviembre",
        description: "",
      },
      en: {
        title: "En clave de fe November 15",
        description: "",
      },
      date: "15 Nov 2026",
    },
    {
      audioSlug: "22-11-26.mp3",
      es: {
        title: "En clave de fe 22 de noviembre",
        description: "",
      },
      en: {
        title: "En clave de fe November 22",
        description: "",
      },
      date: "22 Nov 2026",
    },
  ]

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

  const getDocumentUrl = (slug: string) => {
    // Usa la misma API para obtener documentos desde Supabase
    return `/api/storage-image/${slug}`
  }

  const renderRadioCards = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {radioPrograms.map((program, index) => {
          const isPlaying = playingAudio === program.audioSlug
          return (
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
                  {/* Header con Play/Pause */}
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center backdrop-blur-sm relative">
                    <button
                      onClick={() => toggleAudio(program.audioSlug)}
                      className="group/btn relative overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:scale-110"
                    >
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/80 via-primary/60 to-primary/40" />
                      <div className="relative rounded-full backdrop-blur-2xl bg-primary/90 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
                        {isPlaying ? (
                          <Pause className="h-10 w-10 text-primary-foreground" fill="currentColor" />
                        ) : (
                          <Play className="h-10 w-10 text-primary-foreground" fill="currentColor" />
                        )}
                      </div>
                    </button>
                    
                    {/* Botón descargar */}
                    <a
                      href={getAudioUrl(program.audioSlug)}
                      download={`${program[language].title}.mp3`}
                      className="absolute top-4 right-4 group/btn relative overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:scale-110"
                    >
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 via-white/40 to-white/30" />
                      <div className="relative rounded-full backdrop-blur-2xl bg-white/30 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
                        <Download className="h-5 w-5 text-foreground" />
                      </div>
                    </a>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground/80 mb-2 tracking-wide">{program.date}</p>
                    <h3 className="text-xl font-semibold text-foreground mb-3 tracking-tight">{program[language].title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2 leading-relaxed text-sm">{program[language].description}</p>
                    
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
                          <div 
                            className="absolute inset-y-0 left-0 bg-white/30 transition-all duration-300"
                            style={{ width: `${audioBuffered[program.audioSlug] || 0}%` }}
                          />
                          <div 
                            className="absolute inset-y-0 left-0 bg-primary transition-all duration-100"
                            style={{ 
                              width: `${audioDuration[program.audioSlug] 
                                ? ((audioProgress[program.audioSlug] || 0) / audioDuration[program.audioSlug]) * 100 
                                : 0}%` 
                            }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{formatTime(audioProgress[program.audioSlug] || 0)}</span>
                          <span>{formatTime(audioDuration[program.audioSlug] || 0)}</span>
                        </div>
                      </div>
                    )}
                    
                    {/* Loading indicator */}
                    {audioLoading[program.audioSlug] && (
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-4">
                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <span>{language === 'es' ? 'Cargando...' : 'Loading...'}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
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
                    <a 
                      href={getDocumentUrl(item.slug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-full rounded-[15px] backdrop-blur-2xl bg-white/30 px-4 py-3 font-medium transition-all duration-300 hover:bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50 block text-center"
                    >
                      <div className="absolute inset-0 rounded-[15px] bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                      <div className="absolute inset-0 rounded-[15px] opacity-[0.02] mix-blend-overlay pointer-events-none"
                        style={{
                          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
                        }}
                      />
                      <span className="relative z-10 text-foreground font-semibold">
                        {language === 'es' ? 'Ver Publicación' : 'View Publication'}
                      </span>
                    </a>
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
            <TabsTrigger value="vida-cristiana" className="rounded-xl text-xs md:text-sm px-2 md:px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <span className="line-clamp-1">{t.documents.vida_cristiana}</span>
            </TabsTrigger>
            <TabsTrigger value="programa-radio" className="rounded-xl text-xs md:text-sm px-2 md:px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <span className="line-clamp-1">{t.documents.programa_radio}</span>
            </TabsTrigger>
            <TabsTrigger value="revista-lumen" className="rounded-xl text-xs md:text-sm px-2 md:px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <span className="line-clamp-1">{t.documents.revista_lumen}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="vida-cristiana" className="mt-6">
            {renderDocumentCards(vidaCristianaItems)}
          </TabsContent>

          <TabsContent value="programa-radio" className="mt-6">
            {renderRadioCards()}
          </TabsContent>

          <TabsContent value="revista-lumen" className="mt-6">
            {renderDocumentCards(revistaLumenItems)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
