# Known bugs

The state of this site as it is, written down before the test suite was added.
Each entry says what breaks, how to see it and which test covers it. Bugs that
are still open are marked `test.fail()` in the suite, so the run stays green
while the bug is there and goes red the moment someone fixes it without
deleting the test.

| ID | Severity | What breaks | Test |
| --- | --- | --- | --- |
| BUG-1 | High | On a machine set to a light theme, inherited text is `#171717` on a `#050505` background | fixed on `feat/playwright-suite`, covered by `home.spec.ts` |
| BUG-2 | Medium | The work gallery renders nothing on the server; the four cards only appear after JavaScript runs | `known-bugs.spec.ts` |
| BUG-3 | Low | The 404 page has no `h1`; the code is a `p` element | `known-bugs.spec.ts` |
| BUG-4 | Low | The about portrait is still the placeholder `/assets/images/portrait.svg` | `known-bugs.spec.ts` |
| BUG-5 | Low | Three.js logs a deprecation warning for `THREE.Clock` on every home page load | not covered (warning, not an error) |
| BUG-6 | Low | `siteConfig.url` and `metadataBase` point at `https://karim-selim.vercel.app`, which is the other portfolio | not covered |

## BUG-1 Light theme text is invisible — fixed

Fixed in `app/globals.css`: the site is one dark palette now, so the operating
system setting no longer repaints the foreground. The regression test lives in
`home.spec.ts` ("text stays readable when the system asks for a light theme").


**Steps:** set the operating system to a light theme, open `/contact`.
**Expected:** the page looks like it does everywhere else.
**Actual:** `next-themes` puts `class="light"` on `<html>`, `:root` flips
`--foreground` to `#171717`, but `body` keeps its hard-coded `#050505`
background. Any text that inherits its colour instead of setting one is dark on
dark. Contrast is about 1.05:1.
**Cause:** `app/globals.css` defines a light palette that nothing else uses, and
the theme provider is wired up with no toggle and no `.light` rules.

## BUG-2 The gallery is client-only

**Steps:** open `/` with JavaScript turned off.
**Expected:** the case study cards are in the HTML.
**Actual:** `GalleryRow` returns `null` until `hasMounted` is true, so the whole
`#work` section is missing from the server-rendered page. Crawlers that do not
run JavaScript and visitors on a slow connection see a home page with no work
on it, then a large layout jump.

## BUG-3 The 404 page has no `h1`

**Steps:** open `/anything`.
**Expected:** one top-level heading, like every other page.
**Actual:** the `404` is a `p` element, so the page has no `h1` at all.

## BUG-4 The portrait is a placeholder

**Steps:** scroll to the about section.
**Expected:** Karim's portrait.
**Actual:** `features/home/components/About/About.tsx` loads
`/assets/images/portrait.svg`; the comment in the file says to swap it when the
final portrait is ready.
