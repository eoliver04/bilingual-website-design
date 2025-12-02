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
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">{t.contact.title}</h1>
          <p className="text-lg text-muted-foreground">
            {language === "es" ? "Ponte en contacto con nosotros" : "Get in touch with us"}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">
              {language === "es" ? "Envíanos un mensaje" : "Send us a message"}
            </h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">{t.contact.name}</label>
                <input
                  type="text"
                  placeholder={t.contact.name}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">{t.contact.email}</label>
                <input
                  type="email"
                  placeholder={t.contact.email}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">{t.contact.message}</label>
                <textarea
                  placeholder={t.contact.message}
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {t.contact.send}
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-8">
              <h3 className="text-lg font-semibold text-primary mb-4">
                {language === "es" ? "Oficina Diocesana" : "Diocesan Office"}
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <p>Calle Principal 100</p>
                <p>Ciego de Ávila, Cuba</p>
                <p>CP 65100</p>
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-lg font-semibold text-primary mb-4">
                {language === "es" ? "Datos de Contacto" : "Contact Details"}
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Teléfono / Phone</p>
                  <p className="font-semibold text-foreground">+53 33 20-1234</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold text-foreground">info@diocesisciegoavila.cu</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-primary/10">
              <h3 className="text-lg font-semibold text-primary mb-4">
                {language === "es" ? "Horario de Atención" : "Office Hours"}
              </h3>
              <div className="space-y-2 text-sm text-foreground">
                <p>{language === "es" ? "Lunes a Viernes" : "Monday to Friday"}</p>
                <p>8:00 AM - 5:00 PM</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {language === "es" ? "Cerrado en días feriados" : "Closed on holidays"}
                </p>
              </div>
            </Card>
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
