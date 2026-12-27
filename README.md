# Little Smiles Pediatric Dentistry

Help families rehearse a first dental visit in English or Spanish. Children can make a comfort card to print and bring to the appointment. Next.js prerenders every page. The site collects no data and the build needs no environment variables.

![A group of friendly jungle animals welcomes families to Little Smiles.](public/art/share.jpg)

- `/`: the practice page
- `/first-visit` and `/primera-visita`: a rehearsal for children in English and Spanish, ending in a comfort card to print. The words for both are in [`lib/first-visit.ts`](lib/first-visit.ts). Choices are never stored, so switching language starts a fresh card.

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # lint, typecheck, unit tests, then build and browser tests
```

## Before launch

Practice details live in [`lib/practice.ts`](lib/practice.ts). Anything set to `null` stays hidden, along with the buttons that depend on it. Fill in each value once it is confirmed.

- [ ] `name`, `tagline`: is this the real practice name?
- [ ] `phone`: turns on the Call buttons
- [ ] `address`: turns on the address and directions link
- [ ] `hours`
- [ ] `bookingUrl`: turns on the Book buttons. Leave it `null` if visits are booked by phone only.
- [ ] `insurancePlans`
- [ ] `siteUrl`: the final domain
- [ ] Dr. Yani's full name, credentials and biography (`components/TeamSection.tsx`)
- [ ] A real photo of Dr. Yani, and of the office if you want one
- [ ] Whether the practice offers sedation, emergency visits, payment plans or parking. The original template claimed all of these, so they were removed until someone confirms them.
- [ ] A fluent speaker has read the Spanish page
- [ ] `published: true`, last. Until then the page tells search engines not to index it.

## Images

`assets/jungle-banner.png` is the original painting and is never served. `pnpm images` encodes the versions the site uses. Commit the results.
