"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { NewsSection } from "@/components/news-section"
import { EventsSection } from "@/components/events-section"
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
        <NewsSection />
        <EventsSection />
        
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
