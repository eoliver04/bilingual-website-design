"use client";

import { useLanguage } from "@/contexts/language-context";
import { translations } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const parishes = [
  {
    id: 1,
    name: "Parroquia San Eugenio de la Palma",
    image: "/cathedral.jpg",
    es: { description: "Catedral" },
    en: { description: "Metropolitan" },
    address: "Independencia # 3, (Oeste). Apdo. 5",
    phone: "33222372",
    personInCharge: "P. Dariusz Józef Chalupczynski (Cura Encargado / Parish Priest in Charge)",
  },
  {
    id: 2,
    name: "Parroquia Nuestra Señora de la Candelaria(Morón)",
    image: "/Moron.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Calle Martí 16 e/ Gonzalo Marín y Pedro Medina",
    phone: "33503634",
    personInCharge: "Fray P. Sylwestre Marek Wydra, SVD.",
  },
  {
    id: 3,
    name: "Parroquia de San José Obrero (Arroyo Blanco y Jatibonico)",
    image: "/jatibonico.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Céspedes # 80 e/ Maceo y Cisneros",
    phone: "41883387",
    personInCharge: "P. Artur Józef Kozik",
  },
  {
    id: 4,
    name: "Parroquia Nuestra Señora del Carmen (Gaspar)",
    image: "/gaspar.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Calle Paseo, No. 44, e/ Segunda y Tercera, Gaspar.",
    phone: "33 435120",
    personInCharge: "José Manuel García Sardiñas (Administrador Parroquial / Parish Administrator)",
  },
  {
    id: 5,
    name: "Parroquia Nuestra Señora de la Merced (Violeta)",
    image: "/Violeta.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "",
    phone: "(33) 622415/ (33) 622766",
    personInCharge: "P. Peter Warui Gachoka, AJ",
  },
  {
    id: 6,
    name: "Zona Pastoral San José (Majagua)",
    image: "/placeholder.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Antonio Maceo #64 e/ Paseo Martí y Justo Sánchez.",
    phone: "(33) 399105",
    personInCharge: "Rvdo. Jorge Krosvy González",
  },
  {
    id: 7,
    name: "Parroquia Nuestra Señora de la Caridad (Pina)",
    image: "/Pina.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Cándido González # 46",
    phone: "63866824",
    personInCharge: "Fray P. Sylwestre Marek Wydra, SVD. (Administrador Parroquial / Parish Administrator)",
  },
  {
    id: 8,
    name: "Zona Pastoral Sagrado Corazón (Venezuela)",
    image: "/placeholder.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Ave. José Martí # 39",
    phone: "33492315 / 5017 2480",
    personInCharge: "José Manuel García Sardiñas (Administrador Parroquial / Parish Administrator)",
  },
  {
    id: 9,
    name: "Parroquia Inmaculada Concepción (Chambas)",
    image: "/Chambas.jpg",
    es: { description: "Iglesia Parroquial" },
    en: { description: "Parish Church" },
    address: "Agramonte # 25 e/ Las Palmas y Jesús Espinosa.",
    phone: "53422125",
    personInCharge: "Fray José Alberto Escobar Marín, OSA. (Administrador Parroquial / Parish Administrator)",
  }
];

export function ParishesSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-background via-background to-accent/5">
      {/* iOS-style background mesh */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-[15%] right-[20%] w-[420px] h-[420px] bg-gradient-to-br from-secondary/25 to-transparent rounded-full blur-[90px] animate-float" style={{ animationDelay: '2s', animationDuration: '11s' }} />
        <div className="absolute bottom-[25%] left-[10%] w-[480px] h-[480px] bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-[95px] animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
            {t.parishes.title}
          </h2>
          <p className="text-lg text-muted-foreground/90">
            Nuestras comunidades parroquiales / Our parish communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {parishes.map((parish) => (
            <div
              key={parish.id}
              className="group relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]"
            >
              {/* iOS-style border gradient */}
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
              
              {/* Main glass card */}
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-6 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                {/* Subtle inner glow */}
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                
                {/* Noise texture */}
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />

                <div className="relative z-10">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-primary mb-1 tracking-tight">
                      {parish.name}
                    </h3>
                    <p className="text-sm text-muted-foreground/80">
                      {parish[language].description}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm mb-4 pb-4 border-b border-white/10">
                    <div className="p-2 rounded-xl hover:bg-white/5 transition-colors -mx-2">
                      <p className="font-medium text-foreground/90 mb-1 text-xs tracking-wide uppercase">
                        {t.parishes.address}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">{parish.address}</p>
                    </div>
                    <div className="p-2 rounded-xl hover:bg-white/5 transition-colors -mx-2">
                      <p className="font-medium text-foreground/90 mb-1 text-xs tracking-wide uppercase">
                        {t.parishes.phone}
                      </p>
                      <p className="text-muted-foreground">{parish.phone}</p>
                    </div>
                    <div className="p-2 rounded-xl hover:bg-white/5 transition-colors -mx-2">
                      <p className="font-medium text-foreground/90 mb-1 text-xs tracking-wide uppercase">
                        {t.parishes.personInCharge}
                      </p>
                      <p className="text-muted-foreground">{parish.personInCharge}</p>
                    </div>
                  </div>

                  <Link href={`/parishes/${parish.id}`}>
                    <div className="group/btn relative overflow-hidden rounded-2xl p-[1px] transition-all duration-300 hover:scale-[1.02]">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 via-white/40 to-white/30" />
                      <button className="relative w-full rounded-[15px] backdrop-blur-2xl bg-white/30 px-4 py-3 font-medium transition-all duration-300 hover:bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50">
                        <div className="absolute inset-0 rounded-[15px] bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-60" />
                        <div className="absolute inset-0 rounded-[15px] opacity-[0.02] mix-blend-overlay pointer-events-none"
                          style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`}}
                        />
                        <span className="relative z-10 text-foreground font-semibold">Ver Detalles / View Details</span>
                      </button>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
