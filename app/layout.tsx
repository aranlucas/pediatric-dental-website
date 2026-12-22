import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { practice } from "@/lib/practice"
import "./globals.css"

const description =
  "Gentle, friendly dental care for babies, kids and teens with Dr. Yani, a pediatric dentist who speaks English and Spanish."

export const metadata: Metadata = {
  title: { default: practice.name, template: `%s | ${practice.name}` },
  description,
  metadataBase: practice.siteUrl ? new URL(practice.siteUrl) : undefined,
  alternates: practice.siteUrl ? { canonical: "/" } : undefined,
  robots: practice.published ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: practice.name,
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#ffffff" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
