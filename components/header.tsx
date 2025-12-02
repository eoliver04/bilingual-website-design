"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"
import Link from "next/link"
import { Cross2Icon } from "@radix-ui/react-icons"

export function Header() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Cross2Icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">San Eugenio</h1>
              <p className="text-xs text-muted-foreground">Diócesis Ciego de Ávila</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              {t.nav.home}
            </Link>
            <Link href="/news" className="text-sm font-medium hover:text-primary transition-colors">
              {t.nav.news}
            </Link>
            <Link href="/events" className="text-sm font-medium hover:text-primary transition-colors">
              {t.nav.events}
            </Link>
            <Link href="/parishes" className="text-sm font-medium hover:text-primary transition-colors">
              {t.nav.parishes}
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              {t.nav.contact}
            </Link>
          </nav>

          {/* Language Switcher */}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}
