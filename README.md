# Next.js + Playwright + k6 starter

A small booking form with the test setup I would add to a React or Next.js app.

- Playwright end-to-end tests on desktop and mobile viewports, with a page object
- API validation test and a network-failure test
- GitHub Actions workflow that type-checks and runs the tests on pull requests and pushes to main
- k6 load test with pass/fail thresholds

## Run it

```bash
npm ci
npx playwright install chromium
npm run test:e2e
```

Load test (needs [k6](https://k6.io) and the app running with `npm run build && npm run start`):

```bash
k6 run load/bookings.js
```

This is a demo app. Bookings are validated but not stored.

## More

Starter kits and templates: [stackwright.gumroad.com](https://stackwright.gumroad.com/)
