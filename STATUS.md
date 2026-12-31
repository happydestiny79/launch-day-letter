# Status — The Launch Day Letter (standalone)

_Updated: 2026-12-31 by Hermes_

## Live URL

- Game: https://happydestiny79.github.io/launch-day-letter/
- Launcher: https://happydestiny79.github.io/playable-games/ (live card verified: points here; old folder 404)
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Three-level job: **Launch Day → The Moon Landing → The Return**. Each level has a briefing/letter, three sources, a source-detective question with retry and feedback, a guided reply letter, a museum label, and a sealed exhibit with four badges and teacher notes.
- Series completion: a three-level timeline and a series certificate for **The Launch Day Letter series**; the final screen shows the series name, the three level cards, the four badges, the final museum label, and the learned list.
- Not playable yet: unified job picker/content-pack engine; multiple jobs; teacher dashboard; recorded audio; read-aloud beyond Nia's letter; full screen-reader/real-device a11y audit. The Grok Bot polish pass (#13) is open for the new art/level/series UI.

## Test results

- Branch full loop: local Playwright at 390×844 @2x touch and 1440×900 drives all three levels and the series completion, including a deliberate wrong answer and correct retry; 0 console/page errors.
- Live full loop: main run 52908825130 green on the post-merge live build; the pre-merge PR #17 live leg was red on the old one-level headings (expected for this semantic/CI change), and the branch leg was green; the post-merge main run is the gate.
- A11y smoke: local full loop across all three levels; 0 console/page errors; the CI smoke runs on the branch and live builds.
- Ready gate: **closed pending Grok Bot polish #13**. Live URL, CI, and the full three-level loop are verified on main run 52908825130 (artifact 18306796656); ready issue #14 will be opened only after the polish pass. The old ready issue #9 is closed; #14 is not open.
- CI run/artifact: main run 52908825130 green (push to main after PR #17 merge); shots artifact 18306796656 (`shots`; branch + live; phone 390×844 @2x and desktop 1440×900; title, per-level completion, final timeline/certificate, print). PR #17 merged (squash, df2b173); the pre-merge PR #17 run 52908394595 was red on the old one-level live headings; the branch leg was green and the post-merge main run is the gate.
- Screenshots: the `shots` artifact (phone 390×844 @2x and desktop 1440×900; title, per-level completion, final timeline/certificate, print); each must be non-blank.
- Launcher card: playable-games live hub verified with a cache-busting query; card title/href point here and the old folder URL returns 404.
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio or music; read-aloud is browser speech synthesis and is currently only on Nia's letter.
- No full screen-reader/real-device/audio audit; the a11y smoke is automated and covers the full loop, not a full audit.
- Writing checks are keyword/pattern checks, not teacher-reviewed.
- The playable-games launcher card points to this live URL; the old `games/launch-day-letter/` folder is removed and returns 404.
- Print uses the browser print dialog; print CSS is verified in CI print-media screenshots, not on a physical printer.
- The new art/level/series UI is built to the 11 art rules, but the Grok Bot polish pass #13 is open; polish may change art/copy, and the ready gate stays closed until then.
- The pre-merge live site was the one-level build until PR #17 merged; the PR live leg failed on the old headings before the post-merge main build. The post-merge main live is the three-level build.

## Next step

Polish pass #13 (Grok Bot) for the new art/level/series UI; after it, open ready issue #14 and continue with read-aloud.

- 00:29 EST — merged #17 (`Build three-level Launch Day series...`) as `df2b173`; the PR-head live run failed on a stale Pages build, but the merge-commit runs are green and the live site now shows the three-level series UI.

## Overnight close — 2026-12-31
- 07:17 EST — overnight merge loop completed with 0 merges / 0 held; no open PRs. #17 is merged and the three-level live build is verified; Grok polish #13 remains.
