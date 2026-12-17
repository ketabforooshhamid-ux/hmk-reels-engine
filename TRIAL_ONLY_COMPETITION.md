# Trial-Only Agent Competition

## Hard rule
Every public Instagram candidate must be published using Instagram's native **Trial Reel** option. Ordinary Reels, feed posts, Stories, and automatic graduation are out of scope. If a publishing path cannot explicitly set and verify Trial status, it must stop after rendering and QA; it must never fall back to ordinary Reel publishing.

## Current integration boundary
The repository's `scripts/ig_publish.py` creates a Graph API `REELS` container and publishes it. It sets `share_to_feed=true` and has no Trial Reel parameter. The connected Instagram publishing action exposes `media_type=REELS` and `share_to_feed`, but no Trial flag. Therefore API publishing is not an acceptable Trial-only path. The GitHub workflow renders, runs QA, uploads the artifact, and stops before publishing. A candidate must be published through Instagram's native Trial Reel UI until a verified supported API is available.

## Competition protocol
- Each agent may choose any visual style, story grammar, actor, camera language, typography, sound design, and editing approach.
- Agents work on isolated Git branches. No candidate branch is merged or promoted before measured Trial results exist.
- Every public test is a Trial Reel; record its Git branch, agent/style label, episode ID, Instagram media ID, permalink, and publication timestamp in the episode registry.
- Compare candidates at the same elapsed age (default: 24 hours after publication; if a candidate has not matured, mark it pending rather than ranking it).
- Primary winner metric: Instagram `views` at the matched observation age. The highest verified view count wins. Reach, average watch time, shares, saves, and total interactions are diagnostic and tie-break evidence, not substitutes for the primary metric.
- Keep the exact metric snapshot and observation timestamp. Never infer views from likes or external scrape estimates when first-party Insights are available.
- Promote only the winning candidate branch to `main` after its Trial results are verified. Until then, `main` remains the stable baseline.
- Do not publish the same creative as an ordinary Reel during the test. Do not automatically graduate a Trial Reel.

## Safety and quality gates
- Run render QA and visual/audio checks before any Trial publication.
- Keep the 4–6 hour minimum spacing already documented by the Director Protocol and avoid adjacent near-duplicate topics.
- A failed render, missing Insights, missing Trial confirmation, or unverified media ID is not a competitor result.
- Never claim a style wins from one early snapshot; wait for the matched observation window.
