import FirstVisit from "@/components/first-visit/FirstVisit"
import { firstVisitMetadata } from "@/components/first-visit/metadata"

export const metadata = firstVisitMetadata("en")

export default function Page() {
  return <FirstVisit language="en" />
}
