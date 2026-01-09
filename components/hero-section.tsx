"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        {/* Cathedral background image */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
          <img
            src="/inicioFoto.jpg"
            alt="Catedral San Eugenio"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ objectPosition: 'center 40%' }}
          />
        </div>
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background/50" />
        
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="1200" height="600" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-left md:text-left">
          <div className="animate-fadeInUp mt-8 md:mt-16">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 text-balance tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
              {t.hero.title}
            </h2>
            <p className="text-2xl md:text-3xl text-white font-semibold tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
              {t.hero.subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
