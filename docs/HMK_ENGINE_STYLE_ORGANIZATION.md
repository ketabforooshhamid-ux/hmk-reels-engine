# HMK Engine Style Organization — Audit & Handoff

## Owner intent captured

The engine must expose two forward-facing beta styles:

1. **Adamak V3+V4:** retain the dark symbolic Adamak character and its identity; apply the V4 Studio visual finish to its presentation.
2. **Bartarmotion V4 Studio:** an independent narrator-led/role-playing illustrated style with characters, environments and scene acting.

The original dark Adamak implementation remains archived and available for future development. It is not deleted, overwritten or selected as the new production default.

## Repository inspection

The following branches were present and inspected:

| Purpose | Branch | Inspected head |
|---|---|---|
| Current historical baseline | `main` | `ec5b53f80d73724aceab4bd6ec30bcc53727de73` |
| Adamak V3+V4 source | `feat/hmk-v3-plus-v4` | `c4b04360fc0c368ee50c67ca91204239c5baf3da` |
| Bartarmotion V4 Studio source | `feat/hmk-v4-studio-pipeline` | `61a0292c2c2d2671f458eb81a9e64c61a3360968` |
| Prior registry preparation | `feat/hmk-style-registry-beta` | `392a37bb1ef5c02990e267ac3ded4b3a660f22bd` |

The prior registry draft grouped Obsidian and Studio under Bartarmotion and needed correction to match the owner's clarified two-style model. The new registry resolves that ambiguity and routes the words **آدمک** and **برتر/برترموشن** deterministically.

## What this organization commit does

- Establishes `styles/HMK_STYLE_REGISTRY.json` as the machine-readable source of truth.
- Documents exact user keywords and agent routing in `docs/HMK_STYLE_ROUTING.md`.
- Creates style ownership folders under `styles/` with README handoffs.
- Records the legacy style as reference-only and the two new styles as beta source branches.

## What it deliberately does not do

- No TypeScript, TSX, Python, JSON episode, audio, render or workflow implementation files were modified.
- No character design, palette, animation, composition, renderer or voice logic was changed.
- No source modules were moved or copied; the source branches remain intact to avoid broken imports and accidental duplicate implementations.
- No main-branch changes, merge, release, website deployment or social publishing occurred.

## Next integration work (not performed here)

1. Inspect dependency/import closure for each source branch against the shared engine.
2. Port Adamak V3+V4 and Bartarmotion Studio into isolated style modules.
3. Register distinct Remotion composition IDs and make style selection explicit in the episode brief.
4. Run strict build, real renders, visual/audio review and legacy regression, stopping at the first failed QA gate.
5. Only after both beta routes pass, request owner approval for any merge or website engine exposure.

## Current status

**Organization and routing documentation: completed on a separate branch.**  
**Code integration and render-readiness: not claimed / not tested in this phase.**  
**Main branch: untouched.**
