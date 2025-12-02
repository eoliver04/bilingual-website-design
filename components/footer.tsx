"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import Link from "next/link"

export function Footer() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">San Eugenio de la Palma</h3>
            <p className="text-background/80 text-sm leading-relaxed">
              {language === "es"
                ? "Diócesis de Ciego de Ávila, dedicada al servicio pastoral y espiritual de nuestra comunidad."
                : "Diocese of Ciego de Ávila, dedicated to the pastoral and spiritual service of our community."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{language === "es" ? "Enlaces Rápidos" : "Quick Links"}</h4>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block hover:text-background/60 transition-colors">
                {t.nav.home}
              </Link>
              <Link href="/news" className="block hover:text-background/60 transition-colors">
                {t.nav.news}
              </Link>
              <Link href="/parishes" className="block hover:text-background/60 transition-colors">
                {t.nav.parishes}
              </Link>
              <Link href="/contact" className="block hover:text-background/60 transition-colors">
                {t.nav.contact}
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{language === "es" ? "Contacto" : "Contact"}</h4>
            <div className="text-sm text-background/80 space-y-2">
              <p>{t.footer.address}</p>
              <p>Email: info@diocesisciegoavila.cu</p>
              <p>Tel: +53 33 20-1234</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-sm text-background/70">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
