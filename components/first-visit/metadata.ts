import type { Metadata } from "next"
import { paths, words, type Language } from "@/lib/first-visit"
import { practice } from "@/lib/practice"

export function firstVisitMetadata(language: Language): Metadata {
  const { title, description } = words[language]
  return {
    title,
    description,
    alternates: practice.siteUrl ? { canonical: paths[language], languages: paths } : undefined,
  }
}
