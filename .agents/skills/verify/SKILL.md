---
name: verify
description: Verify the pediatric dental site by running the production build and driving the first-visit rehearsal, its printed card, the 404 page and the practice-details switches in a headless browser. Use before shipping a change to app/, components/ or lib/; skip for docs-only or test-only changes.
---

# Verify pediatric-dental-website

`pnpm check` covers the suites. This drives the pages a family opens, looks at the printed card, and builds once with practice details filled in, which no page shows today. No secrets. Run everything from the repository root in one shell.

## Launch

Port 4504 must be free.

```sh
OUT=$(mktemp -d); URL=http://127.0.0.1:4504
pnpm install --frozen-lockfile
serve() { pnpm build > $OUT/build.log 2>&1 || tail -30 $OUT/build.log; node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 4504 > $OUT/app.log 2>&1 & }
up() { curl -s -o /dev/null -w '%{http_code}\n' --retry 90 --retry-delay 1 --retry-connrefused $URL/; }
stop() { kill $(lsof -tnP -iTCP:4504 -sTCP:LISTEN); sleep 1; }
serve; up
pw() { (cd "$OUT" && npx -y @playwright/cli@latest -s=pediatric "$@"); }
quiet() { pw "$@" | grep -A3 '^### Error'; }
text() { pw --raw eval "document.querySelector('main').innerText"; }
```

Ready at `200`; `$OUT/app.log` must say `Ready`.

## Drive

1. Rehearse the visit with the keyboard. Stamping all five stops shows the done message; a language switch starts a fresh card. Expect `5`, `true`, then `0`, `es`.

   ```sh
   pw open $URL/first-visit
   pw --raw run-code "async page => { for (const box of await page.locator('input[data-stop]').all()) { await box.focus(); await page.keyboard.press('Space') } return page.locator('input[data-stop]:checked').count() }"
   pw --raw eval "document.querySelector('main [role=status] span').checkVisibility({ visibilityProperty: true, opacityProperty: true })"
   quiet click "getByRole('link', { name: 'Español' })"; sleep 1
   pw --raw eval "document.querySelectorAll('input[data-stop]:checked').length"; pw --raw eval "document.documentElement.lang"
   ```

2. Print the card as a PDF with one wish picked. Look at it: one page, the lion, the picked wish only, no buttons.

   ```sh
   quiet goto $URL/first-visit; quiet run-code "async page => { await page.locator('fieldset input').nth(1).check(); await page.pdf({ path: '$OUT/card.pdf', printBackground: true, format: 'Letter' }) }"
   grep -ac '/Type */Page\b' $OUT/card.pdf; sips -s format png $OUT/card.pdf --out $OUT/card.png >/dev/null
   ```

3. Every page fits a 320px phone and loads every picture. Expect `0 0` for each path (overflow, broken images) and `404` for an unknown path, whose page is the jungle one.

   ```sh
   quiet resize 320 640
   for page in / /first-visit /primera-visita /nowhere; do quiet goto $URL$page; pw --raw run-code "async page => { for (const image of await page.locator('img').all()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(i => i.decode().catch(() => {})) } return page.evaluate(() => (document.documentElement.scrollWidth - innerWidth) + ' ' + [...document.images].filter(i => !i.naturalWidth).length) }"; done
   text; curl -s -o /dev/null -w '%{http_code}\n' $URL/nowhere; pw screenshot --filename=lost.png
   ```

4. Nothing unconfirmed leaks. Expect no `tel:` link and `noindex`, plus the frame guard. Then fill in fake details in a copy of the site and build that: expect `tel:+12065550123`, the booking link, the plan and one `Dentist` block with `noindex` gone. `lib/practice.ts` in the checkout must stay as it was.

   ```sh
   facts() { curl -s $URL/ | grep -oE 'tel:\+[0-9]+|https://book.example.test|Example Dental Plan|"@type":"Dentist"|noindex' | sort -u; }
   facts; curl -sI $URL/ | grep -i content-security-policy
   BEFORE=$(git hash-object lib/practice.ts); stop; cp -cR . $OUT/site; cd $OUT/site
   sed -i.bak -e 's/published: false/published: true/' -e 's/phone: null,/phone: "+12065550123",/' -e 's|bookingUrl: null,|bookingUrl: "https://book.example.test",|' -e 's/insurancePlans: null,/insurancePlans: ["Example Dental Plan"],/' -e 's/address: null,/address: { street: "1 Test St", city: "Seattle", region: "WA", postalCode: "98101" },/' lib/practice.ts; rm lib/practice.ts.bak
   serve; up; facts; quiet resize 1280 800; quiet goto $URL/; pw screenshot --full-page --filename=published.png
   cd - > /dev/null; [ "$BEFORE" = "$(git hash-object lib/practice.ts)" ] && echo 'checkout untouched'
   pw console error
   ```

A real printer, Safari and Firefox stay unverified.

## Clean up

```sh
pw close; stop
```

The copy with the fake details, the screenshots and `card.pdf` stay in `$OUT`.

## Report

List the journeys driven, the values printed, and the screenshot paths. If the build or start failed, quote `$OUT/build.log` or `$OUT/app.log`.
