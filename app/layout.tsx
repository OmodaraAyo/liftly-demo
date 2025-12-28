import type React from "react"
import type { Metadata } from "next"
import { Inter, Quicksand } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" })

export const metadata: Metadata = {
  title: "Liftly",
  description: "Quick application for zero-interest support loans. Apply in 2-3 minutes",
  icons: {
    icon: [
      {
        url: "/liftly-meta-logo-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/liftly-meta-logo-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/liftly-icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/liftly-apple-icon.png",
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
        {children}
        <Analytics />
        <Toaster/>
      </body>
    </html>
  )
}
