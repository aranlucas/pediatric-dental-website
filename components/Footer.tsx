import { Heart } from "lucide-react"
import { directionsUrl, formatAddress, formatPhone, type Practice } from "@/lib/practice"

export default function Footer({ practice }: { practice: Practice }) {
  const { name, tagline, address, phone } = practice

  return (
    <footer className="bg-gray-900 px-4 py-8 text-white [&_a:focus-visible]:outline-green-400">
      <div className="mx-auto max-w-6xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-green-700">
            <Heart aria-hidden="true" className="size-5" />
          </span>
          <p className="text-xl font-bold">{name}</p>
        </div>
        <p className="text-gray-300">{tagline}</p>
        {(address || phone) && (
          <div className="mt-4 flex flex-col items-center justify-center gap-2 text-sm sm:flex-row sm:gap-6">
            {address && (
              <a href={directionsUrl(address)} className="hover:text-green-300">
                {formatAddress(address)}
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="text-green-400 hover:text-green-300">
                {formatPhone(phone)}
              </a>
            )}
          </div>
        )}
        <p className="mt-6 border-t border-gray-800 pt-6 text-sm text-gray-300">
          © {new Date().getFullYear()} {name}
        </p>
      </div>
    </footer>
  )
}
