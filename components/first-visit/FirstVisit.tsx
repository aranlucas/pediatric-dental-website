import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Fragment } from "react"
import Paw from "@/components/first-visit/Paw"
import PrintButton from "@/components/first-visit/PrintButton"
import { paths, stopIds, wishIds, words, type Language, type StopId } from "@/lib/first-visit"
import { practice } from "@/lib/practice"
import styles from "./first-visit.module.css"

const friends: Record<StopId, string> = {
  hello: "giraffe-hello",
  chair: "zebra",
  roar: "lion",
  brush: "zebra-brush",
  pause: "giraffe",
}

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
]

export default function FirstVisit({ language }: { language: Language }) {
  const t = words[language]

  return (
    <div
      className={`${styles.page} min-h-screen bg-gradient-to-b from-sky-100 via-green-50 to-green-100 print:bg-none`}
    >
      <a
        href="#card-heading"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-green-800 print:hidden"
      >
        {t.card.skip}
      </a>
      <header className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 print:hidden">
        <Link href="/" className="flex items-center gap-2 py-2 font-medium text-green-900 hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t.back}
        </Link>
        <nav aria-label="Language / Idioma" className="flex rounded-full bg-white p-1 shadow-sm">
          {languages.map(({ code, label }) => (
            <Link
              key={code}
              href={paths[code]}
              lang={code}
              aria-current={code === language ? "page" : undefined}
              className="rounded-full px-4 py-2 text-sm font-medium text-green-900 aria-[current=page]:bg-green-700 aria-[current=page]:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="px-4 pb-20">
        <div className="mx-auto max-w-2xl pb-12 pt-8 text-center print:hidden">
          <h1 className={`${styles.rounded} mb-4 text-balance text-5xl font-extrabold text-green-900 md:text-6xl`}>
            {t.title}
          </h1>
          <p className="text-pretty text-xl text-gray-800">{t.intro}</p>
        </div>

        <div className="mx-auto max-w-3xl print:hidden">
          {stopIds.map((id, index) => {
            const stop = t.stops[id]
            return (
              <Fragment key={id}>
                <section aria-labelledby={`stop-${id}`} className={`${styles.stop} rounded-3xl bg-white p-6 shadow-sm md:p-8`}>
                  <div
                    className={`flex flex-col items-center gap-6 text-center md:gap-10 md:text-left ${index % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}
                  >
                    <div className="relative shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element -- pre-encoded at display size by scripts/build-images.mjs */}
                      <img
                        src={`/art/${friends[id]}.webp`}
                        alt=""
                        width={208}
                        height={208}
                        loading={index ? "lazy" : "eager"}
                        className={`${styles.friend} size-52 rounded-full border-4 border-green-200`}
                      />
                      <span className={`${styles.stamp} absolute -bottom-2 -right-2 rounded-full bg-amber-300 p-3 shadow-md`}>
                        <Paw className="size-10 text-amber-950" />
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 id={`stop-${id}`} className={`${styles.rounded} mb-2 text-3xl font-bold text-green-900`}>
                        {index + 1}. {stop.title}
                      </h2>
                      <p className="mb-4 text-lg text-gray-800">{stop.story}</p>
                      <p className="mb-5 rounded-2xl bg-amber-100 px-4 py-3 text-lg text-amber-950">
                        <strong>{t.tryIt}:</strong> {stop.tryIt}
                      </p>
                      <label className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-green-700 px-6 text-lg font-semibold text-white hover:bg-green-800 has-checked:bg-green-900 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-green-900">
                        <input type="checkbox" data-stop={id} autoComplete="off" className="sr-only" aria-describedby={`stop-${id}`} />
                        <Paw className="size-6" />
                        <span className={styles.notStamped}>{t.stamp}</span>
                        <span className={styles.stamped}>{t.stamped}</span>
                      </label>
                    </div>
                  </div>
                </section>
                <div aria-hidden="true" className={styles.steps}>
                  <Paw className="size-6" />
                  <Paw className="size-6" />
                  <Paw className="size-6" />
                </div>
              </Fragment>
            )
          })}
        </div>

        <section aria-labelledby="card-heading" className="mx-auto max-w-2xl">
          <div className="mb-6 text-center print:hidden">
            <p role="status" className={`${styles.rounded} mb-6 min-h-8 text-2xl font-bold text-green-800`}>
              <span className={styles.done}>{t.done}</span>
            </p>
            <h2
              id="card-heading"
              tabIndex={-1}
              className={`${styles.rounded} mb-3 text-4xl font-bold text-green-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800`}
            >
              {t.card.heading}
            </h2>
            <p className="text-lg text-gray-800">{t.card.intro}</p>
          </div>

          <div className={`${styles.card} rounded-3xl border-4 border-dashed border-green-700 bg-white p-6 md:p-8`}>
            <div className="flex items-center gap-4 border-b-2 border-green-100 pb-5">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-encoded at display size by scripts/build-images.mjs */}
              <img src="/art/lion.webp" alt="" width={96} height={96} className="size-24 rounded-full border-4 border-amber-300" />
              <div>
                <h3 className={`${styles.rounded} text-2xl font-bold text-green-900 md:text-3xl`}>{t.card.title}</h3>
                <p className="font-semibold text-amber-800">{t.card.badge}</p>
                <div aria-hidden="true" className="mt-1 flex gap-1">
                  {stopIds.map((id) => (
                    <Paw key={id} data-paw={id} className={`${styles.paw} size-6`} />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-8 hidden items-end gap-2 text-lg print:flex">
              {t.card.name}: <span className="flex-1 border-b-2 border-gray-400" />
            </p>
            <fieldset className="mt-5">
              <legend className="mb-3 text-lg font-semibold">{t.card.legend}</legend>
              <ul className="grid gap-2">
                {wishIds.map((id) => (
                  <li key={id} className={styles.wish}>
                    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-lg hover:bg-green-50 has-checked:bg-green-100">
                      <input type="checkbox" autoComplete="off" className="size-6 shrink-0 accent-green-700" />
                      {t.card.wishes[id]}
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          </div>

          <div className="mt-6 text-center print:hidden">
            <PrintButton label={t.card.print} />
            <p className="mt-3 text-sm text-gray-700">{t.card.privacy}</p>
            <p className="mx-auto mt-10 max-w-xl border-t border-green-200 pt-6 text-gray-800">{t.grownUps}</p>
            <p className="mt-6 text-sm text-gray-700">{practice.name}</p>
          </div>
        </section>
      </main>
    </div>
  )
}
