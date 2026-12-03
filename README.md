# Karim Selim, portfolio

macOS-style desktop and iOS-style phone portfolio. Based on [playground-macos](https://github.com/Renovamen/playground-macos) by Xiaohan Zou (MIT, see `LICENSE-playground-macos`).

Content lives in `src/data/content.ts`. Screens under 768px wide show the iOS home screen, wider screens show the macOS desktop.

```
pnpm install
pnpm dev
pnpm build
```

## How it is put together

- `src/pages/Desktop.tsx` is the shell for both layouts. `src/configs/apps.tsx` lists the apps; each app window is loaded on demand (`React.lazy`) and warmed up when the browser is idle, so the first load only ships the shell. The laptop dock is its own chunk and is not downloaded on phones.
- Phone views live in `src/components/portfolio/`, laptop apps in `src/components/apps/`.
- Text for the notes, case studies and skills lives in `src/data/` and `src/configs/`, not in the components.

## Checks before a release

- `pnpm build` must pass, and the main chunk should stay small (about 300 KB, 97 KB gzip at the time of writing). Check the size lines in the build output.
- Open every app at 390px and 1440px, in light and dark.
- Run axe-core on the laptop login screen, the laptop desktop and the phone home. All three were at 0 issues when this was written.

## End-to-end tests

`pnpm test` builds the site and runs the Playwright suite in Chromium, Firefox and WebKit: phone apps open, page dots, the calculator, laptop login and windows, accessibility on the login screen, and a check that the case-study text matches the CV. First run: `pnpm exec playwright install --with-deps`.
