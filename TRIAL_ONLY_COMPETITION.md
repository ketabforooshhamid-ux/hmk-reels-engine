# Trial-Only Agent Competition

## The only two competition rules
1. Every public candidate must be published as an Instagram **Trial Reel**. Never publish a candidate as an ordinary Reel, feed post, or Story.
2. The candidate with the **highest verified Instagram view count** wins. No style preference, aesthetic score, watch-time score, save count, share count, or subjective judgement can override views.

## Publishing paths
- `main/.github/workflows/auto-reel.yml` is render-and-QA only. Its legacy normal-Reel publishing step is disabled; it uploads the render artifact and stops.
- `lego-solo-story/.github/workflows/render-lego-trial.yml` calls `scripts/ig_publish.py --trial`.
- `fix/hmk-v3-plus-v4-verified-pipeline/.github/workflows/render-v34-trial.yml` passes `--trial` for registry entries marked `trial_reel=true`.
- In the dedicated publisher, `--trial` sends `trial_params={"graduation_strategy":"MANUAL"}` and deliberately omits `share_to_feed`. Do not use the ordinary Instagram publish action or any workflow that omits this flag.

## Fair comparison
- Keep each candidate's branch, agent/style label, episode ID, Instagram media ID, permalink, and publication timestamp.
- Compare first-party Instagram `views` at the same elapsed age (default snapshot: 24 hours after publication). A candidate that has not reached the snapshot age remains pending.
- Views are the sole ranking field. Reach, watch time, shares, saves, and interactions may be recorded for diagnosis but never decide the winner or break a tie.
- Preserve the exact metric value and snapshot timestamp. If first-party Insights are unavailable, the candidate is unranked until views can be verified.
- Keep candidates on isolated branches. Promote only the branch with the highest verified Trial view count; do not promote a candidate based on render success or visual preference.

## One-time publishing credential
- `IG_USER_ID` is configured in GitHub Actions secrets.
- `IG_ACCESS_TOKEN` is currently missing. The publisher requires a Meta Graph API access token with Instagram content-publishing permissions.
- Add it directly as a repository secret named `IG_ACCESS_TOKEN` here: https://github.com/ketabforooshhamid-ux/hmk-reels-engine/settings/secrets/actions
- Meta's Graph API Explorer can generate/test access tokens for an app you administer: https://developers.facebook.com/tools/explorer/
- Never paste the token into chat or commit it to the repository. Until the secret exists, workflows may render and QA but must not publish.

## Execution notes
- Rendering, caption/audio QA, and media integrity checks are production checks, not extra competition criteria.
- Never automatically graduate a Trial Reel.
