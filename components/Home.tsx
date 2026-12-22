import CareSection from "@/components/CareSection"
import ContactSection from "@/components/ContactSection"
import CoverageSection from "@/components/CoverageSection"
import FirstVisitSection from "@/components/FirstVisitSection"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import TeamSection from "@/components/TeamSection"
import { structuredData, type Practice } from "@/lib/practice"

export default function Home({ practice }: { practice: Practice }) {
  const jsonLd = structuredData(practice)

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-green-800"
      >
        Skip to content
      </a>
      <Header practice={practice} />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection practice={practice} />
        <FirstVisitSection />
        <CareSection />
        <TeamSection practice={practice} />
        <CoverageSection practice={practice} />
        <ContactSection practice={practice} />
      </main>
      <Footer practice={practice} />
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
    </div>
  )
}
