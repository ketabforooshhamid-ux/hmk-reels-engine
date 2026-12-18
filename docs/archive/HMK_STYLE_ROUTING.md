# HMK Engine Style Routing Contract

Status: **Beta registry / organization only**  
Scope: repository organization and agent routing. This change does not modify rendering code, character rigs, visual tokens, episode files, audio, or published assets.

## Canonical style families

HMK now exposes two forward-facing beta production styles and preserves the original style as an archived development baseline.

| User wording | Canonical style ID | Route |
|---|---|---|
| `آدمک`, `Adamak` | `adamak-v3-v4` | `styles/adamak/` -> source branch `feat/hmk-v3-plus-v4` |
| `برتر`, `برترموشن`, `Bartarmotion`, `V4 Studio`, `Studio` | `bartarmotion-v4-studio` | `styles/bartarmotion/` -> source branch `feat/hmk-v4-studio-pipeline` |
| `نسخه قدیمی`, `Legacy Adamak`, `Original Adamak` | `legacy-adamak-original` | archived baseline; not a forward production default |

There is no active Obsidian-only production route. The original dark Adamak look is preserved for future development, not selected as the new default.

## What each style means

### Adamak V3+V4 Beta
- Preserve the recognizable dark symbolic Adamak character, silhouette, heart motif, and established acting identity.
- Apply the V4 Studio visual-quality language to presentation only: warmer editorial palette, richer material treatment, cleaner lighting, depth, and more deliberate motion design.
- Do not replace the Adamak character with the human Studio cast.
- Source branch: `feat/hmk-v3-plus-v4`, current inspected head `c4b04360fc0c368ee50c67ca91204239c5baf3da`.
- Source implementation area: `src/v34/` plus its existing actor/scene dependencies.

### Bartarmotion V4 Studio Beta
- Independent illustrated characters that perform roles and interact inside designed environments.
- Character acting, staging, props, scene changes, camera grammar, kinetic callouts and captions belong to the Studio style.
- Do not import the dark Adamak actor as the default character.
- Source branch: `feat/hmk-v4-studio-pipeline`, current inspected head `61a0292c2c2d2671f458eb81a9e64c61a3360968`.
- Source implementation area: `src/v4/`.

### Legacy Adamak Original — archived
- Preserve the original dark actor, red heart light, dark atmosphere and original motion language as-is.
- Keep published episodes and their source files immutable.
- Use only as a historical baseline or for a separately requested future development task.
- Inspected baseline: `main` at `ec5b53f80d73724aceab4bd6ec30bcc53727de73`.

## Agent routing rules

1. Every episode brief must include an explicit `style_id`.
2. If the user says **آدمک**, resolve to `adamak-v3-v4`.
3. If the user says **برتر** or **برترموشن**, resolve to `bartarmotion-v4-studio`.
4. If no style is named, ask one concise clarification. Do not guess or blend styles.
5. The topic, audience, educational objective and evidence model may be shared; art direction and character systems may not be silently blended.
6. A repair must remain within the originally selected style. Never fall back to another style without owner approval.
7. Do not treat `Legacy Adamak Original` as a default route.

## Shared pipeline boundary

`brief -> knowledge -> storyboard -> owner-voice -> style adapter -> render -> mechanical QA -> visual/audio QA -> owner review`

Shared infrastructure may include knowledge validation, storyboard contracts, owner-voice processing, captions/audio timing, SFX, render orchestration and QA. Style-owned assets include characters, rigs, palettes, typography, environments, props, composition, transitions and motion grammar.

## File organization boundary

The source implementations remain in their current source branches during this organization-only phase. The `styles/` directory contains the canonical registry and routing documentation. No source files are moved or copied yet, because doing so before dependency/import mapping could break builds or create duplicate implementations.

Future integration targets are:
- `src/styles/adamak-v3-v4/`
- `src/styles/bartarmotion-v4-studio/`
- `archive/styles/adamak-original/` (reference-only; do not rewrite)

These are destination conventions, not claims that the modules have already been ported.

## Voice, cost and learning guardrails

- Narration must use only owner-trained/cloned voice assets or an owner recording that is actually available and approved.
- Character dialogue may use the separately approved character-voice path for the selected style.
- If the required owner voice model/assets are missing, stop and report a blocked voice gate. Never silently substitute generic TTS.
- No paid APIs, paid keys or new paid dependencies.
- Performance-based learning may propose reusable creative skills; add them to the shared skill library only after owner approval. Negative feedback excludes the rejected technique from future recommendations.

## Beta and release gates

This branch formalizes names, routing and repository organization only. It does **not** claim either style has been integrated into the current `main` render pipeline.

Before render-ready status:
1. Map dependencies and imports for each source branch.
2. Port each style into its isolated target module without modifying legacy episodes.
3. Register distinct Remotion compositions and explicit style selection.
4. Run strict build and style-specific real renders.
5. Inspect representative frames, motion continuity, captions and audio.
6. Run mechanical QA and legacy episode regression.
7. Stop on the first failed gate and report before proceeding.

No merge to `main`, production default change, episode replacement or social publishing is authorized by this registry commit.
