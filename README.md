# The Launch Day Letter

A web-based time-travel history game for grades 3–5. This is the second vertical slice in **The Chronical Post Office** series: one eight-minute Florida job set in Titusville in 1969, during the Apollo 11 launch.

The first job, **The Cypress Grove Letter** (1889), is a separate job in the Chronical Post Office series. This job keeps the same core loop and visual style while moving from Florida's railroad past to its space-age present.

## The job

Nia, a ten-year-old in Titusville, Florida, watched the Apollo 11 launch on July 16, 1969. A giant Saturn V rocket lifted off from the Kennedy Space Center on Merritt Island, and the sky lit up. Nia wants to write to her cousin Eli in Ohio, but she is not sure what to say about the launch. The player is a junior courier for the Chronical Post Office, a secret mail service that runs between moments.

The player:

1. Reads Nia's letter to the Post Office.
2. Investigates three sources: the letter, a drawing of the Saturn V rocket at a launch pad, and a map of Florida showing Titusville and the Kennedy Space Center.
3. Answers a short source-detective question for each source, with retry and explanatory feedback.
4. Helps Nia write a short letter to Eli.
5. Writes a museum label, seals the exhibit, and prints a completion certificate.

The letter is a fictional story set in a realistic historical context. The rocket drawing is based on 1969 photographs of the Saturn V; the map is a stylized map of Florida. Apollo 11 launched on July 16, 1969.

## What is included

- One complete core loop: letter → sources → written reply → museum exhibit.
- Three sources with multiple-choice questions, gentle retry, and short explanatory feedback.
- A guided letter-writing screen with a word bank, hint, and a check for a greeting, one source fact, and a closing.
- A museum-label task with a short content check.
- A completion certificate with the player's museum label and a print button; the print stylesheet shows only the certificate and label.
- Read-aloud for Nia's letter (browser speech synthesis).
- Text-size control (A+).
- Semantic heading structure (one h1 per screen) and an automated accessibility smoke in CI across the full loop.
- Progress saved in `localStorage` under a separate key, so Job 2 does not share progress with Job 1.
- Responsive mobile-first layout and keyboard-accessible controls.
- Teacher notes and Florida B.E.S.T. standards on the completion screen.

## Standards notes

The job is written at grade 4 complexity, with supports that can help grade 3 students and extension opportunities for grade 5.

- Social studies: primary and secondary sources; chronology; geography; space history; Florida history.
- ELA: key details and text-dependent questions; citing evidence; short friendly/informative letter writing.

The completion screen lists `SS.3.A.1.1`, `SS.4.A.1.1`, and `SS.5.A.1.1` (analyze primary and secondary sources) and describes the ELA reading/writing connections. Teachers should map these to their district's current standards and any required local additions.

## Files

- `index.html` — page shell and stylesheet/script links.
- `styles.css` — visual design, layout, responsive rules, reduced-motion support.
- `app.js` — content, state, rendering, checks, speech, and storage.
- `README.md` — this document.
- `decisions.md` — design and scope decisions.
- `quality-audit.md` — gate, rubric, test log, and known limits.
- `STATUS.md` — live URL, playable loop, test results, known bugs, and next step.
- `scripts/playtest.mjs` — full-loop Playwright gate at phone and desktop viewports.
- `scripts/a11y.mjs` — full-loop accessibility smoke: accessible names/labels, one h1 per screen, no duplicate IDs, main landmark, keyboard focus, and console errors.
- `.github/workflows/playtest.yml` — CI that runs both gates on the branch build and the live Pages URL.

No build step or runtime dependencies are required. Google Fonts is loaded from the Google Fonts CDN; the game falls back to system fonts if it is unavailable.

## Playtest gate

- `scripts/playtest.mjs` drives the full loop start to finish, including a deliberate wrong answer and correct retry.
- It runs at phone 390×844 @2x touch and desktop 1440×900, asserts the completion heading, seal, four badges, certificate text, and print handler (with `window.print` stubbed), and uploads non-blank title/completion/certificate/print screenshots as the `shots` artifact.
- `.github/workflows/playtest.yml` runs the gate on the branch build and the live Pages URL, waiting for the Pages build if needed.
- The same workflow runs `scripts/a11y.mjs` on the branch and live builds; it drives the full loop and checks accessible names/labels, one h1 per screen, no duplicate IDs, a main landmark, keyboard focus, and console/page errors.
- `STATUS.md` records the current gate, CI run, screenshot artifact, and known limits.

## Hosting

This is a standalone repository served by GitHub Pages from the repo root. The game is available at:

`https://happydestiny79.github.io/launch-day-letter/`

The Chronical Post Office launcher (`happydestiny79/playable-games`) links to this live URL. To update it, commit and push to `main`; GitHub Pages rebuilds the site.