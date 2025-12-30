import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import "./globals.css"

const _geistSans = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://diocesisciego.vercel.app'),
  title: {
    default: "San Eugenio de la Palma - Diócesis de Ciego de Ávila",
    template: "%s | Diócesis de Ciego de Ávila"
  },
  description: "Sitio oficial de la Diócesis de Ciego de Ávila, Cuba. Noticias, eventos, historia y parroquias de nuestra diócesis. Official Diocese of Ciego de Ávila Website - News, events, history and parishes.",
  keywords: ["Diócesis Ciego de Ávila", "Iglesia Católica Cuba", "San Eugenio de la Palma", "Catholic Church Cuba", "Diocese Ciego de Avila", "parroquias Cuba", "noticias católicas", "eventos religiosos"],
  authors: [{ name: "Diócesis de Ciego de Ávila" }],
  creator: "Diócesis de Ciego de Ávila",
  publisher: "Diócesis de Ciego de Ávila",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "San Eugenio de la Palma - Diócesis de Ciego de Ávila",
    description: "Sitio oficial de la Diócesis de Ciego de Ávila, Cuba. Noticias, eventos, historia y parroquias.",
    url: "https://diocesisciego.vercel.app",
    siteName: "Diócesis de Ciego de Ávila",
    locale: "es_ES",
    alternateLocale: "en_US",
    type: "website",
    images: [
      {
        url: "/escudo.png",
        width: 1200,
        height: 630,
        alt: "Escudo de la Diócesis de Ciego de Ávila",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "San Eugenio de la Palma - Diócesis de Ciego de Ávila",
    description: "Sitio oficial de la Diócesis de Ciego de Ávila, Cuba.",
    images: ["/escudo.png"],
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/escudo.png",
        sizes: "any",
      },
    ],
    apple: "/escudo.png",
    shortcut: "/escudo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '3mJq7AUiCR8JABSduRPGAZB566K-uKNJemt9FWzX95U',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <Providers>
          {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  )
}
