import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatPhone, type Practice } from "@/lib/practice"

const links = [
  { href: "#first-visit", label: "First visit" },
  { href: "#care", label: "Our care" },
  { href: "#dr-yani", label: "Dr. Yani" },
  { href: "#coverage", label: "Insurance", wideOnly: true },
  { href: "#visit", label: "Visit" },
]

export default function Header({ practice }: { practice: Practice }) {
  const { name, tagline, phone, bookingUrl } = practice
  const action = bookingUrl
    ? { href: bookingUrl, label: "Book a visit" }
    : phone
      ? { href: `tel:${phone}`, label: `Call ${formatPhone(phone)}` }
      : null

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 md:py-4">
        <a href="#main" className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-700 md:size-10">
            <Heart aria-hidden="true" className="size-5 text-white" />
          </span>
          <span>
            <span className="block font-bold leading-tight text-gray-900 md:text-xl">{name}</span>
            <span className="hidden text-sm text-gray-600 sm:block">{tagline}</span>
          </span>
        </a>
        <div className="flex w-full items-center justify-between gap-6 md:w-auto">
          <nav aria-label="Main">
            <ul className="-mx-2 flex">
              {links.map(({ href, label, wideOnly }) => (
                <li key={href} className={wideOnly ? "hidden md:block" : undefined}>
                  <a
                    href={href}
                    className="block whitespace-nowrap px-2 py-3 text-sm font-medium text-gray-700 hover:text-green-800 md:px-3 md:text-base"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {action && (
            <Button asChild className="hidden bg-green-700 hover:bg-green-800 lg:inline-flex">
              <a href={action.href}>{action.label}</a>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
