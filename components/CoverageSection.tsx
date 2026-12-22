import type { Practice } from "@/lib/practice"

const questions = [
  "Is this dentist in our network?",
  "How many checkups and cleanings are covered each year?",
  "Are fluoride and sealants covered at my child’s age?",
  "What would we pay for a filling or a crown?",
]

export default function CoverageSection({ practice }: { practice: Practice }) {
  const { insurancePlans } = practice

  return (
    <section id="coverage" className="bg-white px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">Insurance and costs</h2>
          <p className="text-lg text-gray-700">
            Four questions to ask your dental plan before any visit, so there are no surprises.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {questions.map((question, index) => (
            <li key={question} className="flex items-center gap-4 rounded-xl bg-green-50 p-5 text-gray-900">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-700 font-bold text-white"
              >
                {index + 1}
              </span>
              {question}
            </li>
          ))}
        </ol>
        {insurancePlans && (
          <div className="mt-10 text-center">
            <h3 className="mb-3 text-xl font-semibold">Plans we accept</h3>
            <ul className="flex flex-wrap justify-center gap-2">
              {insurancePlans.map((plan) => (
                <li key={plan} className="rounded-full border px-4 py-1.5 text-gray-700">
                  {plan}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
