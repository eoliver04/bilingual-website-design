"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/language-context"

export default function HistoryPage() {
  const { language } = useLanguage()

  const historyContent = {
    es: {
      title: "Historia de la Diócesis",
      subtitle: "Un legado de fe y servicio en Ciego de Ávila",
      sections: [
        {
          year: "1996",
          title: "Fundación de la Diócesis",
          content: "La Diócesis de Ciego de Ávila fue erigida canónicamente el 24 de febrero de 1996 por el Papa Juan Pablo II, mediante la Bula Pontificia 'Christi Fidelium'. Este acontecimiento histórico marcó el inicio de una nueva etapa en la vida pastoral de la región central de Cuba."
        },
        {
          year: "1996-2000",
          title: "Primeros Años",
          content: "Los primeros años de la diócesis estuvieron marcados por la organización pastoral, el establecimiento de las estructuras diocesanas y el fortalecimiento de las comunidades parroquiales. Se inició un proceso de renovación espiritual y evangelización en toda la región."
        },
        {
          year: "2000-2010",
          title: "Consolidación y Crecimiento",
          content: "Durante esta década, la diócesis experimentó un crecimiento significativo en sus actividades pastorales, educativas y sociales. Se establecieron nuevas parroquias y se fortaleció la presencia de la Iglesia en las comunidades más alejadas."
        },
        {
          year: "2010-Presente",
          title: "Época Actual",
          content: "Hoy en día, la Diócesis de Ciego de Ávila continúa su misión evangelizadora con 9 parroquias activas, numerosas comunidades parroquiales y un compromiso renovado con el servicio a los más necesitados, manteniendo viva la fe católica en el corazón de Cuba."
        }
      ],
      patronInfo: {
        title: "San Eugenio de la Palma",
        content: "San Eugenio de la Palma es el santo patrono de nuestra diócesis. Su ejemplo de vida dedicada al servicio de Dios y al prójimo inspira nuestra misión pastoral y nos recuerda la importancia de vivir el Evangelio con autenticidad y amor."
      }
    },
    en: {
      title: "History of the Diocese",
      subtitle: "A legacy of faith and service in Ciego de Ávila",
      sections: [
        {
          year: "1996",
          title: "Foundation of the Diocese",
          content: "The Diocese of Ciego de Ávila was canonically erected on February 24, 1996, by Pope John Paul II, through the Pontifical Bull 'Christi Fidelium'. This historic event marked the beginning of a new stage in the pastoral life of the central region of Cuba."
        },
        {
          year: "1996-2000",
          title: "Early Years",
          content: "The first years of the diocese were marked by pastoral organization, the establishment of diocesan structures, and the strengthening of parish communities. A process of spiritual renewal and evangelization began throughout the region."
        },
        {
          year: "2000-2010",
          title: "Consolidation and Growth",
          content: "During this decade, the diocese experienced significant growth in its pastoral, educational, and social activities. New parishes were established and the Church's presence in the most remote communities was strengthened."
        },
        {
          year: "2010-Present",
          title: "Current Era",
          content: "Today, the Diocese of Ciego de Ávila continues its evangelizing mission with 9 active parishes, numerous parish communities, and a renewed commitment to serving those most in need, keeping the Catholic faith alive in the heart of Cuba."
        }
      ],
      patronInfo: {
        title: "Saint Eugene of the Palm",
        content: "Saint Eugene of the Palm is the patron saint of our diocese. His example of a life dedicated to the service of God and neighbor inspires our pastoral mission and reminds us of the importance of living the Gospel with authenticity and love."
      }
    }
  }

  const content = historyContent[language]

  return (
    <>
      <Header />
      <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        {/* iOS-style animated background mesh */}
        <div className="fixed inset-0 -z-10 overflow-hidden opacity-30">
          <div className="absolute top-[10%] right-[15%] w-[500px] h-[500px] bg-gradient-to-br from-primary/25 to-transparent rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s', animationDuration: '12s' }} />
          <div className="absolute bottom-[20%] left-[10%] w-[550px] h-[550px] bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-[110px] animate-float" style={{ animationDelay: '3s', animationDuration: '10s' }} />
          <div className="absolute top-[50%] left-[50%] w-[450px] h-[450px] bg-gradient-to-bl from-accent/15 to-transparent rounded-full blur-[95px] animate-float" style={{ animationDelay: '2s', animationDuration: '14s' }} />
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

        {/* Timeline Section */}
        <div className="container mx-auto px-4 py-16 relative">
          <div className="max-w-4xl mx-auto space-y-8">
            {content.sections.map((section, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 hover:scale-[1.01]"
                style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both` }}
              >
                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-white/50 to-white/30" />
                
                <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-background/70 via-background/50 to-background/30 p-8 md:p-10 shadow-[0_12px_48px_rgba(0,0,0,0.18)] border border-white/40">
                  <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/15 via-white/5 to-transparent opacity-80" />
                  <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start gap-6 md:gap-8">
                      {/* Year Badge */}
                      <div className="flex-shrink-0">
                        <div className="relative overflow-hidden rounded-2xl p-[1px]">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/60 via-primary/40 to-primary/30" />
                          <div className="relative rounded-[15px] backdrop-blur-xl bg-primary/20 px-4 py-2 border border-white/40">
                            <span className="text-lg font-bold text-primary">{section.year}</span>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 tracking-tight">
                          {section.title}
                        </h3>
                        <p className="text-muted-foreground/90 leading-relaxed text-base md:text-lg">
                          {section.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Patron Saint Section */}
            <div className="relative overflow-hidden rounded-[28px] p-[2px] transition-all duration-500 mt-12">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-primary/70 via-primary/50 to-secondary/40" />
              
              <div className="relative rounded-[26px] backdrop-blur-3xl bg-gradient-to-br from-primary/20 via-background/50 to-secondary/20 p-10 md:p-12 shadow-[0_12px_48px_rgba(0,0,0,0.24)] border border-white/40">
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/20 via-white/5 to-transparent opacity-80" />
                <div className="absolute inset-0 rounded-[26px] opacity-[0.03] mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                  }}
                />

                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center backdrop-blur-xl border border-white/50 shadow-xl">
                    <span className="text-4xl">✝️</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                    {content.patronInfo.title}
                  </h3>
                  <p className="text-lg text-muted-foreground/90 leading-relaxed max-w-3xl mx-auto">
                    {content.patronInfo.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
