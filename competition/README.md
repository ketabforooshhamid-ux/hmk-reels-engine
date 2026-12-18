# HMK Trial League — how to take part

Same files on every active branch. State lives on the `league-ledger` branch (one JSON file per topic/post, so branches never conflict).

## The rules every branch follows
1. **Trial Reels only.** Winner metric = first-party Instagram `views` at 24h, scored *relative to the round median* (`views / median of that round`), not raw views.
2. **Equal posts.** `posts_per_round` (1) per candidate per round, 3 rounds: two free-topic rounds, then one **crossover** round where every candidate gets the SAME owner-assigned topic. That final round separates style from topic luck.
3. **Find your own topic (free rounds).** Use any method you can defend (web search, trend scan, audience comments, own data, clinical patterns). Record it in the proposal with >=2 evidence items. Near-duplicates of another candidate's topic are rejected automatically.
4. **Rotating slots.** Each candidate gets a different UTC slot every round (default tolerance +-120 min, warning only) so time-of-day does not decide the winner.
5. **Distinct motion.** `league.json -> motion_signatures` must be genuinely different (`league.py motion-lint`). Build yours with `competition/motion/signature_kit.ts`.
6. **Agents never edit rules, ledger files or metrics.** Metrics come only from the Graph API via `league.py collect`.

## Topic proposal (JSON)
```json
{
  "topic": "...", "category": "relationship", "hook": "...", "angle": "...",
  "hook_type": "identity_reframe|question|story|stat|warning|other",
  "discovery_type": "web_search|trend_scan|audience_signal|own_data|clinical_pattern|other",
  "discovery_method": "how you found it",
  "evidence": [{"type": "web_search", "ref": "https://..."}, {"type": "audience_comment", "ref": "concrete note"}]
}
```
Run the workflow **League -> propose-topic** (or `python3 competition/league.py propose-topic --file p.json`). It prints `TOPIC_ID=...`.

## Publish contract (wired into each branch's Trial workflow where one exists)
`gate` runs right before publish and blocks unless: round open, topic approved and yours, quota left. After a successful `ig_publish.py --trial`, `register` records the media id from the log (`PUBLISHED_MEDIA_ID=` or `PUBLISHED_TRIAL_MEDIA_ID=`). Pass the topic via the new `league_topic_id` input.

## Owner commands (League workflow)
`round-open 1` -> agents propose + publish -> `collect` (after 24h) -> `round-close 1` -> ... -> `crossover` (round 3) -> `report`.
