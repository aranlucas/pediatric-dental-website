import { Baby, HeartHandshake, MessageCircleHeart, Shield, Smile, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const topics = [
  {
    icon: Shield,
    title: "Preventive care",
    text: "Checkups, cleanings, fluoride and sealants all aim to stop cavities before they start.",
  },
  {
    icon: Baby,
    title: "First teeth",
    text: "Plan a first visit when the first tooth comes in, and no later than the first birthday. It may include an exam and time for your questions.",
  },
  {
    icon: MessageCircleHeart,
    title: "Feeling comfortable",
    text: "Behavior guidance means explaining each step in kid-friendly words and going at your child’s pace.",
  },
  {
    icon: HeartHandshake,
    title: "Special health care needs",
    text: "Dr. Yani’s residency included focused training in caring for children with special health care needs.",
  },
  {
    icon: Sparkles,
    title: "Fixing a sore tooth",
    text: "When a cavity does happen, fillings and crowns can protect a baby tooth until it’s ready to fall out.",
  },
  {
    icon: Smile,
    title: "Growing bites",
    text: "Checking how teeth and jaws are growing helps show whether a visit to an orthodontist makes sense.",
  },
]

export default function CareSection() {
  return (
    <section id="care" className="bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">What pediatric dentistry covers</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-700">
            Pediatric dentists look after growing smiles, from the very first tooth through the teen years.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Card className="h-full">
                <CardContent className="text-center">
                  <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100">
                    <Icon aria-hidden="true" className="size-8 text-green-700" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{title}</h3>
                  <p className="text-gray-700">{text}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
