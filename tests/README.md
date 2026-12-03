# End-to-end tests

Playwright, TypeScript, page objects, two viewports. The suite runs against a
production build of this site.

```bash
npm run test:e2e          # build, start, test, tear down
npm run test:e2e:headed   # same, with a visible browser
npm run test:e2e:report   # open the last HTML report
```

Against a server that is already running:

```bash
BASE_URL=http://localhost:3000 npx playwright test
```

If Playwright's own browsers are not installed, point the runner at a local
Chrome: `CHROME_PATH=/usr/bin/google-chrome npx playwright test`.

## Layout

```
tests/e2e/
  fixtures.ts          console error collector
  pages/               one page object per route
  components/          header and footer objects
  *.spec.ts            the tests
```

`known-bugs.spec.ts` holds the tests for bugs that are still open. They are
marked `test.fail()`, so the run passes while the bug exists and fails once it
is fixed and the marker is stale. Every entry is written up in
[KNOWN-BUGS.md](../KNOWN-BUGS.md).

## What is covered

- Home: title, `h1`, hero, all four cards, card links, the 3D canvas on
  desktop and its absence on a phone, the call to action.
- Navigation: desktop nav, logo, mobile menu open/close/navigate, scroll lock
  behind the menu, Escape, scroll reset on a route change, footer links.
- Work: the list, one card per case study, every case study's own content,
  stats, bug list, external links, back link, the next-case-study cycle, an
  unknown slug answering 404.
- Contact: the three links and their targets.
- Not found: status code, copy, way back, the header staying usable.
- Layout: no horizontal overflow at 390, 768 and 1440 on every route, the
  pinned gallery on desktop and the stacked one on a phone.

## CI

`ci/github-workflows/playwright.yml` is the workflow, ready to move to
`.github/workflows/playwright.yml`. It is kept outside that folder because the
token that pushes to this repository has no `workflow` scope, so a push that
touches `.github/workflows/` is rejected.
