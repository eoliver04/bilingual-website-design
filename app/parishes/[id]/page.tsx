"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { useParams } from "next/navigation"

const parishDetails = {
  1: {
    name: "San Eugenio",
    es: { description: "Catedral Metropolitana - Corazón de la diócesis" },
    en: { description: "Metropolitan Cathedral - Heart of the diocese" },
    address: "Calle Principal 100, Ciego de Ávila",
    phone: "+53 33 20-1234",
    massSchedules: [
      { day: "Viernes / Friday", time: "06:00 PM" },
      { day: "Sábado / Saturday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "10:00 AM" },
      { day: "Domingo / Sunday", time: "06:00 PM" },
    ],
    otherServices: [
      { service: "Confesiones / Confessions", time: "Sábados 3-5 PM / Saturdays 3-5 PM" },
      { service: "Rosario / Rosary", time: "Diarios 5:30 PM / Daily 5:30 PM" },
    ],
  },
  2: {
    name: "Nuestra Señora de la Caridad",
    es: { description: "Iglesia Parroquial dedicada a la Virgen" },
    en: { description: "Parish Church dedicated to the Virgin" },
    address: "Avenida José Martí 250, Ciego de Ávila",
    phone: "+53 33 20-5678",
    massSchedules: [
      { day: "Miércoles / Wednesday", time: "06:00 PM" },
      { day: "Jueves / Thursday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "08:00 AM" },
    ],
    otherServices: [
      { service: "Grupo de Oración / Prayer Group", time: "Martes 7:00 PM / Tuesdays 7:00 PM" },
      { service: "Catequesis / Catechism", time: "Sábados 4:00 PM / Saturdays 4:00 PM" },
    ],
  },
  3: {
    name: "Cristo Redentor",
    es: { description: "Iglesia de Barrio - Comunidad vibrante" },
    en: { description: "Neighborhood Church - Vibrant community" },
    address: "Calle López Penha 75, Ciego de Ávila",
    phone: "+53 33 20-9012",
    massSchedules: [
      { day: "Martes / Tuesday", time: "06:00 PM" },
      { day: "Viernes / Friday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "09:00 AM" },
    ],
    otherServices: [
      { service: "Grupos Comunitarios / Community Groups", time: "Miércoles 6:00 PM / Wednesdays 6:00 PM" },
    ],
  },
  4: {
    name: "San Juan Bautista",
    es: { description: "Iglesia Histórica - Patrimonio diocesano" },
    en: { description: "Historic Church - Diocesan heritage" },
    address: "Plaza Central 1, Ciego de Ávila",
    phone: "+53 33 20-3456",
    massSchedules: [
      { day: "Jueves / Thursday", time: "06:00 PM" },
      { day: "Domingo / Sunday", time: "11:00 AM" },
    ],
    otherServices: [{ service: "Visitas Guiadas / Guided Tours", time: "Sábados 10:00 AM / Saturdays 10:00 AM" }],
  },
}

export default function ParishPage() {
  const { language } = useLanguage()
  const t = translations[language]
  const params = useParams()
  const parishId = Number.parseInt(params.id as string)
  const parish = parishDetails[parishId as keyof typeof parishDetails]

  if (!parish) {
    return (
      <>
        <Header />
        <main className="container mx-auto px-4 py-12">
          <p className="text-center text-muted-foreground">Parroquia no encontrada / Parish not found</p>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="bg-gradient-to-br from-primary/10 to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">{parish.name}</h1>
            <p className="text-lg text-muted-foreground">{parish[language].description}</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Contact Info */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">{t.parishes.parishContact}</h2>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-foreground mb-1">{t.parishes.address}</p>
                  <p className="text-muted-foreground">{parish.address}</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">{t.parishes.phone}</p>
                  <p className="text-muted-foreground">{parish.phone}</p>
                </div>
              </div>
            </Card>

            {/* Image Placeholder */}
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg h-64 md:h-auto flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⛪</span>
                </div>
                <p className="text-muted-foreground">Iglesia / Church</p>
              </div>
            </div>
          </div>

          {/* Mass Schedules */}
          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.parishes.massSchedules}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">
                      {language === "es" ? "Día / Day" : "Day / Día"}
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">{t.parishes.schedule}</th>
                  </tr>
                </thead>
                <tbody>
                  {parish.massSchedules.map((schedule, index) => (
                    <tr key={index} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-muted-foreground">{schedule.day}</td>
                      <td className="py-3 px-4 text-foreground font-medium">{schedule.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Other Services */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.parishes.otherServices}</h2>
            <div className="space-y-4">
              {parish.otherServices.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-start pb-4 border-b border-border/50 last:border-b-0"
                >
                  <div>
                    <p className="font-semibold text-foreground">{service.service}</p>
                    <p className="text-sm text-muted-foreground">{service.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
