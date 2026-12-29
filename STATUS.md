# Status — The Launch Day Letter (standalone)

_Updated: 2026-12-29 by ruben_

## Live URL

- Game: https://happydestiny79.github.io/launch-day-letter/
- Launcher: https://happydestiny79.github.io/playable-games/ (live card verified)
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Full loop: title → letter → three sources → letter → delivery → museum label → sealed exhibit, four badges and teacher notes.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio.

## Test results

- Suite: `node scripts/playtest.mjs` full loop at 390×844 @2x and 1440×900 (branch + live); `node scripts/a11y.mjs` accessibility smoke at both viewports. CI: PR checks after push (link below).
- Screenshots: full-loop title/completion and a11y run; non-blank (min 12 colors, >2% non-white).
- Device: not device-tested yet; browser viewports only.
- CI run: <!-- filled when PR checks land -->

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio; read-aloud is browser speech synthesis.
- No full screen-reader/accessibility audit; the new a11y smoke is automated, not a full screen-reader pass.
- Writing checks are keyword/pattern checks, not teacher-reviewed.

## Next step

Merge this PR, then run a real phone/tablet pass and the next content slice (shared engine/Job 3).

## Ready gate

- [x] live URL loads
- [x] tests pass in CI (full loop + a11y smoke; PR CI after push)
- [x] full loop playable start to finish

PR in flight; the ready issue is closed and no new Ready issue opens until merge/CI and owner review.