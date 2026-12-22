import { existsSync } from "node:fs"
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, test } from "vitest"
import Home from "@/components/Home"
import { practice as current, type Practice } from "@/lib/practice"

afterEach(cleanup)

const unconfirmed: Practice = {
  name: "Test Dental",
  tagline: "Test tagline",
  published: false,
  siteUrl: null,
  phone: null,
  address: null,
  hours: null,
  bookingUrl: null,
  insurancePlans: null,
}

const confirmed: Practice = {
  ...unconfirmed,
  published: true,
  siteUrl: "https://dental.example",
  phone: "+12065550123",
  address: { street: "1 Test St", city: "Testville", region: "WA", postalCode: "98000" },
  hours: [{ days: "Monday", time: "9 to 5" }],
  bookingUrl: "https://booking.example/visit",
  insurancePlans: ["Test Plan"],
}

const hrefs = () => screen.getAllByRole("link").map((link) => link.getAttribute("href") ?? "")

// The page shipped with five buttons that did nothing when pressed.
test.each([
  ["the current practice details", current],
  ["nothing confirmed", unconfirmed],
  ["everything confirmed", confirmed],
])("with %s, every link leads somewhere and no button is left without an action", (_, practice) => {
  const { container } = render(<Home practice={practice} />)

  for (const href of hrefs()) {
    if (href.startsWith("#")) expect(container.querySelector(href), `no section for ${href}`).not.toBeNull()
    else if (href.startsWith("/")) expect(["(en)", "(es)"].some((root) => existsSync(`app/${root}${href}/page.tsx`)), `no page for ${href}`).toBe(true)
    else expect(href).toMatch(/^(tel:\+1\d{10}|https:\/\/.+)$/)
  }
  expect(screen.queryAllByRole("button")).toEqual([])
})

describe("contact details", () => {
  test("offers no way to call, book or get directions before they are confirmed", () => {
    render(<Home practice={unconfirmed} />)

    expect(hrefs().filter((href) => !/^[#/]/.test(href))).toEqual([])
    expect(screen.getByText(/our address, phone number, and office hours will be posted here/i)).toBeTruthy()
  })

  test("names only what is still missing", () => {
    render(<Home practice={{ ...unconfirmed, phone: "+12065550123" }} />)

    expect(screen.getByText(/our address and office hours will be posted here/i)).toBeTruthy()
    expect(screen.getAllByRole("link", { name: "Call (206) 555-0123" })[0].getAttribute("href")).toBe(
      "tel:+12065550123",
    )
  })

  test("shows everything once confirmed", () => {
    render(<Home practice={confirmed} />)

    expect(screen.queryByText(/will be posted here/i)).toBeNull()
    expect(screen.getAllByRole("link", { name: "Book your child’s visit" })[0].getAttribute("href")).toBe(
      "https://booking.example/visit",
    )
    expect(screen.getByRole("link", { name: "Get directions" }).getAttribute("href")).toContain(
      "1%20Test%20St%2C%20Testville%2C%20WA%2098000",
    )
    expect(screen.getByText("Monday: 9 to 5")).toBeTruthy()
    expect(screen.getByText("Test Plan")).toBeTruthy()
  })
})

describe("search result data", () => {
  const data = (container: HTMLElement) => container.querySelector('script[type="application/ld+json"]')?.textContent

  test("is left out while the site is unpublished, even with full details", () => {
    const { container } = render(<Home practice={{ ...confirmed, published: false }} />)
    expect(data(container)).toBeUndefined()
  })

  test.each(["phone", "address"] as const)("is left out of a published site with no confirmed %s", (field) => {
    const { container } = render(<Home practice={{ ...confirmed, [field]: null }} />)
    expect(data(container)).toBeUndefined()
  })

  test("describes the practice once published", () => {
    const { container } = render(<Home practice={confirmed} />)
    expect(JSON.parse(data(container)!)).toMatchObject({ "@type": "Dentist", telephone: "+12065550123" })
  })
})
