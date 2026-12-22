import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { practice } from "@/lib/practice"
import type { Language } from "@/lib/first-visit"
import "@/app/globals.css"

const description =
  "Gentle, friendly dental care for babies, kids and teens with Dr. Yani, a pediatric dentist who speaks English and Spanish."

export const rootMetadata: Metadata = {
  title: { default: practice.name, template: `%s | ${practice.name}` },
  description,
  metadataBase: practice.siteUrl ? new URL(practice.siteUrl) : undefined,
  alternates: practice.siteUrl ? { canonical: "/" } : undefined,
  robots: practice.published ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: practice.name,
    images: [{ url: "/art/share.jpg", width: 1200, height: 630, alt: "Jungle animals around a welcome sign" }],
  },
  twitter: { card: "summary_large_image" },
}

export const rootViewport: Viewport = { themeColor: "#ffffff" }

/** Each language has its own root layout so <html lang> is right for screen readers and translation tools. */
export default function RootDocument({ language, children }: { language: Language; children: React.ReactNode }) {
  return (
    <html lang={language} className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
