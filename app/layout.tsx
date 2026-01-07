import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import Script from "next/script"
import "./globals.css"

const _geistSans = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://diocesisciego.vercel.app'),
  title: {
    default: "Diócesis de Ciego de Ávila",
    template: "%s | Diócesis de Ciego de Ávila"
  },
  description: "Sitio web oficial de la Diócesis de Ciego de Ávila, Cuba. Información sobre parroquias, noticias, eventos, historia diocesana y vida espiritual de nuestra comunidad católica.",
  keywords: ["Diócesis Ciego de Ávila", "Iglesia Católica Cuba", "San Eugenio de la Palma", "Catholic Church Cuba", "Diocese Ciego de Avila", "parroquias Cuba", "noticias católicas", "eventos religiosos"],
  authors: [{ name: "Diócesis de Ciego de Ávila" }],
  creator: "Diócesis de Ciego de Ávila",
  publisher: "Diócesis de Ciego de Ávila",
  applicationName: "Diócesis de Ciego de Ávila",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Diócesis de Ciego de Ávila",
    description: "Sitio web oficial de la Diócesis de Ciego de Ávila, Cuba. Información sobre parroquias, noticias, eventos y vida espiritual.",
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
    title: "Diócesis de Ciego de Ávila",
    description: "Sitio web oficial de la Diócesis de Ciego de Ávila, Cuba.",
    images: ["/escudo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/escudo.png", type: "image/png", sizes: "any" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/site.webmanifest",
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

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ReligiousOrganization",
  "@id": "https://diocesisciego.vercel.app/#organization",
  name: "Diócesis de Ciego de Ávila",
  alternateName: "Diocese of Ciego de Ávila",
  url: "https://diocesisciego.vercel.app",
  logo: {
    "@type": "ImageObject",
    url: "https://diocesisciego.vercel.app/escudo.png",
    width: 512,
    height: 512,
  },
  image: "https://diocesisciego.vercel.app/escudo.png",
  description: "Sitio web oficial de la Diócesis de Ciego de Ávila, Cuba. Información sobre parroquias, noticias, eventos y vida espiritual de nuestra comunidad católica.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ciego de Ávila",
    addressCountry: "CU",
  },
  sameAs: [],
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://diocesisciego.vercel.app/#website",
  url: "https://diocesisciego.vercel.app",
  name: "Diócesis de Ciego de Ávila",
  description: "Sitio web oficial de la Diócesis de Ciego de Ávila, Cuba",
  publisher: {
    "@id": "https://diocesisciego.vercel.app/#organization",
  },
  inLanguage: ["es", "en"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        <Providers>
          {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  )
}
