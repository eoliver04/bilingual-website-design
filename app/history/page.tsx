"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/contexts/language-context";
import { useState } from "react";
import { ChevronDownIcon } from "@radix-ui/react-icons";

export default function HistoryPage() {
  const { language } = useLanguage();
  const [openBishop, setOpenBishop] = useState<number | null>(null);
  const [showPatronModal, setShowPatronModal] = useState(false);

  const historyContent = {
    es: {
      title: "Historia de la Diócesis",
      subtitle: "Sucesión Episcopal: Un legado de fe y servicio",
      mainTitle: "Sucesión Episcopal: Diócesis de Ciego de Ávila",
      bishops: [
        {
          id: 1,
          name: "Mons. Adolfo Casildo de la Caridad Rodríguez Herrera",
          image: "/M Adolfo.webp",
          role: "Ordinario de Camagüey (Signo de Continuidad)",
          period: "1963 - 1996",
          highlights: [
            "10/09/1963: Nombrado Obispo Titular de Camagüey",
            "04/08/1963: Ordenó al futuro 1er obispo (Mario Mestril)",
            "05/08/1989: Ordenó al futuro 2do obispo (Juan Gabriel Díaz)",
            "30/12/1989: Bendición del templo de Guayacanes",
            "09/02/1992: Consagración episcopal de Mario Mestril",
            "28/04/1996: Entrega la sede tras elevación a Diócesis",
          ],
        },
        {
          id: 2,
          name: "Mons. Mario Eusebio Mestril Vega",
          image: "/Mario.JPG",
          role: "Primer Obispo de Ciego de Ávila",
          period: "1996 - 2017",
          birth: "Nacido en Nuevitas (06/03/1940)",
          appointment: "02/02/1996 por Juan Pablo II",
          possession: "28/04/1996",
          mission: "Establecer estructuras canónicas diocesanas",
          highlights: [
            "15/03/1997: Llegada del Instituto del Verbo Encarnado (Chambas)",
            "03/01/1999: Primera Celebración Ecuménica",
            "07/09/1999: Primera procesión pública de la Virgen de la Caridad",
            "01/02/2014: Creación de la Casa Diocesana",
            "2017: Erección de 3 parroquias (Violeta, Gaspar y Pina)",
            "30/09/2017: Entrega de sede",
          ],
        },
        {
          id: 3,
          name: "Mons. Juan Gabriel Díaz Ruiz",
          image: "/Juanin.JPG",
          role: "Segundo Obispo de Ciego de Ávila",
          period: "2017 - 2022",
          birth: "Nacido en Céspedes (14/11/1960)",
          background: "Vicario en Morón (1991) y misionero en Chambas (2002)",
          appointment: "08/07/2017",
          possession: "30/09/2017",
          highlights: [
            "06/03/2018: Llegada de la Orden de los Siervos de María a Morón",
            "07/04/2022: Nombrado Obispo de Matanzas",
            "14/05/2022: Sede vacante",
          ],
        },
        {
          id: 4,
          name: "Sede Vacante",
          role: "Administrador Diocesano",
          period: "2022 - Actualidad",
          administrator: "Rvdo. P. Dariusz Josef Chalupczynski",
          start: "14 de mayo de 2022",
          highlights: [],
        },
      ],
      patron: {
        name: "San Eugenio de la Palma",
        title: "Santo Patrono de la Diócesis",
        biography:
          "San Eugenio de la Palma es el patrono de la ciudad y la diócesis de Ciego de Ávila. La parroquia fue fundada en 1688 y puesta bajo la protección de San Eugenio, arzobispo de Toledo del siglo VII, reconocido por su profunda fe, vida de servicio y sabiduría teológica. Durante más de 300 años, el pueblo avileño ha mantenido viva su devoción, considerándolo parte esencial de su historia espiritual y cultural. Su fiesta se celebra el 15 de noviembre.",
        feast: "15 de noviembre",
        prayer: [
          "Oh Dios, tú solo eres Santo,",
          "y en tu bondad nos has llamado y elegido",
          "para que seamos santos como Tú eres Santo.",
          "",
          "Mira con benevolencia a tu amada Iglesia",
          "de esta Diócesis de Ciego de Ávila",
          "puesta bajo el patrocinio y la protección",
          "de tu Obispo San Eugenio.",
          "",
          "Guarda en la unidad nuestras comunidades",
          "en torno a su Obispo,",
          "cuida de nuestros sacerdotes,",
          "diáconos y religiosas.",
          "Bendice nuestros hogares,",
          "nuestros niños y jóvenes.",
          "Protege nuestras ciudades,",
          "y acrecienta el fruto de la tierra.",
          "",
          "Concédenos,",
          "por intercesión de nuestro santo Patrón,",
          "vocaciones al diaconado permanente,",
          "a la vida sacerdotal y religiosa.",
        ],
      },
    },
    en: {
      title: "History of the Diocese",
      subtitle: "Episcopal Succession: A legacy of faith and service",
      mainTitle: "Episcopal Succession: Diocese of Ciego de Ávila",
      bishops: [
        {
          id: 1,
          name: "Most Rev. Adolfo Casildo de la Caridad Rodríguez Herrera",
          image: "/M Adolfo.webp",
          role: "Ordinary of Camagüey (Sign of Continuity)",
          period: "1963 - 1996",
          highlights: [
            "10/09/1963: Appointed Titular Bishop of Camagüey",
            "04/08/1963: Ordained the future 1st bishop (Mario Mestril)",
            "05/08/1989: Ordained the future 2nd bishop (Juan Gabriel Díaz)",
            "30/12/1989: Blessing of the Guayacanes temple",
            "09/02/1992: Episcopal consecration of Mario Mestril",
            "28/04/1996: Transferred the see after elevation to Diocese",
          ],
        },
        {
          id: 2,
          name: "Most Rev. Mario Eusebio Mestril Vega",
          image: "/Mario.JPG",
          role: "First Bishop of Ciego de Ávila",
          period: "1996 - 2017",
          birth: "Born in Nuevitas (06/03/1940)",
          appointment: "02/02/1996 by John Paul II",
          possession: "04/28/1996",
          mission: "Establish canonical diocesan structures",
          highlights: [
            "15/03/1997: Arrival of the Institute of the Incarnate Word (Chambas)",
            "03/01/1999: First Ecumenical Celebration",
            "07/09/1999: First public procession of Our Lady of Charity",
            "01/02/2014: Creation of the Diocesan House",
            "2017: Erection of 3 parishes (Violeta, Gaspar and Pina)",
            "30/09/2017: Transfer of see",
          ],
        },
        {
          id: 3,
          name: "Most Rev. Juan Gabriel Díaz Ruiz",
          image: "/Juanin.JPG",
          role: "Second Bishop of Ciego de Ávila",
          period: "2017 - 2022",
          birth: "Born in Céspedes (14/11/1960)",
          background: "Vicar in Morón (1991) and missionary in Chambas (2002)",
          appointment: "08/07/2017",
          possession: "30/09/2017",
          highlights: [
            "06/03/2018: Arrival of the Order of the Servants of Mary in Morón",
            "07/04/2022: Appointed Bishop of Matanzas",
            "14/05/2022: See vacant",
          ],
        },
        {
          id: 4,
          name: "Vacant See",
          role: "Diocesan Administrator",
          period: "2022 - Present",
          administrator: "Rev. Fr. Dariusz Josef Chalupczynski",
          start: "May 14, 2022",
          highlights: [],
        },
      ],
      patron: {
        name: "Saint Eugene of the Palm",
        title: "Patron Saint of the Diocese",
        biography:
          "San Eugenio de la Palma is the patron saint of the city and diocese of Ciego de Ávila. The parish was founded in 1688 and dedicated to Saint Eugene, Archbishop of Toledo in the 7th century known for his deep faith, service to the Church, and theological wisdom. For over 300 years, the people of Ciego de Ávila have honored him as a key figure in their spiritual and cultural heritage. His feast day is celebrated on November 15.",
        feast: "November 15th",
        prayer: [
          "O God, you alone are Holy,",
          "",
          "and in your goodness you have called and chosen us",
          "",
          "to be holy as you are Holy.",
          "",
          "Look with kindness upon your beloved Church",
          "",
          "of this Diocese of Ciego de Ávila,",
          "",
          "placed under the patronage and protection",
          "",
          "of your Bishop, Saint Eugene.",
          "",
          "Keep our communities united",
          "",
          "around their Bishop;",
          "",
          "care for our priests,",
          "",
          "deacons, and religious.",
          "",
          "Bless our homes,",
          "",
          "our children and young people.",
          "",
          "Protect our cities,",
          "",
          "and increase the fruits of the earth.",
          "",
          "Grant us,",
          "",
          "through the intercession of our holy Patron,",
          "",
          "vocations to the permanent diaconate,",
          "",
          "to the priestly and religious life.",
          "",
          "Amen.",
        ],
      },
    },
  };

  const content = historyContent[language];

  return (
    <>
      <Header />
      <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        {/* iOS-style animated background mesh */}
        <div className="fixed inset-0 -z-10 overflow-hidden opacity-30">
          <div
            className="absolute top-[10%] right-[15%] w-[500px] h-[500px] bg-gradient-to-br from-primary/25 to-transparent rounded-full blur-[100px] animate-float"
            style={{ animationDelay: "1s", animationDuration: "12s" }}
          />
          <div
            className="absolute bottom-[20%] left-[10%] w-[550px] h-[550px] bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-[110px] animate-float"
            style={{ animationDelay: "3s", animationDuration: "10s" }}
          />
          <div
            className="absolute top-[50%] left-[50%] w-[450px] h-[450px] bg-gradient-to-bl from-accent/15 to-transparent rounded-full blur-[95px] animate-float"
            style={{ animationDelay: "2s", animationDuration: "14s" }}
          />
        </div>

        {/* Hero Section */}
        <div className="relative py-20 backdrop-blur-3xl">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/40" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center backdrop-blur-xl border border-white/40 shadow-xl">
                <span className="text-5xl">📜</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 tracking-tight">
                {content.title}
              </h1>
              <p className="text-xl text-muted-foreground/90 leading-relaxed">
                {content.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Mind Map Section */}
        <div className="container mx-auto px-4 py-16 relative">
          <div className="max-w-6xl mx-auto">
            {/* Central Title */}
            <div className="text-center mb-16">
              <div className="relative overflow-hidden rounded-[32px] p-[2px] inline-block">
                <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-primary/70 via-primary/50 to-secondary/40" />
                <div className="relative rounded-[30px] backdrop-blur-3xl bg-gradient-to-br from-primary/20 via-background/60 to-secondary/20 px-8 py-4 border border-white/40">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                    {content.mainTitle}
                  </h2>
                </div>
              </div>
            </div>

            {/* Mind Map Tree */}
            <div className="space-y-6">
              {content.bishops.map((bishop: any, index: number) => (
                <div
                  key={bishop.id}
                  className="relative"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`,
                  }}
                >
                  {/* Connection Line */}
                  {index > 0 && (
                    <div className="absolute -top-6 left-1/2 w-1 h-6 bg-gradient-to-b from-primary/40 to-transparent" />
                  )}

                  <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.01]">
                    <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />

                    <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/80 via-background/70 to-background/60 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                      {/* Lava lamp animated blobs */}
                      {bishop.id !== 4 && (
                        <>
                          <div
                            className="absolute top-4 right-4 w-28 h-28 bg-primary/40 blur-[70px] animate-lava rounded-full"
                            style={{
                              animationDelay: `${index * 0.5}s`,
                              animationDuration: "7s",
                            }}
                          />
                          <div
                            className="absolute bottom-4 left-4 w-28 h-28 bg-secondary/40 blur-[70px] animate-lava rounded-full"
                            style={{
                              animationDelay: `${index * 0.5 + 2}s`,
                              animationDuration: "8s",
                            }}
                          />
                        </>
                      )}

                      <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                      <div
                        className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                        }}
                      />

                      <button
                        onClick={() =>
                          setOpenBishop(
                            openBishop === bishop.id ? null : bishop.id
                          )
                        }
                        className="w-full text-left p-6 md:p-8 relative z-10 group"
                      >
                        <div className="flex items-start gap-4 md:gap-6">
                          {/* Icon Badge */}
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center backdrop-blur-xl border-2 border-white/50 shadow-xl group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                              {bishop.image ? (
                                <img
                                  src={bishop.image}
                                  alt={bishop.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-3xl md:text-4xl">
                                  {bishop.id === 4
                                    ? "⏳"
                                    : bishop.id === 1
                                    ? "⛪"
                                    : "👤"}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground group-hover:text-primary transition-colors mb-2 tracking-tight">
                                  {bishop.name}
                                </h3>
                                <p className="text-base md:text-lg text-muted-foreground/80 mb-3">
                                  {bishop.role}
                                </p>
                                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm md:text-base font-semibold">
                                  {bishop.period}
                                </div>
                              </div>
                              <ChevronDownIcon
                                className={`w-6 h-6 md:w-7 md:h-7 text-foreground/60 transition-transform duration-300 flex-shrink-0 mt-2 ${
                                  openBishop === bishop.id ? "rotate-180" : ""
                                }`}
                              />
                            </div>
                          </div>
                        </div>
                      </button>

                      {/* Expandable Content - Mind Map Branches */}
                      <div
                        className={`relative z-10 overflow-hidden transition-all duration-500 ${
                          openBishop === bishop.id
                            ? "max-h-[2000px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-6 md:px-8 pb-6 md:pb-8">
                          <div className="grid md:grid-cols-2 gap-6 mt-4">
                            {/* Left Column - Details */}
                            <div className="space-y-4">
                              {bishop.birth && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 to-primary/20" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">📍</span>
                                      <p className="text-muted-foreground/90 flex-1">
                                        {bishop.birth}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {bishop.appointment && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-secondary/40 to-secondary/20" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">📅</span>
                                      <div className="flex-1">
                                        <p className="font-semibold text-foreground mb-1">
                                          {language === "es"
                                            ? "Nombramiento"
                                            : "Appointment"}
                                        </p>
                                        <p className="text-muted-foreground/90">
                                          {bishop.appointment}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {bishop.possession && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/40 to-accent/20" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">✨</span>
                                      <div className="flex-1">
                                        <p className="font-semibold text-foreground mb-1">
                                          {language === "es"
                                            ? "Posesión"
                                            : "Possession"}
                                        </p>
                                        <p className="text-muted-foreground/90">
                                          {bishop.possession}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {bishop.mission && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/30" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">🎯</span>
                                      <div className="flex-1">
                                        <p className="font-semibold text-foreground mb-1">
                                          {language === "es"
                                            ? "Misión"
                                            : "Mission"}
                                        </p>
                                        <p className="text-muted-foreground/90">
                                          {bishop.mission}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {bishop.background && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 to-primary/20" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">📖</span>
                                      <div className="flex-1">
                                        <p className="font-semibold text-foreground mb-1">
                                          {language === "es"
                                            ? "Antecedentes"
                                            : "Background"}
                                        </p>
                                        <p className="text-muted-foreground/90">
                                          {bishop.background}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {bishop.administrator && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-secondary/40 to-secondary/20" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">👨‍💼</span>
                                      <div className="flex-1">
                                        <p className="font-semibold text-foreground mb-1">
                                          {language === "es"
                                            ? "Administrador"
                                            : "Administrator"}
                                        </p>
                                        <p className="text-muted-foreground/90">
                                          {bishop.administrator}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {bishop.start && (
                                <div className="relative overflow-hidden rounded-2xl p-[1px]">
                                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/40 to-accent/20" />
                                  <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-4 border border-white/30">
                                    <div className="flex items-start gap-3">
                                      <span className="text-2xl">🕐</span>
                                      <div className="flex-1">
                                        <p className="font-semibold text-foreground mb-1">
                                          {language === "es"
                                            ? "Inicio"
                                            : "Start"}
                                        </p>
                                        <p className="text-muted-foreground/90">
                                          {bishop.start}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Right Column - Highlights */}
                            {bishop.highlights.length > 0 && (
                              <div>
                                <h4 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                                  {language === "es"
                                    ? "Hitos Pastorales"
                                    : "Pastoral Milestones"}
                                </h4>
                                <div className="space-y-3">
                                  {bishop.highlights.map(
                                    (highlight: string, idx: number) => (
                                      <div
                                        key={idx}
                                        className="relative overflow-hidden rounded-2xl p-[1px]"
                                      >
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/50 to-white/20" />
                                        <div className="relative rounded-[15px] backdrop-blur-xl bg-background/50 p-3 border border-white/30">
                                          <div className="flex items-start gap-3">
                                            <span className="text-primary mt-1 font-bold">
                                              •
                                            </span>
                                            <span className="text-muted-foreground/90 flex-1 text-sm md:text-base">
                                              {highlight}
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Patron Saint Card */}
            <div className="mt-16">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-tight">
                  {content.patron.title}
                </h2>
              </div>

              <button
                onClick={() => setShowPatronModal(true)}
                className="w-full group"
                style={{ animation: "fadeInUp 0.6s ease-out 0.6s both" }}
              >
                <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.02]">
                  <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />

                  <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/90 via-background/80 to-background/70 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                    {/* Lava lamp animated blobs */}
                    <div
                      className="absolute top-4 right-4 w-32 h-32 bg-accent/40 blur-[70px] animate-lava rounded-full"
                      style={{ animationDelay: "0s", animationDuration: "8s" }}
                    />
                    <div
                      className="absolute bottom-4 left-4 w-32 h-32 bg-primary/40 blur-[70px] animate-lava rounded-full"
                      style={{ animationDelay: "2s", animationDuration: "9s" }}
                    />
                    <div
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 bg-secondary/30 blur-[80px] animate-lava rounded-full"
                      style={{ animationDelay: "4s", animationDuration: "10s" }}
                    />

                    <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                    <div
                      className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                      }}
                    />

                    <div className="relative z-10 p-8 md:p-10">
                      <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-accent/40 to-primary/40 flex items-center justify-center backdrop-blur-xl border-2 border-white/50 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                            <span className="text-5xl md:text-6xl">✝️</span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h3 className="text-3xl md:text-4xl font-bold text-foreground group-hover:text-accent transition-colors mb-3 tracking-tight">
                            {content.patron.name}
                          </h3>
                          <p className="text-lg md:text-xl text-muted-foreground/90 mb-4 leading-relaxed">
                            {content.patron.biography.substring(0, 150)}...
                          </p>
                          <div className="inline-flex items-center gap-2 text-accent font-semibold text-lg group-hover:gap-4 transition-all duration-300">
                            <span>
                              {language === "es"
                                ? "Ver biografía completa"
                                : "View full biography"}
                            </span>
                            <svg
                              className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Patron Saint Modal/Overlay */}
            {showPatronModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <div
                  className="absolute inset-0 bg-black/60 backdrop-blur-md"
                  onClick={() => setShowPatronModal(false)}
                />

                {/* Modal Content */}
                <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-[32px] p-[2px] animate-in fade-in zoom-in duration-300">
                  <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />

                  <div className="relative rounded-[30px] backdrop-blur-3xl bg-gradient-to-br from-background/95 via-background/90 to-background/85 overflow-y-auto max-h-[90vh] shadow-[0_20px_70px_rgba(0,0,0,0.3)] border border-white/40">
                    {/* Lava lamp animated blobs */}
                    <div
                      className="absolute top-4 right-4 w-40 h-40 bg-accent/30 blur-[80px] animate-lava rounded-full"
                      style={{ animationDelay: "0s", animationDuration: "8s" }}
                    />
                    <div
                      className="absolute bottom-4 left-4 w-40 h-40 bg-primary/30 blur-[80px] animate-lava rounded-full"
                      style={{ animationDelay: "2s", animationDuration: "9s" }}
                    />

                    <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-80" />
                    <div
                      className="absolute inset-0 rounded-[30px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                      }}
                    />

                    {/* Close Button */}
                    <button
                      onClick={() => setShowPatronModal(false)}
                      className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-xl border border-white/30 flex items-center justify-center hover:bg-foreground/20 transition-colors"
                    >
                      <svg
                        className="w-6 h-6 text-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>

                    <div className="relative z-10 p-8 md:p-12">
                      {/* Header */}
                      <div className="text-center mb-8">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent/40 to-primary/40 flex items-center justify-center backdrop-blur-xl border-2 border-white/50 shadow-xl">
                          <span className="text-5xl">✝️</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
                          {content.patron.name}
                        </h2>
                        <p className="text-xl md:text-2xl text-muted-foreground/90 mb-4">
                          {content.patron.title}
                        </p>
                        <div className="inline-block px-6 py-2 rounded-xl bg-accent/10 border border-accent/20">
                          <p className="text-base md:text-lg text-foreground/90 font-medium">
                            {content.patron.feast}
                          </p>
                        </div>
                      </div>

                      {/* Biography Section */}
                      <div className="mb-8">
                        <div className="relative overflow-hidden rounded-2xl p-[1px]">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/40 to-primary/30" />
                          <div className="relative rounded-[15px] backdrop-blur-xl bg-background/60 p-6 md:p-8 border border-white/30">
                            <div className="flex items-start gap-4">
                              <span className="text-4xl">📖</span>
                              <div className="flex-1">
                                <h3 className="text-2xl font-bold text-foreground mb-4">
                                  {language === "es"
                                    ? "Biografía"
                                    : "Biography"}
                                </h3>
                                <p className="text-muted-foreground/90 leading-relaxed text-base md:text-lg">
                                  {content.patron.biography}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Prayer Section */}
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                          {language === "es"
                            ? "Oración"
                            : "Prayer"}
                        </h3>
                        <div className="relative overflow-hidden rounded-2xl p-[1px]">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 via-accent/30 to-primary/20" />
                          <div className="relative rounded-[15px] backdrop-blur-xl bg-background/70 p-8 md:p-10 border border-white/40">
                            <div className="text-center space-y-4">
                              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/30 mb-4">
                                <span className="text-4xl">🙏</span>
                              </div>
                              <div className="max-w-2xl mx-auto space-y-1">
                                {content.patron.prayer.map(
                                  (line: string, idx: number) => (
                                    <p
                                      key={idx}
                                      className={`text-muted-foreground/90 leading-relaxed ${
                                        line === ""
                                          ? "h-4"
                                          : "text-base md:text-lg"
                                      }`}
                                    >
                                      {line}
                                    </p>
                                  )
                                )}
                              </div>
                              <div className="pt-4">
                                <p className="text-primary font-semibold italic">
                                  {language === "es" ? "Amén" : "Amen"}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
