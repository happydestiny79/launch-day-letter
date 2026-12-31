# Quality audit — The Launch Day Letter v0.4

Three-level job: **Launch Day**, **The Moon Landing**, and **The Return**, one job, 20–25 minutes, grades 3–5. v0.4 adds the Level 2/3 content, the data-driven `LEVELS` refactor, the level strip/series timeline/certificate UI, the new inline SVG art, and the playtest/a11y gates across all three levels and the series completion. Built and smoke-tested in a real browser at desktop and at a 390×844 phone viewport via CI.

## Gates

- Gate 0 — Minimum playable: **pass**. Fresh start → title/briefing → letter → three sources → source question with retry → reply → museum label → sealed exhibit, repeated for all three levels → series timeline/certificate. No dead ends observed.
- Gate 1 — Vertical slice: **pass**. Title/onboarding, core loop, progression hook (level strip, completed levels, series completion), a polished museum/completion moment (seal, badges, timeline, certificate), exit, and basic persistence (`localStorage`; title/continue/play again) are present.
- Gate 2 — Commercial hardening: **partial**. The completion certificate/print, heading fixes, a11y smoke, new art/level/series UI, and data-driven refactor are in place, but real-device testing, recorded audio, a full accessibility audit, and the Grok Bot polish pass (#13) are not complete. The automated a11y smoke is not a full screen-reader/real-device pass. This is not a commercial-readiness claim.

## 10-dimension rubric (0–10, v0.4)

| Dimension | Score | Notes |
|---|---:|---|
| Playability | 9 | Three levels and the series completion; clear next actions; retry on source questions; no dead ends. |
| Scope tightness | 8 | One job, three levels; series scope extends beyond this slice; no multi-job picker/content-pack engine. |
| Satisfying feel | 9 | Per-level museum payoff, seals/badges, series timeline/certificate; no custom audio or animation pass yet. |
| Visual/audio quality | 9 | New Saturn V/lunar-module/splashdown art, level strip, timeline, certificate, bright storybook palette; browser speech only, no recorded audio/music; Grok Bot polish #13 pending. |
| Performance | 9 | Static files, no heavy runtime; not instrumented on low-end devices. |
| Bug-free/stability | 8 | All three levels, wrong-answer retry, and series completion tested; edge cases (long text, storage unavailable) not exhaustively tested. |
| Progression/retention | 9 | Three-level series, progression/persistence, series complete and replay; no unified job picker/content-pack engine yet. |
| Accessibility/controls | 9 | Semantic headings (one h1 per screen), keyboard buttons, focus management, text-size control, reduced motion; automated a11y smoke across all levels, but a full screen-reader/real-device/audit is still needed. |
| Technical debt/maintainability | 8 | Data-driven `LEVELS` refactor; separate job folder still duplicates CSS/app from Job 1; a shared engine/job picker would reduce duplication as the series grows. |
| Commercial readiness signals | 6 | Vertical slice with printable completion certificates/teacher artifact; no monetization, store, or teacher/admin surface. |

**Average:** 8.6. No dimension below 5. Gate 2 is not claimed.

## Visual direction

- Bright storybook palette with rounded cards, strong inline SVG scenes, a completion seal, four badges, and a series timeline/certificate; no stock assets.
- New scenes: a Saturn V rocket at a launch pad, a lunar module/mission map, a splashdown/recovery map, a level strip, a series timeline, and a series certificate. The earlier scenes remain the Saturn V launch, the Florida map, and the mini postal plane.
- The art follows the project's 11 rules: painted/semi-realistic inline scenes, a named look, no stock assets, consistent sizes, no invented metrics/quotes/logos, no purple-blue/glow/gloss/orb/emoji shortcuts, one moment of color, real subjects, and a second pair of eyes. The Grok Bot polish pass (#13) is the final review; polish may change art/copy.
- The visual CSS was updated in the same pass as the new art; the level strip/timeline/certificate markers and computed styles were verified after a fresh reload, not just the markup presence.

## Test log (v0.4)

- Local desktop flow passed: title, briefing, letter, three levels (letter/drawing/map each), nine source questions with a deliberate wrong answer and correct retry, reply letters, museum labels, per-level sealed exhibits, the series timeline/certificate, and print; no horizontal overflow; 0 console/page errors.
- The full-loop Playwright gate (`scripts/playtest.mjs`) drives all three levels and the series completion at 390×844 @2x touch and 1440×900; it asserts the per-level completion headings/seals/badges, the series timeline/certificate, certificate text, and the print handler (with `window.print` stubbed), and uploads non-blank title/per-level completion/final timeline/certificate/print screenshots.
- The full-loop a11y smoke (`scripts/a11y.mjs`) drives all three levels and the series completion at both viewports; one h1 per screen, accessible names/labels, no duplicate IDs, a main landmark, keyboard focus, and 0 console/page errors.
- Separate `localStorage` key: with Job 1 (Cypress Grove) set to complete and the Launch Day Letter key cleared, the job shows its own title and does not show Job 1's completion.
- Phone viewport (390×844): CI full-loop test at 390×844 @2x touch; this is a browser viewport, not a hardware phone.
- Live GitHub Pages build: the post-merge main build carries the three-level series; main run 52908825130 is green. The pre-merge PR #17 live leg was red on old one-level headings (expected pre-merge live red for a semantic/CI change); the branch leg was green; the post-merge main run is the evidence. Shots artifact 18306796656.
- CI full loop (Playwright, 2026-12-31): branch and live builds at 390×844 @2x touch and 1440×900, including a deliberate wrong answer and correct retry; all three levels and the series completion; 4 completion badges; 0 console/page errors; title/per-level completion/final timeline/certificate/print screenshots non-blank. Main run 52908825130 green; shots artifact 18306796656. The pre-merge PR #17 run 52908394595 failed on the old one-level live headings; the branch leg was green; the post-merge main run is the gate. The prior main #16 run 52905156073 was the one-level build.
- Accessibility smoke (v0.4): full loop across all three levels at 390×844 @2x and 1440×900; one h1 per screen, accessible names/labels, no duplicate IDs, main landmark, keyboard focus, 0 console/page errors. Main run 52908825130 green; shots artifact 18306796656; the a11y smoke local pass and the CI a11y smoke in the same workflow.

## Known limits (v0.4)

No recorded audio, no real-device pass (the phone check is a 390×844 browser viewport), no full screen-reader/accessibility audit (the a11y smoke is automated, not a full screen-reader/real-device/audio pass), simple keyword/pattern writing checks, standalone job code (a shared engine/content pack is still needed as the series grows), print via the browser print dialog (verified in CI print-media screenshots, not a physical printer), read-aloud only on Nia's letter (the next slice extends it to the briefing, sources, label, and completion summary), and the Grok Bot polish pass (#13) is open for the new art/level/series UI. The pre-merge live site was the one-level build until PR #17 merged; the post-merge main build is the three-level gate (main run 52908825130).

## v0.3 history (superseded for the current build)

The previous one-level build (Launch Day only) had Gate 0 **pass**, Gate 1 **pass**, Gate 2 **partial**; its 10-dimension average was 7.1 (Playability 8, Scope 8, Satisfying feel 9, Visual/audio 8, Performance 9, Bug-free 8, Progression 7, Accessibility 8, Technical debt 7, Commercial readiness 6). Its test log covered the one-level flow, certificate/print, the a11y smoke, and CI runs 52451144557, 52459044458, and 52460991960 with artifacts 18114783487, 18118516928, and 18120365021. Ready issue #9 was open for that build and is now closed; the ready gate is closed pending polish #13. The v0.3 known limits were the same recorded-audio/real-device/full-a11y/keyword/standalone/print limits, plus read-aloud only on Nia's letter. The v0.4 gate/rubric/test log above is current; the v0.3 history is retained for audit trail.