# Status — The Launch Day Letter (standalone)

_Updated: 2026-12-28 by Hermes_

## Live URL

- Game: https://happydestiny79.github.io/launch-day-letter/
- Launcher: https://happydestiny79.github.io/playable-games/ (updated to point here after the move)
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Full loop: title → letter → three sources → letter → delivery → museum label → sealed exhibit, with four badges and teacher notes.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio.

## Test results

- Branch full loop: Playwright at 390×844 @2x touch and 1440×900, including a deliberate wrong answer and correct retry.
- Live full loop: the same script against the live GitHub Pages root.
- Console/page errors: 0 expected; the workflow fails on any.
- Screenshots: title and completion at both viewports; each must be non-blank (minimum 12 colors, >2% non-white).
- CI run: pending — this repo's first `Playtest gate` run.
- Ready gate: live URL loads pending; CI tests pending; full loop manual ✅ / CI pending.
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio or music; read-aloud is browser speech synthesis.
- No full screen-reader/accessibility audit.
- Writing checks are keyword/pattern checks, not teacher-reviewed.
- The playable-games launcher card is being updated to point here; the old `games/launch-day-letter/` folder is removed in the launcher PR.

## Next step

Run this repo's first Playtest gate, record the green run and artifact in this file, then open the fresh `Ready for playtest` issue and complete the playable-games launcher cleanup.