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
  },
  twitter: {
    card: "summary_large_image",
    title: "San Eugenio de la Palma - Diócesis de Ciego de Ávila",
    description: "Sitio oficial de la Diócesis de Ciego de Ávila, Cuba.",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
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
    // Agrega aquí tu código de Google Search Console cuando lo tengas
    // google: 'tu-codigo-de-verificacion',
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
