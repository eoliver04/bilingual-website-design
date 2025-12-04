"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex gap-2 items-center">
      <Button
        variant={language === "es" ? "default" : "outline"}
        size="sm"
        onClick={() => setLanguage("es")}
        className={`min-w-12 transition-all duration-300 ${
          language === "es" 
            ? "bg-primary/90 hover:bg-primary shadow-lg" 
            : "bg-white/5 hover:bg-white/10 backdrop-blur-sm border-white/20"
        }`}
      >
        ES
      </Button>
      <span className="text-muted-foreground/60">/</span>
      <Button
        variant={language === "en" ? "default" : "outline"}
        size="sm"
        onClick={() => setLanguage("en")}
        className={`min-w-12 transition-all duration-300 ${
          language === "en" 
            ? "bg-primary/90 hover:bg-primary shadow-lg" 
            : "bg-white/5 hover:bg-white/10 backdrop-blur-sm border-white/20"
        }`}
      >
        EN
      </Button>
    </div>
  )
}
