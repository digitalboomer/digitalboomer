# Accessibility testing

`npm run a11y` tests the whole site against WCAG 2.2, Levels A and AA. Run it before a usability test, a presentation, or after any change to colours, layout or the practice screens.

## How to run it
1. Start the site: `npm run dev` (it must answer at http://localhost:3000).
2. In a second terminal: `npm run a11y` (about 15–20 minutes) or `npm run a11y -- --quick` (light theme, pages only, about 3 minutes).
3. The last line says `No problems found.`, or lists each problem. Details are in `a11y-results/report.json` (not committed).

It uses the Chrome or Edge installed on the computer (`playwright-core` downloads no browser). Another browser: `npm run a11y -- --browser=msedge` or `--browser="C:\path\to\chrome.exe"`. Another address, e.g. the live site: `npm run a11y -- --base=https://digitalboomer.github.io/digitalboomer` (useful after a deploy). Only some checks, e.g. after fixing one lesson: `npm run a11y -- --only=block` (every address or window name that contains the text, all three themes, about 1 minute; skips the layout checks).

## On every push
The deploy workflow (`.github/workflows/deploy.yml`) runs the quick test on the built site before publishing it. If it finds a problem, the site is not published and the live site stays as it was: open the failed run on GitHub (Actions tab), read the "Accessibility test" step, and download `a11y-report` for the details. Fix it, check it with `npm run a11y -- --only=<page>`, and push again. The full test (dark and high-contrast themes, every practice lesson) still has to be run by hand.

## What it checks
| Check | WCAG | How |
| --- | --- | --- |
| Everything axe-core can test (contrast, names, labels, roles, focus, target size, …) | 2.0 / 2.1 / 2.2 A and AA | 26 pages, the help, settings, QR, word and leave windows, 7 text lessons step by step, one practice lesson per messaging app, email service, social network and bank step by step with "Show me" on, 5 block lessons; light, dark and high contrast |
| Reflow | 1.4.10 | 11 pages at 320 px wide and at 200 % zoom: the page must not scroll sideways |
| Text spacing | 1.4.12 | Same pages with line height 1.5, letter spacing 0.12 em, word spacing 0.16 em, paragraph spacing 2 em: no text may be cut off |
| Reduced motion | 2.3.3 | A finished lesson with "reduce motion" on: no confetti, no endless animation |

The simulated app screens copy real apps: their shortened chat previews and the computer screen that scrolls sideways inside its own frame (allowed for two-dimensional content) are reported as notes, not failures.

## What it cannot check
Screen readers, read aloud, plain language and real users: see the manual checklist in the accessibility report (Claude Docs, "Digital Boomer: Accessibility Report"). Automated tools find only part of all barriers.

## Results so far
- 1 Dec 2026: team test V7 (Playwright + axe-core 4.14.1, one lesson) found 10 violations; all fixed.
- 1 Dec 2026: full-site scan found 18 more issues (mostly brand colours in practice screens); all fixed. Statement on the Accessibility page updated.
- 2 Dec 2026: `npm run a11y` added with the reflow, text-spacing and reduced-motion checks. Its first full run: reflow, zoom, text spacing and reduced motion pass on every page; it found 2 more colour problems (iMessage red "Block Contact", LINE green "Block" button in the block lessons); both fixed.
