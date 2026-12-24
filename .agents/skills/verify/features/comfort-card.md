# Comfort card

A family picks the things that help their child and prints one card for the dentist. Only the picked wishes are printed. With nothing picked, all of them are printed, to tick by hand.

## Sub-features

- Pick wishes
- Print one page with only the picked wishes
- Print a blank card
- Print button

## How to get to it (user POV)

Scroll to "Make your comfort card" at the end of `/first-visit`.

## Driving it with playwright cli

Preconditions: the shell and baseline from [README.md](README.md).

1. Print with one wish picked. Expect `1` page. Open the PDF: the lion, "Show me the tools first" only, a line for the name, no buttons.

   ```sh
   quiet goto "$URL/first-visit"; quiet check "getByRole('checkbox', { name: 'Show me the tools first' })"
   card() { quiet run-code "async page => { await page.pdf({ path: '$EVIDENCE/$1.pdf', printBackground: true, format: 'Letter' }) }"; grep -ac '/Type */Page\b' "$EVIDENCE/$1.pdf"; }
   card card
   ```

2. Print with nothing picked. Expect `1` page with all seven wishes.

   ```sh
   quiet reload; card blank-card
   ```

3. Press the print button. Expect `1`: the browser's print dialog was asked for once.

   ```sh
   pw --raw run-code "async page => { await page.evaluate(() => { window.prints = 0; window.print = () => { window.prints++ } }); await page.getByRole('button', { name: 'Print my card' }).click(); return page.evaluate(() => window.prints) }"
   ```

## Gotchas

- `page.pdf()` uses the print styles, but it is not a printer. Say so in the report.
- Step 3 replaces `window.print`, because a real dialog would block the headless browser.
