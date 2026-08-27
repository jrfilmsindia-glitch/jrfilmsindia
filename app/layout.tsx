import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import MobileNav from "@/components/layout/MobileNav"
import "./globals.css"

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: {
    default: "JR Films India — Stream & Discover",
    template: "%s | JR Films India",
  },
  description: "Watch exclusive films, series, shorts and music videos from JR Films India — a professional film and content production house.",
  metadataBase: new URL("https://www.jrfilmsindia.com"),
  openGraph: {
    siteName: "JR Films India",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {children}
        <MobileNav />
      </body>
    </html>
  )
}
