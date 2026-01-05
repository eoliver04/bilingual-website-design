"use client";

import { useLanguage } from "@/contexts/language-context";
import { translations } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/language-switcher";
import Link from "next/link";
import Image from "next/image";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { useState } from "react";

export function Header() {
  const { language } = useLanguage();
  const t = translations[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* iOS-style liquid glass background with border */}
      <div className="relative overflow-hidden">
        {/* Border gradient wrapper */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/20 to-white/30" />

        {/* Main glass container */}
        <div className="relative backdrop-blur-3xl bg-gradient-to-br from-background/60 via-background/40 to-background/50 border-b border-white/40 shadow-[0_12px_48px_rgba(0,0,0,0.18)]">
          {/* Inner glow layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-70" />

          {/* Noise texture for realism */}
          <div
            className="absolute inset-0 opacity-[0.025] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
            }}
          />

          <div className="container mx-auto px-4 py-4 relative z-10">
            <div className="flex items-center justify-between">
              {/* Logo/Title with glass effect */}
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.15)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_6px_24px_rgba(0,0,0,0.2)] overflow-hidden">
                    <Image
                      src="/escudo.png"
                      alt="Logo Diócesis"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-primary tracking-tight transition-colors duration-300 group-hover:text-primary/80">
                    Diócesis de Ciego de Ávila
                  </h1>
                  <p className="text-xs text-muted-foreground/90">
                    San Eugenio de la Palma
                  </p>
                </div>
              </Link>

              {/* Navigation with glass buttons */}
              <nav className="hidden md:flex items-center gap-2">
                <Link
                  href="/"
                  className="group relative px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.1)]" />
                  <div className="absolute inset-0 rounded-2xl backdrop-blur-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/40" />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="relative z-10 group-hover:text-primary transition-colors font-medium">
                    {t.nav.home}
                  </span>
                </Link>
                <Link
                  href="/news"
                  className="group relative px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.1)]" />
                  <div className="absolute inset-0 rounded-2xl backdrop-blur-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/40" />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="relative z-10 group-hover:text-primary transition-colors font-medium">
                    {t.nav.news}
                  </span>
                </Link>
                {/* <Link
                  href="/events"
                  className="group relative px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.1)]" />
                  <div className="absolute inset-0 rounded-2xl backdrop-blur-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/40" />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="relative z-10 group-hover:text-primary transition-colors font-medium">
                    {t.nav.events}
                  </span>
                </Link> */}
                <Link
                  href="/parishes"
                  className="group relative px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.1)]" />
                  <div className="absolute inset-0 rounded-2xl backdrop-blur-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/40" />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="relative z-10 group-hover:text-primary transition-colors font-medium">
                    {t.nav.parishes}
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="group relative px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.1)]" />
                  <div className="absolute inset-0 rounded-2xl backdrop-blur-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/40" />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="relative z-10 group-hover:text-primary transition-colors font-medium">
                    {t.nav.contact}
                  </span>
                </Link>
                <Link
                  href="/documents"
                  className="group relative px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.1)]" />
                  <div className="absolute inset-0 rounded-2xl backdrop-blur-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/40" />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="relative z-10 group-hover:text-primary transition-colors font-medium">
                    {t.nav.document}
                  </span>
                </Link>
              </nav>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden relative p-2 rounded-xl backdrop-blur-xl bg-white/20 border border-white/40 hover:bg-white/30 transition-all duration-300"
                aria-label="Toggle menu"
              >
                <HamburgerMenuIcon className="w-6 h-6 text-foreground" />
              </button>

              {/* Language Switcher - Desktop */}
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu with Liquid Glass */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 top-[72px]"
          onClick={() => setMobileMenuOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Menu Panel */}
          <div className="relative m-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative overflow-hidden rounded-[28px] p-[2px]">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />

              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/90 via-background/80 to-background/70 shadow-[0_12px_48px_rgba(0,0,0,0.3)] border border-white/40">
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                <div
                  className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />

                <nav className="relative z-10 p-4 space-y-2">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {t.nav.home}
                  </Link>
                  <Link
                    href="/news"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {t.nav.news}
                  </Link>
                  <Link
                    href="/events"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {t.nav.events}
                  </Link>
                  <Link
                    href="/parishes"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {t.nav.parishes}
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {t.nav.contact}
                  </Link>
                  <Link
                    href="/documents"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {t.nav.document}
                  </Link>

                  {/* Language Switcher in Mobile Menu */}
                  <div className="pt-4 border-t border-white/20 mt-4">
                    <LanguageSwitcher />
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
