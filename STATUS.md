# Status — The Launch Day Letter (standalone)

_Updated: 2026-12-28 by Hermes_

## Live URL

- Game: https://happydestiny79.github.io/launch-day-letter/
- Launcher: https://happydestiny79.github.io/playable-games/ (live card verified: points here; old folder 404)
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Full loop: title → letter → three sources → letter → delivery → museum label → sealed exhibit, with four badges and teacher notes.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio.

## Test results

- Branch full loop: Playwright at 390×844 @2x touch and 1440×900, including a deliberate wrong answer and correct retry.
- Live full loop: the same script against the live GitHub Pages root.
- Console/page errors: 0 expected; the workflow fails on any.
- Screenshots: title and completion at both viewports; each must be non-blank (minimum 12 colors, >2% non-white).
- CI run: https://github.com/happydestiny79/launch-day-letter/actions/runs/52451144557 (green; branch and live full loops).
- Screenshots artifact: https://github.com/happydestiny79/launch-day-letter/actions/runs/52451144557/artifacts/18114783487 (`shots`; branch + live; phone 390×844 @2x and desktop 1440×900; title + completion).
- Launcher card: playable-games live hub verified with a cache-busting query; card title/href point here and the old folder URL returns 404.
- Ready gate: live URL loads ✅; CI tests ✅; full loop ✅.
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio or music; read-aloud is browser speech synthesis.
- No full screen-reader/accessibility audit.
- Writing checks are keyword/pattern checks, not teacher-reviewed.
- The playable-games launcher card points to this live URL; the old `games/launch-day-letter/` folder is removed and returns 404.

## Next step

Use the fresh `Ready for playtest` issue as the playtest queue; after the first real phone/tablet pass, the next content slice is the shared engine/Job 3.