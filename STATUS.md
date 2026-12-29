# Status — The Launch Day Letter (standalone)

_Updated: 2026-12-29 by Hermes_

## Live URL

- Game: https://happydestiny79.github.io/launch-day-letter/
- Launcher: https://happydestiny79.github.io/playable-games/ (live card verified: points here; old folder 404)
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Full loop: title → letter → three sources → letter → delivery → museum label → sealed exhibit, with four badges, teacher notes, and a printable completion certificate.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio; read-aloud beyond Nia’s letter.

## Test results

- Branch full loop: Playwright at 390×844 @2x touch and 1440×900, including a deliberate wrong answer and correct retry.
- Live full loop: the same script against the live GitHub Pages root.
- Console/page errors: 0 expected; the workflow fails on any.
- Screenshots: title and completion at both viewports; each must be non-blank (minimum 12 colors, >2% non-white). This slice also captures the certificate and a print-media certificate shot.
- CI run: this PR’s Playtest gate run (link added in the follow-up commit before merge); the previous game gate 52451144557 is green for the pre-certificate build.
- Screenshots artifact: this PR’s `shots` artifact (link added in the follow-up commit before merge); previous game artifact 18114783487 for the pre-certificate build.
- Launcher card: playable-games live hub verified with a cache-busting query; card title/href point here and the old folder URL returns 404.
- Ready gate: in progress — completion certificate/print slice; the previous gate held, but the issue is closed while the branch is in flight. Re-open only after CI/live/full-loop verification.
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio or music; read-aloud is browser speech synthesis.
- No full screen-reader/accessibility audit.
- Writing checks are keyword/pattern checks, not teacher-reviewed.
- The playable-games launcher card points to this live URL; the old `games/launch-day-letter/` folder is removed and returns 404.
- Print uses the browser print dialog; print CSS is verified in CI print-media screenshots, not on a physical printer.
- Read-aloud is currently only on Nia’s letter; the next slice extends it to the briefing, sources, label, and completion summary.

## Next step

Next slice: extend read-aloud to the briefing, sources, label, and completion summary; reopen the ready issue only after the gate holds.