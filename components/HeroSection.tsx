import { Button } from "@/components/ui/button"
import VisitActions from "@/components/VisitActions"
import type { Practice } from "@/lib/practice"

const srcSet = (format: "avif" | "webp") =>
  [640, 960, 1200, 1600, 2176].map((width) => `/art/jungle-${width}.${format} ${width}w`).join(", ")

const sizes = "(min-width: 1152px) 1120px, (min-width: 768px) calc(100vw - 32px), 100vw"

export default function HeroSection({ practice }: { practice: Practice }) {
  const canContact = Boolean(practice.bookingUrl || practice.phone)

  return (
    <section className="pb-16 md:px-4 md:pt-6">
      <div className="mx-auto max-w-6xl text-center">
        <picture>
          <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
          <img
            src="/art/jungle-1200.webp"
            srcSet={srcSet("webp")}
            sizes={sizes}
            alt="A smiling lion, two giraffes and two zebras around a wooden sign that says: Welcome to our pediatric dental jungle!"
            width={2707}
            height={1161}
            fetchPriority="high"
            className="mb-8 h-auto w-full md:rounded-2xl"
          />
        </picture>
        <div className="px-4">
          <h1 className="mb-6 text-balance text-4xl font-bold text-gray-900 md:text-5xl">
            Gentle, Fun Dental Care for Your Little Ones
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-gray-700 md:text-xl">
            New places can feel big when you’re small. Dr. Yani helps children feel comfortable at the dentist, in
            English and in Spanish.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <VisitActions practice={practice} />
            {!canContact && (
              <>
                <Button asChild size="lg" className="h-12 bg-green-700 text-base hover:bg-green-800">
                  <a href="#dr-yani">Meet Dr. Yani</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-green-700 bg-white text-base text-green-800 hover:bg-green-50 hover:text-green-900"
                >
                  <a href="#care">Explore our care</a>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
