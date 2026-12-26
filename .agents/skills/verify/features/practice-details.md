# Practice details

Every fact about the practice lives in `lib/practice.ts`. A `null` value hides whatever depends on it, and `published: false` asks search engines to stay away, so a family never sees a made-up phone number.

## Sub-features

- Unconfirmed details stay hidden
- Confirmed details show up: call, book, address, plans
- Search engines: `noindex` until published, one `Dentist` block after

## How to get to it (user POV)

The home page: the header, "Insurance and costs" and "Visit us".

## Driving it with playwright cli

Preconditions: the shell and baseline from [README.md](README.md).

1. Look for leaks on the site as it is. Expect `noindex` only, then the frame guard with `frame-ancestors 'none'`.

   ```sh
   facts() { doctor >/dev/null && curl -fsS -m 10 "$URL/" | grep -oE 'tel:\+[0-9]+|https://book.example.test|Example Dental Plan|"@type":"Dentist"|noindex' | sort -u; }
   facts && curl -fsSI -m 10 "$URL/" | grep -i content-security-policy
   ```

2. Fill in fake details in a second copy, build it and serve it. Every path below is inside `$RUN`. Expect `5` changed lines, `200`, a clean doctor, then `"@type":"Dentist"`, the plan, the booking link and `tel:+12065550123`, with `noindex` gone.

   ```sh
   doctor && copy "$RUN/filled" && sed -e 's/published: false/published: true/' -e 's/phone: null,/phone: "+12065550123",/' -e 's|bookingUrl: null,|bookingUrl: "https://book.example.test",|' -e 's/insurancePlans: null,/insurancePlans: ["Example Dental Plan"],/' -e 's/address: null,/address: { street: "1 Test St", city: "Seattle", region: "WA", postalCode: "98101" },/' "$ROOT/lib/practice.ts" > "$RUN/filled/lib/practice.ts" &&
   changes=$(diff "$ROOT/lib/practice.ts" "$RUN/filled/lib/practice.ts" | grep -c '^>') && echo "$changes" && [ "$changes" = 5 ] &&
   build "$RUN/filled" build-filled && stop && serve "$RUN/filled" && doctor && facts
   ```

3. Look at the page a family would see. Expect `(206) 555-0123` and `https://book.example.test/`, then open the picture.

   ```sh
   quiet goto "$URL/"; pw --raw eval "document.querySelector('#visit dl a[href^=tel]').innerText"; pw --raw eval "document.querySelector('#visit a[href*=book]').href"
   pw screenshot --full-page --filename="$EVIDENCE/published.png" | grep -F '[Screenshot'
   ```

4. Check that the checkout was left alone. Expect `checkout untouched`.

   ```sh
   git -C "$ROOT" diff --quiet HEAD -- lib/practice.ts && echo 'checkout untouched'
   ```

## Gotchas

- Run this file last. It leaves the filled-in copy running; clean-up removes it.
- If `lib/practice.ts` is part of your change, commit it first or step 4 reports your own edit.
- When a real value replaces a `null`, step 1 finds it. That is right once the value is confirmed.
