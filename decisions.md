# Decisions — The Launch Day Letter

## Scope

- Build the three-level job: **Launch Day**, **The Moon Landing**, and **The Return**, one job, 20–25 minutes, grades 3–5, one `localStorage` key (`chronical-post-office-launch-v1`).
- Core loop per level: read a letter → investigate three sources → answer a source question with retry/feedback → write a short reply → write a museum label → seal the exhibit. The series ends with a three-level timeline and a series certificate.
- The first job, **The Cypress Grove Letter** (1889), remains a separate job in the Chronical Post Office series. This job is the space-age follow-on: Florida's railroad past to its Apollo 11 present.
- Nia and Eli are fictional characters. The letter is a story; the drawings/maps are based on real kinds of sources from the mission (1969 photographs, mission reports, and period maps), not exact reproductions. Apollo 11 launched July 16, 1969, landed on the Moon July 20, 1969, and splashed down in the Pacific near Hawaii on July 24, 1969; a recovery ship and helicopters helped the crew. The game says this explicitly.
- The new scenes are a Saturn V launch, a lunar module/mission map, a splashdown/recovery map, a level strip, a series timeline, and a series certificate. The style is the project's bright storybook/painted-semi-realistic inline SVG look; the 11 art rules apply. A Grok Bot polish pass (#13) is the final review.

## Repository

- Standalone repo `happydestiny79/launch-day-letter`; GitHub Pages serves the repo root.
- The launcher in `happydestiny79/playable-games` links to the live URL and no longer stores a copy.
- This is one job with three levels, not a multi-job picker/content-pack engine. The `LEVELS` array and shared shell are the data-driven spine; a shared engine/job picker is only warranted if the series grows beyond a few jobs.

## Grade band and text

- Target text complexity: grade 4, with supports for grade 3 and extension opportunities for grade 5.
- Keep sentences short, use read-aloud for Nia's letter, and provide a word bank and hint.
- The writing tasks are short (one reply letter and one museum label per level), not essays.

## Assessment

- Each level has three multiple-choice source questions with retry and explanatory feedback; no permanent fail.
- The reply check looks for a greeting ("Dear Eli"), one source fact (rocket/launch/moon/Titusville/Kennedy Space Center for launch; lunar module/Sea of Tranquility/Armstrong/Aldrin/July 20 for the moon; splashdown/Pacific/recovery ship/capsule/July 24 for the return), and a closing that includes Nia.
- The museum-label check requires a substantive sentence and a word indicating what the artifact is or what it shows (letter/artifact/shows/tells/source/rocket/moon/launch/space/Titusville/Kennedy/Merritt; moon/lunar module/Tranquility/astronaut; splashdown/Pacific/recovery ship/capsule/parachute).
- These are lightweight checks for a three-level slice, not a claims-about-learning assessment system. The final series completion is reached after all three levels; the return level also sets `seriesComplete` and shows the series timeline/certificate.

## Completion artifact

- Each level seals a museum exhibit with the level's certificate, a short completion statement, the four skill badges, the seal date, and the player's museum label.
- The final level seals the **series** exhibit: a three-level timeline, the series certificate for **The Launch Day Letter series**, the final label/letter summary, the four badges, the learned list, teacher notes, and a "Play the series again" action.
- A "Print certificate" button calls the browser print dialog. Print CSS hides the topbar, footer, completion head/seal/badges, museum case, label card, learned list, teacher details, and actions, leaving the certificate and label on a white page.
- No account, name, or server data is collected; the certificate is generated from the current game state and printed locally.

## Accessibility

- Every screen has one h1 for its primary task; the render routine focuses that h1.
- CI runs `scripts/a11y.mjs` on the branch and live builds; it drives all three levels and the series completion and checks accessible names/labels, one h1, no duplicate IDs, a main landmark, keyboard focus, and console/page errors.
- The smoke is automated, not a full screen-reader/real-device/audio audit; those remain known limits.

## Technical choices

- Standalone repo with the game at the root, so it has its own Pages URL and can evolve independently of the launcher. The game remains a self-contained job with its own `index.html`, `styles.css`, `app.js`, README, decisions, audit, STATUS, and test script.
- Data-driven `LEVELS` array with a shared render/state/shell; per-level content is grouped with the level object. This is the refactor that makes the three levels maintainable without a separate app per level.
- Distinct `localStorage` key (`chronical-post-office-launch-v1`) so the job does not read or overwrite Cypress Grove progress. The three levels share the key because they are one job.
- Shared visual language from the bright storybook redesign: same CSS, rounded cards, inline SVG scenes, a level strip, a series timeline, a completion seal/badges, and a series certificate.
- Static HTML, CSS, and vanilla JavaScript. No build step or runtime framework, so GitHub Pages can serve it directly.
- Single-page app with screens rather than a backend.
- Mobile-first layout, keyboard access, focus management, text-size control, and reduced-motion support.
- Read-aloud uses the browser's speech synthesis for Nia's letter only; recorded narration and read-aloud on the briefing/sources/label/completion are later polish.
- The new inline SVG art is generated in `app.js`; palette/layout/sizing live in `styles.css`. The visual CSS was updated in the same pass as the art, and the art was checked against the 11 rules; the Grok Bot polish pass (#13) is the final review.

## Visual direction

- Bright storybook palette with rounded cards, strong inline SVG scenes, a completion seal, and four badges; no stock assets.
- New scenes: a Saturn V rocket at a launch pad, a lunar module/mission map, a splashdown/recovery map, a level strip, a series timeline, and a series certificate. The earlier scenes remain the Saturn V launch, the Florida map, and the mini postal plane.
- Keep the illustration style consistent across future jobs so the game feels like one world. The polish pass (#13) is for any art/copy refinements the review finds.

## Deliberately not in this slice

- A unified job picker or shared content-pack engine for multiple jobs; each job is still a separate static folder/job. A shared engine would reduce duplication if the series grows beyond a few jobs.
- More jobs, eras, or grade bands.
- A teacher dashboard, accounts, or standards-reporting.
- Full audio narration, original music, or a large custom illustration set beyond the inline SVG scenes.
- Read-aloud on the briefing/sources/label/completion screens (only Nia's letter is covered).
- Branching narrative or a large content library.
- A full screen-reader/real-device/a11y audit or a real-device pass (the CI smoke and browser viewports are automated).

## Next logical steps

1. Grok Bot polish pass #13 for the new art/level/series UI and the 11 art rules; update the build/CI/STATUS/quality-audit if the polish changes art/copy.
2. Extend read-aloud to the briefing, each source, the label, and the completion summary.
3. Add a shared engine/content pack and job picker only if the series grows beyond a few jobs.
4. Replace the lightweight writing checks with a teacher-reviewed rubric or short constructed-response review.
5. Test on real tablets and Chromebooks; tune reading load and writing time.