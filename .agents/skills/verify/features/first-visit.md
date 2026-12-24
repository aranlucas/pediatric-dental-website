# First-visit rehearsal

A child practises five moments of a dentist visit with jungle friends and stamps a paw for each. When all five are stamped, a "You did it!" message appears.

## Sub-features

- Stamp and unstamp a stop with the keyboard or a tap
- Done message after all five
- Paws on the card match the stamps
- Switch between English and Spanish

## How to get to it (user POV)

From the home page, press "Practice your first visit", or open `/first-visit` or `/primera-visita`.

## Driving it with playwright cli

Preconditions: the shell and baseline from [README.md](README.md).

1. Get there from the home page. Expect `/first-visit`.

   ```sh
   quiet goto "$URL/"; quiet click "getByRole('link', { name: 'Practice your first visit' })"; sleep 1; pw --raw eval "location.pathname"
   ```

2. Stamp four stops with the keyboard. Expect `4 false`: the message waits for the fifth.

   ```sh
   stamp() { pw --raw run-code "async page => { for (const box of (await page.locator('input[data-stop]').all()).slice($1, $2)) { await box.focus(); await page.keyboard.press('Space') } return page.locator('input[data-stop]:checked').count() }"; }
   done_shown() { pw --raw eval "document.querySelector('main [role=status] span').checkVisibility({ visibilityProperty: true, opacityProperty: true })"; }
   stamp 0 4; done_shown
   ```

3. Stamp the last one. Expect `5` and `true`. Look at the picture: five dark paws on the card.

   ```sh
   stamp 4 5; done_shown; pw screenshot --full-page --filename="$EVIDENCE/stamped.png" | grep -F '[Screenshot'
   ```

4. Take one stamp back. Expect `4` and `false`.

   ```sh
   stamp 0 1; done_shown
   ```

5. Switch to Spanish. Expect `0` and `es`: a fresh card in the other language.

   ```sh
   quiet click "getByRole('link', { name: 'Español' })"; sleep 1
   pw --raw eval "document.querySelectorAll('input[data-stop]:checked').length"; pw --raw eval "document.documentElement.lang"
   ```

## Gotchas

- The checkboxes are visually hidden, so an ordinary click on them is refused. Use the keyboard, or click the "I did it!" label.
- The done message is always in the page. Check that it is visible, not that it exists.
