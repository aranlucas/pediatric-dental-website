import { expect, test } from "@playwright/test"
import { paths, stopIds, wishIds, words, type Language } from "../lib/first-visit"

for (const language of ["en", "es"] as const satisfies Language[]) {
  const t = words[language]

  test.describe(`first visit (${language})`, () => {
    test.describe("keyboard navigation without JavaScript", () => {
      test.use({ javaScriptEnabled: false })

      test("skips the rehearsal and continues to the first wish", async ({ page }) => {
        await page.goto(paths[language])
        await page.keyboard.press("Tab")
        const skip = page.getByRole("link", { name: t.card.skip })
        await expect(skip).toBeFocused()
        await expect(skip).toBeInViewport()

        await page.keyboard.press("Enter")
        await expect(page.getByRole("heading", { name: t.card.heading })).toBeFocused()
        await page.keyboard.press("Tab")
        await expect(page.getByRole("checkbox", { name: t.card.wishes[wishIds[0]] })).toBeFocused()
      })
    })

    test("shows the done message only after every stop is stamped", async ({ page }) => {
      await page.goto(paths[language])
      const done = page.getByRole("status").getByText(t.done)

      for (const [index, id] of stopIds.entries()) {
        await expect(done, `done message should stay hidden with ${index} of ${stopIds.length} stops stamped`).toBeHidden()
        await page.locator(`input[data-stop="${id}"]`).check({ force: true })
      }

      await expect(done, "done message should show once all stops are stamped").toBeVisible()

      await page.locator(`input[data-stop="${stopIds[0]}"]`).uncheck({ force: true })
      await expect(done, "done message should hide again when a stamp is removed").toBeHidden()
    })

    test("prints only the wishes the child picked", async ({ page }) => {
      await page.goto(paths[language])
      await page.emulateMedia({ media: "print" })
      const wish = (id: (typeof wishIds)[number]) => page.getByRole("checkbox", { name: t.card.wishes[id] })

      for (const id of wishIds) {
        await expect(wish(id), "with nothing picked, every wish should print to tick by hand").toBeVisible()
      }

      await wish("quiet").check()

      await expect(wish("quiet"), "the picked wish should print").toBeVisible()
      for (const id of wishIds.filter((id) => id !== "quiet")) {
        await expect(wish(id), "an unpicked wish should not print once one is picked").toBeHidden()
      }

      await page.emulateMedia({ media: "screen" })
      for (const id of wishIds) {
        await expect(wish(id), "on screen, every wish should stay visible").toBeVisible()
      }
    })
  })
}
