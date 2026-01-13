import type React from "react"
import type { Metadata } from "next"
import { Inter, Quicksand } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"
import { GoogleTagManager } from '@next/third-parties/google'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" })

export const metadata: Metadata = {
  title: "Liftly Credit - Zero-Interest Personal Loans | Fast & Ethical Funding",
  description: "Apply for true zero-interest loans in minutes. No fees, no hidden costs. Ethical funding for life's important moments - personal, family, or business needs.",
  keywords: ["zero interest loans", "no interest personal loans", "ethical loans", "fast loan approval", "transparent funding", "personal loans no fees"],
  icons: {
    icon: [
      {
        url: "/favicon-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_quicksand.variable} font-sans antialiased`}>
        <main>{children}</main>
        <GoogleTagManager gtmId="GTM-MRP9L53Q" />
        {/* <Analytics /> */}
        <Toaster/>
      </body>
    </html>
  )
}
