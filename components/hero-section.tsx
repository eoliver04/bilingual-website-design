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
          <Image
            src="/cathedral.jpg"
            alt="Catedral San Eugenio"
           
            fill
            className="object-cover opacity-90"
            priority
          />
        </div>
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/60" />
        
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

      <div className="relative container mx-auto px-4 py-24 md:py-40">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-6 animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-2 text-balance drop-shadow-sm">
              {t.hero.title}
            </h2>
            <p className="text-2xl text-primary font-semibold drop-shadow-sm">{t.hero.subtitle}</p>
          </div>

          <p className="text-lg text-muted-foreground mb-8 text-balance leading-relaxed drop-shadow-sm">
            {t.hero.description}
          </p>

          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
            {t.hero.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
