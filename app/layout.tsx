import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import MobileNav from "@/components/layout/MobileNav"
import WhatsAppButton from "@/components/WhatsAppButton"
import "./globals.css"

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: {
    default: "JR Films India — Film Production, Digital Media & Brand Collaborations",
    template: "%s | JR Films India",
  },
  description: "JR Films India brings together creative storytelling, professional film production and digital media distribution. Partner with us for brand collaborations, commercial productions, web series and regional campaigns across India.",
  metadataBase: new URL("https://www.jrfilmsindia.com"),
  keywords: [
    "JR Films India",
    "Film Production House Mumbai",
    "Brand Collaborations India",
    "Marathi Web Series Production",
    "Hindi Film Production",
    "Digital Media Company India",
    "Commercial Video Production",
    "Influencer Marketing Brand Integration",
    "Dhiraj Adik",
    "Ashwini Bhande",
  ],
  openGraph: {
    title: "JR Films India — Stories That Connect. Brands That Grow.",
    description: "Premium film production, digital media distribution, and high-impact brand collaborations across YouTube, Instagram, and Facebook.",
    url: "https://www.jrfilmsindia.com",
    siteName: "JR Films India",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/jrf-brand-logo.jpg",
        width: 1024,
        height: 576,
        alt: "JR Films India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JR Films India — Film Production & Brand Collaborations",
    description: "Creative storytelling, professional video production, and high-impact brand partnerships across India.",
    images: ["/jrf-brand-logo.jpg"],
  },
  verification: {
    google: "U0UsBQQQqowkT4OAqjXl6bTU0qOuc5LfAs6-4McjPYM",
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
        <WhatsAppButton />
      </body>
    </html>
  )
}
