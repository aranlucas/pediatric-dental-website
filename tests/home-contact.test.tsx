import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import CTASection from "@/components/CTASection"
import HeroSection from "@/components/HeroSection"

afterEach(cleanup)

test.each([
  ["homepage hero", HeroSection],
  ["scheduling section", CTASection],
])("the %s offers a link to call the office", (_, Section) => {
  render(<Section />)

  const callLink = screen.getByRole("link", { name: /^call\b/i })

  // The office contact details list (555) 123-4567.
  expect(callLink.getAttribute("href")).toBe("tel:+15551234567")
})
