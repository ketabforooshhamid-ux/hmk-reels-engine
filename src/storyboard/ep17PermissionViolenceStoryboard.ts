import { StoryboardPlan } from "./schema";

export const ep17PermissionViolenceStoryboardPlan: StoryboardPlan = {
  id: "sb-ep17-permission-for-violence-v3",
  episodeRef: "ep17_permission_for_violence",
  knowledgeConceptId: "psychological-permission-for-violence",
  fps: 30,
  totalDurationSec: 68.5,
  totalFrames: 2055,
  aspectRatio: "9:16",
  scenes: [
    {
      sceneId: "ep17-scene-1-ordinary-tone-hook",
      index: 0,
      titleFa: "قلاب: مجوزِ آرامِ خشونت در ذهن",
      titleEn: "Hook: Violence Starts From an Ordinary Tone",
      startSec: 0.0,
      endSec: 15.4,
      durationSec: 15.4,
      narrativeGoal:
        "Hook viewer immediately by explaining that violence begins with an ordinary tone, not the final punch, as mental permission forms slowly.",
      knowledgeNodeIds: ["node-gradual-escalation", "node-mental-license"],
      metaphorIds: ["metaphor-tone-to-license-arc"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level centered",
        movement: "slow_drift_in",
        focalTarget: "golden glowing heart and 3 escalating tone-to-license nodes",
        zoomRange: [1.0, 1.02],
      },
      characterState: {
        emotion: "anxious",
        handPose: "temple",
        heartColorHex: "#EF4444",
        heartGlow: 0.94,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: -2,
      },
      primaryMotion:
        "Three escalating nodes ignite sequentially above the centered actor in a dark charcoal studio, tracing tone to mental license.",
      secondaryMotion:
        "Heart glow pulses steadily before transitioning toward analytical clarity.",
      muteTestAction:
        "Even muted, the 3 escalating nodes and tense posture convey how ordinary tone builds toward harm.",
      props: ["HmkBrandSignatureHook", "ToneToLicenseArc"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.3,
        mood: "intimate_tension",
      },
      audioGoal: {
        voiceoverIntent: "Grave, measured hook explaining how mental permission forms gradually",
        sfxCueCategory: "brand_pulse_and_lock_click",
        musicBedMood: "theme_intimacy_tension",
      },
      subtitles: {
        captionCueIndices: [0, 1, 2, 3, 4],
        kineticPunchTextFa: "مجوزِ خشونت",
      },
      entryPoint: "Brand signature compass opens into 3 escalating tone-to-license nodes",
      exitPoint: "Pause before creditor-victim reframe",
    },
    {
      sceneId: "ep17-scene-2-victim-creditor-reframe",
      index: 1,
      titleFa: "بازقاب‌بندی: ظالم خودشو طلبکار می‌بینه",
      titleEn: "Reframe: The Aggressor Sees Self as Creditor and Victim",
      startSec: 15.4,
      endSec: 21.5,
      durationSec: 6.1,
      narrativeGoal:
        "Reframe the aggressor's internal narrative: they do not see themselves as cruel, but as wronged and entitled.",
      knowledgeNodeIds: ["node-creditor-victim-distortion"],
      metaphorIds: ["metaphor-creditor-mask-ring"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level steady",
        movement: "subtle_hold",
        focalTarget: "actor golden heart and tilted scale ring",
        zoomRange: [1.0, 1.01],
      },
      characterState: {
        emotion: "explaining",
        handPose: "open",
        heartColorHex: "#FBBF24",
        heartGlow: 0.9,
        stageX: 0,
        stageY: 0,
        facingDeg: 3,
        spineBendDeg: 0,
      },
      primaryMotion:
        "A red distortion ring tightens around the chest as the callout reveals the creditor-victim illusion.",
      secondaryMotion:
        "Cool slate ambient particles drift calmly while the golden heart stays the focal beacon.",
      muteTestAction:
        "Even muted, the tightening distortion ring and callout convey self-justified grievance.",
      props: ["CreditorMaskRing"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.7,
        ambientFilterOpacity: 0.28,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Clear analytical reframe of the aggressor's self-image",
        sfxCueCategory: "ui_tick",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [5, 6],
        kineticPunchTextFa: "توهمِ طلبکاری",
      },
      entryPoint: "Transition from hook into creditor-victim reframe",
      exitPoint: "Hand opens toward 3-license enumeration",
    },
    {
      sceneId: "ep17-scene-3-three-licenses",
      index: 2,
      titleFa: "سه مجوزِ روانیِ خشونت",
      titleEn: "Three Psychological Licenses for Violence",
      startSec: 21.5,
      endSec: 47.1,
      durationSec: 25.6,
      narrativeGoal:
        "Break down the 3 psychological licenses: (1) Victim degradation, (2) Illusion of entitlement, (3) Zero-cost boundary violation.",
      knowledgeNodeIds: [
        "node-victim-degradation",
        "node-entitlement-illusion",
        "node-zero-cost-escalation",
      ],
      metaphorIds: ["metaphor-dynamic-enumeration-orbit"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level steady",
        movement: "subtle_hold",
        focalTarget: "centered actor with golden heart and lower-band spotlight card",
        zoomRange: [1.0, 1.01],
      },
      characterState: {
        emotion: "explaining",
        handPose: "open",
        heartColorHex: "#FBBF24",
        heartGlow: 0.92,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: -1,
      },
      primaryMotion:
        "Dynamic Enumeration smoothly spotlights License 1 (Victim Degradation), License 2 (Entitlement Illusion), and License 3 (Zero Cost) below the character.",
      secondaryMotion:
        "Actor stays centered as visual anchor while concise cards glide in and dock back.",
      muteTestAction:
        "Even muted, the 3 numbered spotlighted cards clearly sequence the three psychological licenses.",
      props: ["HmkDynamicEnumeration"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.28,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Clear, rhythmic breakdown of all three psychological licenses",
        sfxCueCategory: "ui_tick_lock_click_whoosh",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [7, 8, 9, 10, 11, 12, 13, 14, 15],
        kineticPunchTextFa: "سه مجوزِ روانی",
      },
      entryPoint: "Three concise cards fan out in Band 1 above actor",
      exitPoint: "Final card docks smoothly before boundary clarity beat",
    },
    {
      sceneId: "ep17-scene-4-cost-rescuer-loop",
      index: 3,
      titleFa: "هزینهٔ مرز، سوالِ نجات و پل به اپیزود بعد",
      titleEn: "Cost of Boundaries, 1-Question Rescuer & Next-Episode Bridge",
      startSec: 47.1,
      endSec: 68.5,
      durationSec: 21.4,
      narrativeGoal:
        "Deliver the piercing boundary truth, ask 1 therapeutic question, and bridge CTA cleanly to Ep18.",
      knowledgeNodeIds: ["node-boundary-cost"],
      metaphorIds: ["metaphor-compass-clarity"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level steady",
        movement: "slow_drift_in",
        focalTarget: "bright golden heart and single therapeutic rescuer question",
        zoomRange: [1.0, 1.02],
      },
      characterState: {
        emotion: "clarity",
        handPose: "reach",
        heartColorHex: "#FBBF24",
        heartGlow: 1.0,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 2,
      },
      primaryMotion:
        "The golden heart radiates brightly against the dark charcoal stage as the single Therapeutic Rescuer card enters smoothly.",
      secondaryMotion:
        "Closing bookend transitions into HAMIDHMK.IR brand compass lock for seamless loop.",
      muteTestAction:
        "Even muted, the warm golden heart and 1-question card signal emotional clarity and boundary strength.",
      props: ["HmkTherapeuticRescuer", "HmkBrandSignatureHook"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.78,
        ambientFilterOpacity: 0.26,
        mood: "warm_clarity",
      },
      audioGoal: {
        voiceoverIntent: "Grounded clarity statement, 1 piercing question, and seamless CTA bridge",
        sfxCueCategory: "clarity_chime",
        musicBedMood: "theme_clarity_warmth",
      },
      subtitles: {
        captionCueIndices: [16, 17, 18, 19, 20, 21, 22],
        kineticPunchTextFa: "هزینهٔ مرز",
      },
      entryPoint: "Emerge into clarity with clarity_chime",
      exitPoint: "Brand compass lock seamless loop",
    },
  ],
};
