"use client"

import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

const parishes = [
  {
    id: 1,
    name: "San Eugenio",
    es: { description: "Catedral Metropolitana" },
    en: { description: "Metropolitan Cathedral" },
    address: "Calle Principal 100",
    phone: "+53 33 20-1234",
  },
  {
    id: 2,
    name: "Nuestra Señora de la Caridad",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Avenida José Martí 250",
    phone: "+53 33 20-5678",
  },
  {
    id: 3,
    name: "Cristo Redentor",
    es: { description: "Iglesia de Barrio" },
    en: { description: "Neighborhood Church" },
    address: "Calle López Penha 75",
    phone: "+53 33 20-9012",
  },
  {
    id: 4,
    name: "San Juan Bautista",
    es: { description: "Iglesia Histórica" },
    en: { description: "Historic Church" },
    address: "Plaza Central 1",
    phone: "+53 33 20-3456",
  },
]

export function ParishesSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t.parishes.title}</h2>
          <p className="text-muted-foreground">Nuestras comunidades parroquiales / Our parish communities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {parishes.map((parish) => (
            <Card key={parish.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-primary mb-1">{parish.name}</h3>
                <p className="text-sm text-muted-foreground">{parish[language].description}</p>
              </div>

              <div className="space-y-2 text-sm mb-4 pb-4 border-b border-border">
                <div>
                  <p className="font-semibold text-foreground">{t.parishes.address}</p>
                  <p className="text-muted-foreground">{parish.address}</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t.parishes.phone}</p>
                  <p className="text-muted-foreground">{parish.phone}</p>
                </div>
              </div>

              <Link href={`/parishes/${parish.id}`}>
                <Button className="w-full bg-primary hover:bg-primary/90">Ver Detalles / View Details</Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
