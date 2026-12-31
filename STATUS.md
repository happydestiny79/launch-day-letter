# Status — The Launch Day Letter (standalone)

_Updated: 2026-12-31 by ruben_

## Morning handoff — 2026-12-31

- Merged PR #14 (`fix/status-a11y-revert`, 0a111a8) reverting an accidental a11y STATUS note, then PR #15 (`fix/status-restore`, c121649) restoring plain STATUS.md; both green, main clean.
- PR #4 (`fix/a11y-smoke`) is closed/superseded; the a11y smoke is already on main via PR #8, and the full-loop/a11y gate is green.
- Visual polish PR #11 is merged; the live game is the Trailblazers-class build.
- Next: extend read-aloud to the briefing, sources, label, and completion summary; then the job picker/content-pack engine.

## Live URL

- Game: https://happydestiny79.github.io/launch-day-letter/
- Launcher: https://happydestiny79.github.io/playable-games/ (live card verified: points here; old folder 404)
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Full loop: title → letter → three sources → letter → delivery → museum label → sealed exhibit, with four badges, teacher notes, and a printable completion certificate.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio; read-aloud beyond Nia’s letter; full screen-reader/real-device a11y audit.

## Test results

- Branch full loop: Playwright at 390×844 @2x touch and 1440×900, including a deliberate wrong answer and correct retry.
- Live full loop: the same script against the live GitHub Pages root.
- Console/page errors: 0 expected; the workflow fails on any.
- Certificate/print: the gate asserts certificate text, stubs `window.print`, and captures non-blank certificate/print screenshots at both viewports.
- A11y smoke: main run 52460991960 green; branch and live builds at both viewports; 0 console/page errors.
- Main gate: full loop + a11y smoke on main; run 52460991960 green; screenshots artifact 18120365021 (`shots`; branch + live; phone/desktop; title, completion, certificate, print).
- Screenshots: title, completion, certificate, and print-media certificate at both viewports; each must be non-blank (minimum 12 colors, >2% non-white).
- CI run: https://github.com/happydestiny79/launch-day-letter/actions/runs/52459044458 (green; branch and live full loops).
- Screenshots artifact: https://github.com/happydestiny79/launch-day-letter/actions/runs/52459044458/artifacts/18118516928 (`shots`; branch + live; phone 390×844 @2x and desktop 1440×900; title, completion, certificate, print).
- Launcher card: playable-games live hub verified with a cache-busting query; card title/href point here and the old folder URL returns 404.
- Ready gate: live URL loads ✅; CI/a11y smoke ✅; full loop ✅ (main run 52460991960; artifact 18120365021; ready issue #9 — close when visual polish PR merges).
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio or music; read-aloud is browser speech synthesis.
- No full screen-reader/real-device/audio audit; the a11y smoke is automated and covers the full loop, not a full audit.
- Writing checks are keyword/pattern checks, not teacher-reviewed.
- The playable-games launcher card points to this live URL; the old `games/launch-day-letter/` folder is removed and returns 404.
- Print uses the browser print dialog; print CSS is verified in CI print-media screenshots, not on a physical printer.
- Read-aloud is currently only on Nia’s letter; the next slice extends it to the briefing, sources, label, and completion summary.

## Next step

PR #11 (bold redesign) is merged. Next slice: extend read-aloud to the briefing, sources, label, and completion summary, then the unified job picker/content-pack engine. Grok Bot can take the next visual/content slice via a grok-bot issue in this repo.
## Overnight — 2026-12-31

- PR #4 closed as redundant: the a11y smoke script is already in `main`.
- Restored plain `STATUS.md` via PR #15 after an accidental base64 commit; merged.
- PR #11 visual polish remains merged. Next slice: extend read-aloud to the briefing, sources, label, and completion summary; then Grok Bot art passes under the 11 craft rules.
