import { Calendar, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatPhone, type Practice } from "@/lib/practice"

/** Book and Call buttons. Each one appears only when it has somewhere real to go. */
export default function VisitActions({ practice }: { practice: Practice }) {
  const { bookingUrl, phone } = practice

  return (
    <>
      {bookingUrl && (
        <Button asChild size="lg" className="h-12 bg-green-700 text-base hover:bg-green-800">
          <a href={bookingUrl}>
            <Calendar aria-hidden="true" />
            Book your child’s visit
          </a>
        </Button>
      )}
      {phone && (
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-12 border-green-700 bg-white text-base text-green-800 hover:bg-green-50 hover:text-green-900"
        >
          <a href={`tel:${phone}`}>
            <Phone aria-hidden="true" />
            Call {formatPhone(phone)}
          </a>
        </Button>
      )}
    </>
  )
}
