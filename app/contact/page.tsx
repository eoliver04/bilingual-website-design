"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LanguageProvider, useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

function ContactContent() {
  const { language } = useLanguage()
  const t = translations[language]
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* iOS-style background mesh */}
      <div className="absolute inset-0 -z-10 opacity-25">
        <div className="absolute top-[10%] right-[15%] w-[500px] h-[500px] bg-gradient-to-br from-secondary/20 to-transparent rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s', animationDuration: '13s' }} />
        <div className="absolute bottom-[20%] left-[10%] w-[450px] h-[450px] bg-gradient-to-tr from-primary/15 to-transparent rounded-full blur-[95px] animate-float" style={{ animationDelay: '3s', animationDuration: '10s' }} />
      </div>

      <div className="bg-gradient-to-br from-primary/10 to-background py-12 relative">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 tracking-tight">{t.contact.title}</h1>
          <p className="text-lg text-muted-foreground/90">
            {language === "es" ? "Ponte en contacto con nosotros" : "Get in touch with us"}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Contact Form - iOS Glass Style */}
          <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500">
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
            <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-8 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
              <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
              <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                }}
              />
              
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">
                  {language === "es" ? "Envíanos un mensaje" : "Send us a message"}
                </h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground/90 mb-2">{t.contact.name}</label>
                    <input
                      type="text"
                      placeholder={t.contact.name}
                      className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/90 mb-2">{t.contact.email}</label>
                    <input
                      type="email"
                      placeholder={t.contact.email}
                      className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/90 mb-2">{t.contact.message}</label>
                    <textarea
                      placeholder={t.contact.message}
                      rows={5}
                      className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <Button className="w-full bg-primary/90 hover:bg-primary backdrop-blur-sm text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] rounded-2xl py-6">
                    {t.contact.send}
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Info Cards */}
          <div className="space-y-6">
            {/* Diocesan Office Card */}
            <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-8 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-primary mb-4 tracking-tight">
                    {language === "es" ? "Oficina Diocesana" : "Diocesan Office"}
                  </h3>
                  <div className="space-y-3 text-muted-foreground/90">
                    <p>Calle Principal 100</p>
                    <p>Ciego de Ávila, Cuba</p>
                    <p>CP 65100</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details Card */}
            <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-8 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-primary mb-4 tracking-tight">
                    {language === "es" ? "Datos de Contacto" : "Contact Details"}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground/80">Teléfono / Phone</p>
                      <p className="font-semibold text-foreground">+53 33 20-1234</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground/80">Email</p>
                      <p className="font-semibold text-foreground">info@diocesisciegoavila.cu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours Card with subtle accent */}
            <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-primary/60 via-primary/40 to-primary/20" />
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-primary/15 via-background/50 to-background/30 p-8 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-primary/15 via-white/5 to-transparent opacity-80" />
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-primary mb-4 tracking-tight">
                    {language === "es" ? "Horario de Atención" : "Office Hours"}
                  </h3>
                  <div className="space-y-2 text-sm text-foreground">
                    <p>{language === "es" ? "Lunes a Viernes" : "Monday to Friday"}</p>
                    <p className="font-semibold">8:00 AM - 5:00 PM</p>
                    <p className="text-xs text-muted-foreground/80 mt-2">
                      {language === "es" ? "Cerrado en días feriados" : "Closed on holidays"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function ContactPage() {
  return (
    <LanguageProvider>
      <Header />
      <ContactContent />
      <Footer />
    </LanguageProvider>
  )
}
