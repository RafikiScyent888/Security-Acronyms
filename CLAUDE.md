# Security+ Acronym Arcade — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere.

## What this is

A static study site for the acronyms of CompTIA Security+ (SY0-701): a dashboard (`index.html`) and five pages (`pages/flashcards.html`,
`match.html`, `memory.html`, `test.html`, `blitz.html`), the acronyms in `js/acronyms-data.js`, the shared engine in
`js/common.js` and `css/styles.css`. A light/dark button (`js/theme.js`, in the head so the first paint is right) under the program-wide key `cwp:theme`, shared with the test banks and every other acronym site; until the student presses it the page follows the device, live. GitHub Pages serves `main`. Four acronym sites and Windows-Linux-Commands run this
engine; a fix to one usually belongs in all of them.

## The accreditation pass (14 December 2026)

The owner asked what was next for accreditation and said yes to the program footer on every site. Every page was measured as it
opens (desk and phone), after every press, with every control reached by Tab and hovered, on a device set to dark, in each chosen theme,
and for footers, covers, overlap, width and outside fetches. Before: 0 of 380 runs under the floor as pages opened in light, but 112 of 761 in dark (a device set to dark, or dark chosen): the disclaimer, this footer and the Flashcards keyboard note at the foot of a long page lay on the browser's white canvas below the fixed sky, 1.2:1; and 15 kinds more after presses.
- **The program footer** on all six pages. The site's own disclaimer and copyright line stay, as an `<aside class="site-footer">`
  before it (a page has one footer, with the program's words); `footer.site-footer` rules became `.site-footer`.
- **The toast never sits on words or a control** (`placeToast` in `js/common.js`). It was pinned to the bottom of the window,
  so on Flashcards "Deck shuffled" lay over "Show my lists" and "Lists cleared" over "Clear my lists" (their words read as
  1.12:1 for the two seconds a student looks there). It tries the bottom, then the top, then under the top bar, and takes the
  first spot covering nothing; it looks again once the page settles (a handler that moves focus scrolls the page) and whenever
  the page scrolls while it shows.
- **The keyboard note** (`.center-note`) sits on the ghost buttons' plate: the sky is fixed to the window and deepest at its
  foot, where the Flashcards note was 6.71:1.
- Under the fixed sky the page is the sky's deepest shade, not white (a whole-page capture, or a phone pulled past the end).
- **The light/dark choice under the program's key.** CySA-Acronyms moved to `cwp:theme` so that "a student who chooses light
  on the Security+ acronyms should not have to choose it again on CySA+", but this site still kept its own `secacr:theme`:
  a choice made here didn't carry, and one made elsewhere didn't arrive. It now reads and writes `cwp:theme` (CySA's words
  ported), and a choice saved under `secacr:theme` is still honoured while `cwp:theme` holds nothing.
  `verify/themekey.mjs` checks it on every page (the old site fails 25 checks).
- The README's tile colours as they are (the tiles were made AAA earlier; the table wasn't updated).
- The engine's own checks (`verify/contrast.mjs`, `flashcards.mjs`, `pause.mjs`, `test-history.mjs`, `test-page.mjs`, `theme.mjs`)
  name the browser from `CHROME`, falling back to `/opt/pw-browsers/chromium` (they named the November rebuild's old path).

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`bash verify/all.sh` runs the program's tools on every page (see CySA-Sims' and Network-Sims' CLAUDE.md for how each works and
was calibrated) and then the engine's own checks above. `aaa-click.mjs` here waits for a toast to go before its next press (a toast
timing out halfway through the next press's measurement read as 1.04:1); calibrated: the old Flashcards pages still fail and `themekey.mjs`.
