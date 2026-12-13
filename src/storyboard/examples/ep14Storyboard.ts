import { StoryboardPlan } from "../schema";

export const ep14StoryboardPlan: StoryboardPlan = {
  id: "storyboard-ep14-people-pleasing",
  episodeRef: "Reel-Ep14-PeoplePleasing-60s",
  knowledgeConceptId: "concept-ep14-people-pleasing",
  fps: 30,
  totalDurationSec: 48.83,
  totalFrames: 1465,
  aspectRatio: "9:16",
  scenes: [
    {
      sceneId: "ep14-scene-1-exhausted-hook",
      index: 0,
      titleFa: "هوک و فرسودگیِ نیمه‌شب",
      titleEn: "Exhausted Hook & Late-Night Toll",
      startSec: 0,
      endSec: 13.7,
      durationSec: 13.7,
      narrativeGoal:
        "Open the primary Zeigarnik loop by exposing the gap between outward 'kindness' and late-night exhaustion/rumination.",
      knowledgeNodeIds: [
        "node-trigger-request",
        "node-passive-yes",
        "node-long-resentment",
      ],
      metaphorIds: ["meta-exhausted-desk"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "Eye-level centered portrait",
        movement: "Slow Ken Burns push-in (1.0 -> 1.055)",
        focalTarget: "Actor luminous heart core & brow",
        zoomRange: [1.0, 1.055],
      },
      characterState: {
        emotion: "neutral",
        handPose: "open",
        heartColorHex: "#334155",
        heartGlow: 0.86,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 6,
      },
      primaryMotion:
        "Actor holds open palms in reluctant compliance while exhausted desk backdrop drifts forward.",
      secondaryMotion:
        "Subtle breathing cadence and ambient particle drift around depleted heart core.",
      muteTestAction:
        "Viewer sees an exhausted silhouette at a late-night desk with dimmed heart glow, immediately signaling emotional depletion.",
      props: ["images/ep14/scene1_exhausted_desk.jpg", "HmkBrandSignatureHook"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.55,
        ambientFilterOpacity: 0.62,
        mood: "Dim nocturnal fatigue",
      },
      audioGoal: {
        voiceoverIntent:
          "Deliver hook contrast: crushing yourself to say yes and calling it kindness.",
        sfxCueCategory: "hook_sub_impact_and_tick",
        musicBedMood: "Minimal tense nocturnal pulse",
      },
      subtitles: {
        captionCueIndices: [0, 1, 2, 3],
        kineticPunchTextFa: "اسمش مهربونی نیست!",
      },
      entryPoint:
        "Instant 0.0s hook lock with Hamidhmk signature flare and immediate relational tension.",
      exitPoint:
        "Viewer asks: 'Why did I say yes again when I was already exhausted?' -> crossfade to clinical naming.",
    },
    {
      sceneId: "ep14-scene-2-porcelain-mask",
      index: 1,
      titleFa: "نقابِ چینیِ باجِ عاطفی",
      titleEn: "Porcelain Mask & Fear of Rejection",
      startSec: 13.7,
      endSec: 20.46,
      durationSec: 6.76,
      narrativeGoal:
        "Name the mechanism: distinguish genuine kindness from fear-driven appeasement (emotional bribery).",
      knowledgeNodeIds: ["node-appraisal-rejection", "node-passive-yes"],
      metaphorIds: ["meta-porcelain-mask"],
      shotSize: "CU",
      cameraPosition: {
        angle: "Centered front close-up",
        movement: "Slow Ken Burns push-in (1.0 -> 1.055)",
        focalTarget: "Porcelain mask & pulsing heart",
        zoomRange: [1.0, 1.055],
      },
      characterState: {
        emotion: "explaining",
        handPose: "open",
        heartColorHex: "#EF4444",
        heartGlow: 0.9,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 0,
      },
      primaryMotion:
        "Actor shifts to explaining posture as porcelain mask backdrop fades in smoothly.",
      secondaryMotion:
        "Heart core brightens to 0.90 while explaining hand gesture arcs outward.",
      muteTestAction:
        "Porcelain smiling mask juxtaposed with tense red heart makes the split between outward smile and inward fear legible without audio.",
      props: ["images/ep14/scene2_porcelain_mask.jpg", "PorcelainMask"],
      lighting: {
        keyLightColor: "#EF4444",
        rimLightIntensity: 0.68,
        ambientFilterOpacity: 0.58,
        mood: "Fragile clinical reveal",
      },
      audioGoal: {
        voiceoverIntent:
          "Reframe people-pleasing as fear of rejection rather than true kindness.",
        sfxCueCategory: "glass_chime_reveal",
        musicBedMood: "Focused analytical tension",
      },
      subtitles: {
        captionCueIndices: [4, 5],
        kineticPunchTextFa: "باجِ عاطفی",
      },
      entryPoint:
        "Crossfade triggered by voiceover naming the psychological mechanism ('توی روان‌شناسی به این می‌گن...').",
      exitPoint:
        "Conceptual label lands; transitions into three concrete everyday examples.",
    },
    {
      sceneId: "ep14-scene-3-heavy-spheres",
      index: 2,
      titleFa: "سنگینیِ مسئولیتِ دیگران",
      titleEn: "Three Real-Life Weight Examples",
      startSec: 20.46,
      endSec: 37.5,
      durationSec: 17.04,
      narrativeGoal:
        "Illustrate how short-term compliance accumulates chronic resentment and boundary collapse across 3 concrete examples.",
      knowledgeNodeIds: [
        "node-anxiety-arousal",
        "node-short-relief",
        "node-long-resentment",
      ],
      metaphorIds: ["meta-heavy-spheres"],
      shotSize: "3_4_CORRIDOR",
      cameraPosition: {
        angle: "Centered medium-tight framing",
        movement: "Slow Ken Burns push-in (1.0 -> 1.055)",
        focalTarget: "Actor reaching hands & heavy spheres",
        zoomRange: [1.0, 1.055],
      },
      characterState: {
        emotion: "anxious",
        handPose: "reach",
        heartColorHex: "#EF4444",
        heartGlow: 0.84,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 10,
      },
      primaryMotion:
        "Actor transitions into anxious reach pose at frame 611 as heavy spheres accumulate across cues 6-11.",
      secondaryMotion:
        "Micro-tremor in orbit/heart pulse reflecting rising somatic tension.",
      muteTestAction:
        "Anxious posture reaching to hold heavy spheres shows escalating physical/emotional overload.",
      props: ["images/ep14/scene3_heavy_spheres.jpg", "HeavySpheres"],
      lighting: {
        keyLightColor: "#F97316",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.6,
        mood: "Pressurized somatic weight",
      },
      audioGoal: {
        voiceoverIntent:
          "Deliver 3 rapid relatable examples (overworking for others, smiling at disrespect, boundary collapse).",
        sfxCueCategory: "heavy_thud_sequence",
        musicBedMood: "Escalating rhythmic pulse",
      },
      subtitles: {
        captionCueIndices: [6, 7, 8, 9, 10, 11],
        kineticPunchTextFa: "خشمِ پنهان",
      },
      entryPoint:
        "Triggered by 'مثال اوّل' as anxiety escalates from abstract concept to lived moments.",
      exitPoint:
        "Peak resentment ('چرا قدرمو ندونستن') motivates the turning-point question.",
    },
    {
      sceneId: "ep14-scene-4-calm-key",
      index: 3,
      titleFa: "کلیدِ رهایی و پرسشِ پایانی",
      titleEn: "Golden Boundary Key & Therapeutic Rescuer",
      startSec: 37.5,
      endSec: 48.83,
      durationSec: 11.33,
      narrativeGoal:
        "Close the loop with a grounded boundary test question, follow CTA, and HMK's 1-Question Therapeutic Rescuer.",
      knowledgeNodeIds: ["node-boundary-test"],
      metaphorIds: ["meta-calm-key"],
      shotSize: "LOW_ANGLE",
      cameraPosition: {
        angle: "Grounded clarity framing",
        movement: "Slow Ken Burns push-in (1.0 -> 1.055)",
        focalTarget: "Golden heart glow & open stance",
        zoomRange: [1.0, 1.055],
      },
      characterState: {
        emotion: "clarity",
        handPose: "open",
        heartColorHex: "#FBBF24",
        heartGlow: 0.96,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 0,
      },
      primaryMotion:
        "Actor opens into calm upright clarity stance at frame 1122 with radiant golden heart core.",
      secondaryMotion:
        "Warm golden rim light blooms as HmkTherapeuticRescuer surfaces cleanly.",
      muteTestAction:
        "Posture straightens and heart shifts from tense red to warm gold (#FBBF24), visually communicating relief and boundary clarity.",
      props: [
        "images/ep14/scene4_calm_key.jpg",
        "GoldenKey",
        "HmkTherapeuticRescuer",
      ],
      lighting: {
        keyLightColor: "#FBBF24",
        rimLightIntensity: 0.85,
        ambientFilterOpacity: 0.5,
        mood: "Warm golden clarity",
      },
      audioGoal: {
        voiceoverIntent:
          "Ask the diagnostic question ('loved you or just used to you?'), seamless follow CTA, and closing rescuer question.",
        sfxCueCategory: "warm_gold_chime_resolve",
        musicBedMood: "Grounded resolved ambient warmth",
      },
      subtitles: {
        captionCueIndices: [12, 13, 14, 15],
        kineticPunchTextFa: "دوستت داشت یا عادت؟",
      },
      entryPoint:
        "Pivots from peak exhaustion into agency ('از خودت بپرس...').",
      exitPoint:
        "Seamless loop back to 0.0s hook via closing therapeutic rescuer question.",
    },
  ],
};
