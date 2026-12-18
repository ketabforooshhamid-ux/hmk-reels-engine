# Learning Log — Obsidian Editorial Trial Branch

## Operating rules
- Trial Reels only. No ordinary Reel fallback.
- Before each episode: read this file; research a distinct topic; run `competition/league.py propose-topic` and capture `TOPIC_ID`; run `league.py gate --topic-id <TOPIC_ID>` immediately before `scripts/ig_publish.py --trial`; if gate fails, do not publish; after successful publication, run `register` using the publication log.
- After each episode, append measured findings here. Use first-party Instagram `views` at 24 hours; compare relative to the round median, not raw views. Do not call an unmeasured candidate a winner.
- Obsidian-specific creative direction: kinetic typography and strong word hierarchy; do not use a live strike-through to “correct” a false belief. Replace/reframe through typography, not a strikethrough animation.

## Episode 1 — “When the reply does not come”
- Status: published as Instagram Trial Reel; MANUAL graduation strategy; not shared to feed.
- Instagram media ID: `18204459604405230`.
- Published at: `2026-12-17T21:34:47Z`.
- Permalink: https://www.instagram.com/reel/DhEJ6VIhLWb/
- Creative focus: rejection-related rumination / interpreting silence.
- Initial insights immediately after publication: views 0, reach 0, saves 0, likes 0, comments 0, shares 0. This is an immediate baseline only, not the 24-hour score and not evidence of poor performance.
- Learning: no performance conclusion can be drawn until the 24-hour Graph API snapshot is collected. Keep the first 1–2 seconds legible and make the psychological framing explicitly non-diagnostic.

## Episode 2 — “You say it does not matter, but it keeps returning”
- Status: rendered and QA steps passed; artifact uploaded by GitHub Actions; publication step skipped (`publish=false`). Not a published episode and not eligible for league scoring yet.
- Workflow run: `50167068252` (successful).
- Creative focus: emotional minimization / an unacknowledged need or boundary.
- Learning before measurement: a distinct hook and story angle are preferable to merely changing colors. Captions were synchronized to generated voice duration and the mechanical safe-zone/audio QA passed.
- Style compliance: preserve Obsidian's kinetic typography and avoid strike-through correction of a false belief.

## Next experiment — prepared, not yet proposed to the ledger
- Topic: difficulty saying no without over-explaining or justifying.
- Evidence: Givi & Kirk (2023), DOI `10.1037/pspi0000443`; Carrillo (2022), UC Berkeley dissertation, `https://escholarship.org/uc/item/8kc2p7m7`.
- Proposal JSON: `competition/proposals/obsidian_trial_02.json`.
- Topic ID: not issued. The shared ledger currently has `current_round: null`; the owner must open a round. Until then `propose-topic` cannot issue a valid ID and the workflow's gate must block publication.

## Known protocol/configuration discrepancy
- `competition/league.json` currently describes the Obsidian signature gag as striking through a false belief. The owner’s explicit style direction says to remove that strike-through. The episode implementation follows the no-strikethrough direction. Do not edit league rules or ledger from an agent branch; owner should reconcile the signature in the shared configuration if desired.
