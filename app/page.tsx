"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { NewsPreview } from "@/components/news-section"
import { EventsCalendar } from "@/components/events-calendar"
import { useLanguage } from "@/contexts/language-context"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  const { language } = useLanguage()

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        
        {/* History Section */}
        <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
          {/* iOS-style animated background mesh */}
          <div className="absolute inset-0 -z-10 opacity-30">
            <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-gradient-to-br from-primary/25 to-transparent rounded-full blur-[100px] animate-float" style={{ animationDelay: '0s', animationDuration: '15s' }} />
            <div className="absolute bottom-[25%] left-[15%] w-[450px] h-[450px] bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-[90px] animate-float" style={{ animationDelay: '2s', animationDuration: '13s' }} />
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto">
              <Link href="/history" className="block">
                <div className="group relative overflow-hidden rounded-[32px] p-[2px] transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                  <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/70 via-white/50 to-white/40 group-hover:from-white/80 group-hover:via-white/60 group-hover:to-white/50 transition-all duration-500" />
                  
                  <div className="relative rounded-[30px] backdrop-blur-3xl bg-gradient-to-br from-background/80 via-background/70 to-background/60 overflow-hidden shadow-[0_16px_56px_rgba(0,0,0,0.2)] border border-white/40">
                    {/* Lava lamp animated blobs */}
                    <div className="absolute top-4 right-4 w-32 h-32 bg-primary/50 blur-[80px] animate-lava rounded-full" style={{ animationDelay: '0s', animationDuration: '6s' }} />
                    <div className="absolute bottom-4 left-4 w-32 h-32 bg-secondary/50 blur-[80px] animate-lava rounded-full" style={{ animationDelay: '2s', animationDuration: '7s' }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-accent/40 blur-[90px] animate-lava rounded-full" style={{ animationDelay: '3s', animationDuration: '8s' }} />
                    
                    {/* Glass overlay */}
                    <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-white/20 via-white/5 to-transparent opacity-80" />
                    
                    {/* Noise texture */}
                    <div className="absolute inset-0 rounded-[30px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                      }}
                    />

                    {/* Hover shimmer effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>

                    <div className="relative z-10 p-10 md:p-14">
                      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-white/40 to-white/20 flex items-center justify-center backdrop-blur-xl border-2 border-white/50 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                            <span className="text-5xl md:text-6xl">📜</span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center md:text-left">
                          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors duration-300">
                            {language === "es" ? "Historia de la Diócesis" : "History of the Diocese"}
                          </h2>
                          <p className="text-lg md:text-xl text-muted-foreground/90 leading-relaxed mb-6">
                            {language === "es"
                              ? "Descubre el legado de fe y servicio que ha marcado nuestra diócesis desde su fundación en 1996. Un viaje a través del tiempo por la historia católica en Ciego de Ávila."
                              : "Discover the legacy of faith and service that has marked our diocese since its foundation in 1996. A journey through time through the Catholic history in Ciego de Ávila."}
                          </p>
                          
                          {/* Call to action */}
                          <div className="inline-flex items-center gap-2 text-primary font-semibold text-lg group-hover:gap-4 transition-all duration-300">
                            <span>{language === "es" ? "Conocer más" : "Learn more"}</span>
                            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Últimas noticias (se leen de Supabase) */}
        <section className="py-16 md:py-24">
          <NewsPreview />
        </section>

        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4">
            <EventsCalendar />
          </div>
        </section>
        
        {/* Parishes Reference Section */}
        <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/5">
          {/* iOS-style background mesh */}
          <div className="absolute inset-0 -z-10 opacity-30">
            <div className="absolute top-[20%] left-[15%] w-[450px] h-[450px] bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-[90px] animate-float" style={{ animationDelay: '1s', animationDuration: '12s' }} />
            <div className="absolute bottom-[15%] right-[10%] w-[500px] h-[500px] bg-gradient-to-tr from-secondary/25 to-transparent rounded-full blur-[95px] animate-float" style={{ animationDelay: '3s' }} />
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto text-center">
              {/* Glass card for parishes reference */}
              <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500">
                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
                
                <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-12 md:p-16 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                  <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                  <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center backdrop-blur-xl border border-white/40 shadow-xl">
                      <span className="text-4xl">⛪</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                      {language === "es" ? "Nuestras Parroquias" : "Our Parishes"}
                    </h2>
                    
                    <p className="text-lg text-muted-foreground/90 mb-8 leading-relaxed">
                      {language === "es"
                        ? "Descubre las 9 parroquias que conforman nuestra diócesis. Cada una con su propia historia, comunidad y servicios dedicados al servicio pastoral."
                        : "Discover the 9 parishes that make up our diocese. Each with its own history, community and services dedicated to pastoral service."}
                    </p>

                    <Link href="/parishes">
                      <div className="group/btn relative overflow-hidden rounded-2xl p-[1px] transition-all duration-300 hover:scale-[1.02] inline-block">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/30" />
                        <button className="relative rounded-[15px] backdrop-blur-2xl bg-white/30 px-8 py-4 font-semibold text-base transition-all duration-300 hover:bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
                          <div className="absolute inset-0 rounded-[15px] bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                          <div className="absolute inset-0 rounded-[15px] opacity-[0.02] mix-blend-overlay pointer-events-none"
                            style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`}}
                          />
                          <span className="relative z-10 text-foreground">
                            {language === "es" ? "Ver Todas las Parroquias" : "View All Parishes"}
                          </span>
                        </button>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
