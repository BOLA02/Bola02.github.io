import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

const display = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-display",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
})

const sans = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
})

export const metadata: Metadata = {
  title: "Abdulkameel Bolatito Amoho | Software Engineer",
  description:
    "Software Engineer building maintainable web applications, reliable APIs, and practical deployment solutions.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
