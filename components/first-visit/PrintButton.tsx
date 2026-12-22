"use client"

import { Printer } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PrintButton({ label }: { label: string }) {
  return (
    <Button
      type="button"
      size="lg"
      className="h-12 bg-green-700 text-base hover:bg-green-800 noscript:hidden"
      onClick={() => window.print()}
    >
      <Printer aria-hidden="true" />
      {label}
    </Button>
  )
}
