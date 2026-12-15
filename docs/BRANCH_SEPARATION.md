# HMK Reels Engine — Permanent Branch Separation

Two independent production lines exist here. They are not variants to be merged.

## Legacy Reels production
- Branch: main
- Purpose: Continue the established Reels production style and current publishing workflow.
- Protected assets: Existing episodes, registry, RVC voice workflow, Instagram automation and release history.
- No V4 styling, components, renderers, QA rules or cloud-studio assumptions are to be merged into this line.

## V4 Cloud Studio
- Working branch: feat/hmk-v4-quality-gated
- Parent prototype: feat/hmk-v4-studio-pipeline (historical prototype snapshot).
- Purpose: Independent visual language and production engine for other subject matter / cloud-studio work, not a replacement for legacy Reels.
- Manual workflow dispatch only; no schedules, Instagram publishing, legacy episode registry writes, or merge to main / feat/hmk-3.0.

## Hard separation rules
1. Never merge V4 into main, feat/hmk-3.0, or the legacy Reels line.
2. Never cherry-pick V4 presentation or pipeline code into the legacy line.
3. Keep V4 artifacts under out/v4/ and use V4-only workflow IDs and QA reports.
4. A V4 artifact is always a candidate for human review, never a release merely because CI passed.
5. Changes to this policy require explicit owner approval.

## Quality gate contract
- Missing owner narration is a hard failure; no silent narrator placeholder.
- Missing Gemini credentials or character dialogue is a hard failure; no silent character placeholders.
- Final MP4 must contain exactly one video stream and one audible audio stream.
- Frame size, frame rate, duration, audio/video duration alignment and sampled frame diversity are checked after muxing.
- Automated QA does not certify artistic quality. Human review of the actual MP4 and contact sheet remains mandatory before downstream use.
