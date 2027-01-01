import { expect, test } from "@playwright/test"
import { paths, words } from "../lib/first-visit"

// High-contrast themes drop box shadows and backgrounds, so focus needs a mark that survives them.
test.use({ contextOptions: { forcedColors: "active", reducedMotion: "reduce" } })

for (const { name, path, role } of [
  { name: "Practice your first visit", path: "/", role: "link" },
  { name: "Practica en español", path: "/", role: "link" },
  { name: words.en.card.print, path: paths.en, role: "button" },
] as const) {
  test(`keyboard focus on "${name}" is visible in high-contrast mode`, async ({ page }) => {
    await page.goto(path)
    const control = page.getByRole(role, { name })
    await control.scrollIntoViewIfNeeded()
    const box = (await control.boundingBox())!
    const clip = { x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16 }
    const look = () => page.screenshot({ clip, animations: "disabled" })

    const before = await look()
    expect(before.equals(await look()), "the picture should be stable without focus").toBe(true)

    await page.keyboard.press("Tab")
    await control.focus()
    await expect(control).toBeFocused()
    expect(before.equals(await look()), "focusing the control should change how it looks").toBe(false)
  })
}
