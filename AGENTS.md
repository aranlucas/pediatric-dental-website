# Repository guidance

## Tests

- Before adding a test, name the specific behavior it protects, a credible mistake it would catch, and the expected result. Justify that result independently using a requirement, a documented contract, or an externally observable example.
- Prefer small, fast, reliable tests with failure messages that help locate the problem. Use integration or end-to-end tests for interactions an isolated test cannot establish.
- Test observable contracts and avoid assertions tied to incidental implementation details. Do not reproduce production logic in assertions or mocks.
- Label temporary scaffolding as such and remove it when the investigation ends. Keep checks that serve as maintainable regression tests.
- Never delete or weaken a failing test to make the suite pass.

## Verify locally

Run `pnpm check` (about 20 seconds). It runs ESLint, the type check, the Vitest unit tests, then `next build` and the Playwright browser tests (`e2e/`) against the production build on a random local port. CI runs the same command.

- First time only: `pnpm exec playwright install --only-shell chromium`.
- Not covered: Firefox and Safari, real printing (print CSS is checked with emulated print media), and image or layout appearance.
