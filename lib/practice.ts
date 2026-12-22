/**
 * Everything the site states as fact about the practice lives here.
 *
 * `null` means "not confirmed yet". The page hides whatever depends on a null
 * value instead of showing a stand-in, so a family can never call, visit or
 * book somewhere that isn't real. See the launch checklist in README.md.
 */
export type Practice = {
  name: string
  tagline: string
  /** Turn on only after the launch checklist is done. Until then search engines are told not to index the site. */
  published: boolean
  /** Final address of the site, e.g. "https://example.com". */
  siteUrl: string | null
  /** US number as "+1" and ten digits. */
  phone: `+1${string}` | null
  address: { street: string; city: string; region: string; postalCode: string } | null
  hours: { days: string; time: string }[] | null
  /** Page where families can request or book a visit. */
  bookingUrl: string | null
  insurancePlans: string[] | null
}

export const practice: Practice = {
  name: "Little Smiles Pediatric Dentistry",
  tagline: "Creating healthy smiles for life",
  published: false,
  siteUrl: null,
  phone: null,
  address: null,
  hours: null,
  bookingUrl: null,
  insurancePlans: null,
}

type Address = NonNullable<Practice["address"]>

/** "+12065550123" -> "(206) 555-0123" */
export function formatPhone(phone: string) {
  return phone.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3")
}

export function formatAddress({ street, city, region, postalCode }: Address) {
  return `${street}, ${city}, ${region} ${postalCode}`
}

export function directionsUrl(address: Address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formatAddress(address))}`
}

/** schema.org data for search results. Only for a published site with a confirmed address and phone. */
export function structuredData({ published, name, siteUrl, phone, address }: Practice) {
  if (!published || !phone || !address) return null
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name,
    telephone: phone,
    ...(siteUrl && { url: siteUrl }),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: "US",
    },
  }
}
