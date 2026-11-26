# SamosirGo frontend automation

The browser scenario uses Playwright with Cucumber.js. Install dependencies and the Chromium browser once:

```sh
npm install
npx playwright install chromium
```

Run all scenarios:

```sh
npm test
```

Run only the smoke-tagged scenarios:

```sh
npm run test:smoke
```

Run any tag:

```sh
npm run test:tag -- "@saved-destination"
```

Set `BASE_URL` to test another deployment. Set `HEADLESS=false` to show the browser.
