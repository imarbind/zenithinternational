import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  metadataBase: new URL("https://zifamnepal.com"),
  title: "Zenith International | Premium Australian Nutraceuticals",
  description:
    "Zenith International - Sole importer of Zifam Pinnacle Australian nutraceutical products in Nepal. Premium health supplements manufactured under stringent quality standards.",
  keywords:
    "nutraceuticals, health supplements, vitamins, minerals, Australian pharmaceuticals, Zifam Pinnacle, Nepal, Zenith International",
  authors: [{ name: "Zenith International" }],
  openGraph: {
    title: "Zenith International | Premium Australian Nutraceuticals",
    description: "Sole importer of Zifam Pinnacle Australian nutraceutical products in Nepal.",
    url: "https://zifamnepal.com",
    siteName: "Zenith International",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenith International | Premium Australian Nutraceuticals",
    description: "Sole importer of Zifam Pinnacle Australian nutraceutical products in Nepal.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://zifamnepal.com",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${playfair.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
