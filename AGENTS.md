# Project rules

- Verify with `pnpm check`. First time only: `pnpm exec playwright install --only-shell chromium`. It does not cover Firefox, Safari, real printing, or image and layout appearance.
- A new test needs a specific behavior, a credible mistake it catches, and an independently justified expected result. Test contracts, not internal structure, and don't repeat implementation logic in assertions or mocks. Never delete or weaken a failing test to make the suite pass. Remove temporary test scaffolding when the investigation ends.
