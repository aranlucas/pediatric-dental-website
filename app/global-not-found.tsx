import type { Metadata } from "next"
import RootDocument from "@/components/RootDocument"
import { Button } from "@/components/ui/button"
import { practice } from "@/lib/practice"

export const metadata: Metadata = { title: `Page not found | ${practice.name}` }

export default function GlobalNotFound() {
  return (
    <RootDocument language="en">
      <main className="flex min-h-screen flex-col items-center justify-center bg-green-50 px-4 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-encoded at display size by scripts/build-images.mjs */}
        <img src="/art/lion.webp" alt="" width={192} height={192} className="mb-6 size-48 rounded-full border-4 border-white shadow-sm" />
        <h1 className="mb-2 text-3xl font-bold text-gray-900">This path isn’t on our jungle map</h1>
        <p className="mb-6 text-lg text-gray-700" lang="es">
          Este camino no está en nuestro mapa.
        </p>
        <Button asChild size="lg" className="h-12 bg-green-700 text-base hover:bg-green-800">
          {/* A full page load, because this page sits outside both root layouts. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/">Back to the start</a>
        </Button>
      </main>
    </RootDocument>
  )
}
