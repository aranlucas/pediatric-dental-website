import { Clock, MapPin, Phone } from "lucide-react"
import VisitActions from "@/components/VisitActions"
import { directionsUrl, formatPhone, type Practice } from "@/lib/practice"

const linkStyle = "font-medium text-green-800 underline underline-offset-4 hover:text-green-900"

function missingDetails({ address, phone, hours }: Practice) {
  const missing = [!address && "address", !phone && "phone number", !hours && "office hours"].filter(
    (item): item is string => Boolean(item),
  )
  return missing.length ? new Intl.ListFormat("en", { type: "conjunction" }).format(missing) : null
}

export default function ContactSection({ practice }: { practice: Practice }) {
  const { address, phone, hours, bookingUrl } = practice
  const missing = missingDetails(practice)

  return (
    <section id="visit" className="bg-green-50 px-4 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">Visit us</h2>
        {missing && (
          <p className="mx-auto max-w-xl text-lg text-gray-700">
            We’re getting ready to welcome you. Our {missing} will be posted here once confirmed.
          </p>
        )}
        {(address || phone || hours) && (
          <dl className="mt-8 grid gap-6 rounded-2xl bg-white p-6 text-left sm:p-8">
            {address && (
              <div>
                <dt className="mb-1 flex items-center gap-2 font-semibold">
                  <MapPin aria-hidden="true" className="size-5 text-green-700" />
                  Address
                </dt>
                <dd className="pl-7 text-gray-700">
                  {address.street}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                  <br />
                  <a href={directionsUrl(address)} className={linkStyle}>
                    Get directions
                  </a>
                </dd>
              </div>
            )}
            {phone && (
              <div>
                <dt className="mb-1 flex items-center gap-2 font-semibold">
                  <Phone aria-hidden="true" className="size-5 text-green-700" />
                  Phone
                </dt>
                <dd className="pl-7">
                  <a href={`tel:${phone}`} className={linkStyle}>
                    {formatPhone(phone)}
                  </a>
                </dd>
              </div>
            )}
            {hours && (
              <div>
                <dt className="mb-1 flex items-center gap-2 font-semibold">
                  <Clock aria-hidden="true" className="size-5 text-green-700" />
                  Office hours
                </dt>
                {hours.map(({ days, time }) => (
                  <dd key={days} className="pl-7 text-gray-700">
                    {days}: {time}
                  </dd>
                ))}
              </div>
            )}
          </dl>
        )}
        {(bookingUrl || phone) && (
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <VisitActions practice={practice} />
          </div>
        )}
      </div>
    </section>
  )
}
