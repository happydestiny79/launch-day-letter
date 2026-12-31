# The Launch Day Letter

A web-based time-travel history game for grades 3–5. **The Launch Day Letter** is a three-level job in **The Chronical Post Office** series: Launch Day, The Moon Landing, and The Return. It is one job, 20–25 minutes, with nine sources, a written reply, a museum label at each level, and a three-level series completion certificate/timeline.

The first job, **The Cypress Grove Letter** (1889), is a separate job in the Chronical Post Office series. This job keeps the same core loop and visual style while moving from Florida's railroad past to its space-age present.

## The job

Nia, a ten-year-old in Titusville, Florida, follows the Apollo 11 mission: the Saturn V launch on July 16, 1969; the lunar module landing on the Moon on July 20, 1969; and the crew's splashdown and recovery on July 24, 1969. Nia wants to write to her cousin Eli in Ohio about what she saw, but she is not sure what to say. The player is a junior courier for the Chronical Post Office, a secret mail service that runs between moments.

The job has three levels:

1. **Launch Day** — the Saturn V lift-off from Kennedy Space Center. The player reads Nia's letter, investigates a letter, a Saturn V drawing, and a Florida map, answers a source-detective question, writes a short letter to Eli, and adds a museum label.
2. **The Moon Landing** — the lunar module at the Sea of Tranquility. The player investigates a letter, a lunar-module drawing, and an Apollo 11 mission map, answers a question, writes a short letter, and adds a museum label.
3. **The Return** — the command capsule's Pacific splashdown and recovery. The player investigates a letter, a splashdown drawing, and a recovery-area map, answers a question, writes a short letter, and adds a museum label.

Completing all three levels adds a series timeline and a series certificate for **The Launch Day Letter series**. Each level seals a museum exhibit with four badges: Primary source, Map + drawing, My letter, and Museum label. The completion screen lists teacher notes and the Florida B.E.S.T. standards connections.

The letter is a fictional story set in a realistic historical context. The drawings and maps are based on real kinds of sources from the mission (1969 photographs, mission reports, and period maps); they are not exact reproductions. Apollo 11 launched on July 16, 1969, landed on the Moon on July 20, 1969, and splashed down in the Pacific near Hawaii on July 24, 1969. A recovery ship and helicopters helped the crew after splashdown.

## What is included

- A three-level core loop: briefing/letter → three sources → source question with retry and explanatory feedback → guided reply letter → museum label → sealed exhibit. The series ends with a timeline and a series certificate.
- Nine sources across the three levels (three per level), each with a caption, a multiple-choice question, a correct answer, and an explanatory insight.
- A guided letter-writing screen at each level with a word bank, a hint, and a check for a greeting, one source fact, and a closing.
- A museum-label task at each level with a short content check and the player's label on the certificate.
- A series completion screen with a three-level timeline, the four badges, the final museum label, the learned list, teacher notes, and a printable series certificate.
- A completion seal and four badges at each level; a printable series certificate at the end.
- Read-aloud for Nia's letter (browser speech synthesis). Read-aloud is not yet available on the briefing, source, label, or completion screens.
- Text-size control (A+), semantic heading structure (one h1 per screen), keyboard-accessible controls, focus management, reduced-motion support, and an automated accessibility smoke in CI across all three levels.
- Progress saved in `localStorage` under `chronical-post-office-launch-v1` so the three levels share one job's progress and Job 1 (Cypress Grove) does not share it.
- Responsive mobile-first layout and a 390×844 browser-viewport test plus a 1440×900 desktop test; phone support is a browser viewport, not a hardware phone.
- Teacher notes and Florida B.E.S.T. standards on the completion screen.
- New inline SVG art: the Saturn V launch, the lunar module/mission map, the splashdown/recovery map, the level strip, the series timeline, and the series certificate. The art follows the project's 11 art rules; a Grok Bot polish pass (#13) is open for final review.

The data-driven app uses a `LEVELS` array and a shared screen/shell, so the three levels keep one consistent loop and completion logic. It is still one job with one `localStorage` key; it is not a multi-job picker or content-pack engine.

## Standards notes

The job is written at grade 4 complexity, with supports that can help grade 3 students and extension opportunities for grade 5.

- Social studies: primary and secondary sources; chronology; geography; space history; Florida history.
- ELA: key details and text-dependent questions; citing evidence; short friendly/informative letter writing.

The completion screen lists `SS.3.A.1.1`, `SS.4.A.1.1`, and `SS.5.A.1.1` (analyze primary and secondary sources) and describes the ELA reading/writing connections. Teachers should map these to their district's current standards and any required local additions.

## Files

- `index.html` — page shell and stylesheet/script links.
- `styles.css` — visual design, layout, responsive rules, reduced-motion support, level/series UI.
- `app.js` — level/source content, state, rendering, checks, speech, and storage.
- `README.md` — this document.
- `decisions.md` — design and scope decisions.
- `quality-audit.md` — gate, rubric, test log, and known limits.
- `STATUS.md` — live URL, playable loop, test results, known bugs, and next step.
- `scripts/playtest.mjs` — full-loop Playwright gate at phone and desktop viewports; drives all three levels and the series completion.
- `scripts/a11y.mjs` — full-loop accessibility smoke across all three levels: accessible names/labels, one h1 per screen, no duplicate IDs, main landmark, keyboard focus, and console errors.
- `.github/workflows/playtest.yml` — CI that runs both gates on the branch build and the live Pages URL.

No build step or runtime dependencies are required. Google Fonts is loaded from the Google Fonts CDN; the game falls back to system fonts if it is unavailable.

## Playtest gate

- `scripts/playtest.mjs` drives all three levels and the series completion start to finish, including a deliberate wrong answer and correct retry.
- It runs at phone 390×844 @2x touch and desktop 1440×900, asserts the per-level completion headings/seals/badges, the series timeline/certificate, certificate text, and print handler (with `window.print` stubbed), and uploads non-blank title/per-level completion/final timeline/certificate/print screenshots as the `shots` artifact.
- `.github/workflows/playtest.yml` runs the gate on the branch build and the live Pages URL, waiting for the Pages build if needed. The live run is the ready gate; the branch run catches PR breakage. A pre-merge live leg can be red on the old one-level headings for a semantic/CI change; judge the PR by the branch leg and the post-merge main run.
- The same workflow runs `scripts/a11y.mjs` on the branch and live builds; it drives all three levels and checks accessible names/labels, one h1 per screen, no duplicate IDs, a main landmark, keyboard focus, and console/page errors.
- `STATUS.md` records the current gate, CI run, screenshot artifact, and known limits.

## Hosting

This is a standalone repository served by GitHub Pages from the repo root. The game is available at:

`https://happydestiny79.github.io/launch-day-letter/`

The Chronical Post Office launcher (`happydestiny79/playable-games`) links to this live URL. To update it, commit and push to `main`; GitHub Pages rebuilds the game.