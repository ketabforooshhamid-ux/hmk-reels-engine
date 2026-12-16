# HMK Style Routing Contract — Beta

## Purpose

The engine exposes two selectable style families while preserving the historical HMK pipeline:

- **Adamak Beta** — V3+V4 hybrid of the established HMK symbolic actor.
- **Bartarmotion Beta** — a separate family with two independent profiles: **Obsidian Cinematic** and **V4 Studio**.

The registry of record is `styles/HMK_STYLE_REGISTRY.json`.

## Agent instruction

Before planning an episode, read this registry and resolve the requested style:

| User wording | Route |
|---|---|
| `آدمک`, `Adamak` | `adamak` |
| `برتر`, `Bartarmotion`, `برترموشن` | `bartarmotion` |
| `Obsidian` | `bartarmotion/obsidian` |
| `V4 Studio`, `Studio`, `مینا و آرش` | `bartarmotion/studio` |

If the user says only **برتر**, do not guess between its two profiles. Ask whether they mean Obsidian or V4 Studio. If the brief says only **Bartarmotion** and contains clear visual requirements, choose the matching profile and record why; otherwise ask.

## Separation contract

1. Style selection is an explicit input to the episode brief and composition configuration.
2. A style may reuse shared knowledge, storyboard, audio, caption, QA and rendering infrastructure.
3. Character rigs, palettes, typography, scene backgrounds, props and motion grammar remain style-owned.
4. Never import a style by editing the legacy actor globally. Use isolated modules and an explicit composition adapter.
5. Existing episodes and published outputs are immutable baselines. New style work is additive.
6. Never silently change the requested style during repair or fallback.

## Shared production pipeline

`brief -> knowledge -> storyboard -> voice -> style adapter -> render -> mechanical QA -> visual QA -> owner review`

The shared pipeline does not imply shared art direction.

## Voice governance

Use only owner-trained/cloned voice assets that are actually present and approved in the repository/runtime. Do not use Charon or another generic voice as a silent fallback. If the owner model or its assets cannot be loaded, mark the episode `BLOCKED_OWNER_VOICE_ASSET_MISSING` and stop final rendering. Improvements to accent/model quality require adding owner-approved training data and re-training through the existing free/local workflow; no paid key may be introduced.

## Beta status and integration boundary

This commit establishes the canonical registry and agent routing contract. It does **not** claim that the source branches' components have been ported into the current `main` build or that either style is render-ready from this branch.

Before either beta is declared render-integrated:
- port the required source files into `src/styles/adamak/`, `src/styles/bartarmotion/obsidian/`, and `src/styles/bartarmotion/studio/`;
- resolve dependencies against the current main tree without changing legacy modules;
- add explicit Remotion composition IDs and style selection validation;
- run strict TypeScript build, style-specific renders, visual review, audio review and legacy regression;
- stop at the first failed gate.

## Merge and release

This branch is a non-merging beta preparation branch. No merge to `main`, production default switch, Instagram publishing or replacement of existing episodes is permitted without explicit owner approval.
