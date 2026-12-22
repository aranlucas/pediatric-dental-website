import Link from "next/link"
import { Button } from "@/components/ui/button"
import { paths } from "@/lib/first-visit"

export default function FirstVisitSection() {
  return (
    <section id="first-visit" className="bg-amber-100 px-4 py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center md:flex-row md:text-left">
        <div className="flex shrink-0 -space-x-6">
          {["zebra", "lion", "giraffe-hello"].map((friend) => (
            // eslint-disable-next-line @next/next/no-img-element -- pre-encoded at display size by scripts/build-images.mjs
            <img
              key={friend}
              src={`/art/${friend}.webp`}
              alt=""
              width={112}
              height={112}
              loading="lazy"
              className="size-24 rounded-full border-4 border-white shadow-sm md:size-28"
            />
          ))}
        </div>
        <div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900 md:text-3xl">First time at the dentist?</h2>
          <p className="mb-5 text-lg text-gray-800">
            Practice at home with five jungle friends, then print a card that tells the dentist what helps your child.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Button asChild size="lg" className="h-12 bg-green-700 text-base hover:bg-green-800">
              <Link href={paths.en}>Practice your first visit</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-green-700 bg-white text-base text-green-800 hover:bg-green-50 hover:text-green-900"
            >
              <Link href={paths.es} lang="es">
                Practica en español
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
