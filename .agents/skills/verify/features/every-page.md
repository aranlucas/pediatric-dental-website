# Every page

All pages fit a small phone and load their pictures. An unknown address shows a friendly jungle page, in both languages, with a way home.

## Sub-features

- No sideways scrolling at 320px
- Every picture loads
- 404 page
- Clean browser console

## How to get to it (user POV)

`/`, `/first-visit`, `/primera-visita`, and any address that does not exist.

## Driving it with playwright cli

Preconditions: the shell and baseline from [README.md](README.md).

1. Open each page at 320px and scroll to each picture. Expect `0 0` four times: overflow in pixels, then broken pictures.

   ```sh
   quiet resize 320 640
   fits() { quiet goto "$URL$1"; pw --raw run-code "async page => { for (const image of await page.locator('img').all()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(i => i.decode().catch(() => {})) } return page.evaluate(() => (document.documentElement.scrollWidth - innerWidth) + ' ' + [...document.images].filter(i => i.naturalWidth === 0).length) }"; }
   fits /; pw screenshot --full-page --filename="$EVIDENCE/home-phone.png" | grep -F '[Screenshot'
   fits /first-visit; fits /primera-visita; fits /nowhere
   ```

2. Read the unknown page. Expect the English and Spanish sentences and "Back to the start", then `404`.

   ```sh
   pw --raw eval "document.querySelector('main').innerText" && doctor >/dev/null && curl -sS -m 10 -o /dev/null -w '%{http_code}\n' "$URL/nowhere"
   pw screenshot --filename="$EVIDENCE/lost.png" | grep -F '[Screenshot'
   ```

3. Go home from it. Expect `/`.

   ```sh
   quiet click "getByRole('link', { name: 'Back to the start' })"; sleep 1; pw --raw eval "location.pathname"
   ```

4. Open the pages again at desktop size. Expect `Errors: 0` for each.

   ```sh
   quiet resize 1280 800
   for page in / /first-visit /primera-visita; do quiet goto "$URL$page"; pw console error | grep Total; done
   ```

## Gotchas

- Most pictures load lazily. Scroll to them first, or they look broken in a full-page picture.
- The unknown page itself logs one console error, for its own 404.
