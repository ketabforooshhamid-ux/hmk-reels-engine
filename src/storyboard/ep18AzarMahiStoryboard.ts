import { StoryboardPlan } from "./schema";

export const ep18AzarMahiStoryboardPlan: StoryboardPlan = {
  id: "sb-ep18-azarmahi-burnout-v3",
  episodeRef: "ep18_azarmahi_burnout",
  knowledgeConceptId: "learned-industriousness-and-rumination",
  fps: 30,
  totalDurationSec: 84.2,
  totalFrames: 2526,
  aspectRatio: "9:16",
  scenes: [
    {
      sceneId: "ep18-scene-1-azarmahi-dopamine-hook",
      index: 0,
      titleFa: "قلاب: اعتیاد به شروعِ تازه و باج به مغز",
      titleEn: "Hook: Azar-Mahi Dopamine Addiction & Mental Bribery",
      startSec: 0.0,
      endSec: 19.1,
      durationSec: 19.1,
      narrativeGoal:
        "Hook viewer with the sweeping Azar-mahi folk belief and flip it: not fear of commitment, but addiction to novelty dopamine and bribing the brain.",
      knowledgeNodeIds: ["node-novelty-dopamine", "node-mental-bribe"],
      metaphorIds: ["metaphor-dopamine-escalation-arc"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level centered",
        movement: "slow_drift_in",
        focalTarget: "golden glowing heart and 3 escalating dopamine-alarm nodes",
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
        "Three escalating alarm nodes ignite sequentially above the centered actor in a dark charcoal studio, tracing novelty rush to suffocation alarm.",
      secondaryMotion:
        "Heart glow pulses steadily before transitioning toward analytical clarity.",
      muteTestAction:
        "Even muted, the 3 escalating nodes and tense posture convey restless dopamine chasing.",
      props: ["HmkBrandSignatureHook", "DopamineEscalationArc"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.3,
        mood: "intimate_tension",
      },
      audioGoal: {
        voiceoverIntent: "Sharp, provocative hook challenging the Azar-mahi stereotype",
        sfxCueCategory: "brand_pulse_and_lock_click",
        musicBedMood: "theme_intimacy_tension",
      },
      subtitles: {
        captionCueIndices: [0, 1, 2, 3, 4, 5],
        kineticPunchTextFa: "معتادِ شروعِ تازه",
      },
      entryPoint: "Brand signature compass opens into 3 escalating dopamine-alarm nodes",
      exitPoint: "Pause before psychological reframe",
    },
    {
      sceneId: "ep18-scene-2-rumination-reframe",
      index: 1,
      titleFa: "بازقاب‌بندی: تلاشِ آموخته‌شده و نشخوارِ ذهنی",
      titleEn: "Reframe: Learned Industriousness & Night Rumination",
      startSec: 19.1,
      endSec: 35.4,
      durationSec: 16.3,
      narrativeGoal:
        "Reframe restlessness from zodiac myth to Learned Industriousness and Rumination: the brain only feels alive in crisis and collapses in night silence.",
      knowledgeNodeIds: ["node-learned-industriousness", "node-night-rumination"],
      metaphorIds: ["metaphor-rumination-ring"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level steady",
        movement: "subtle_hold",
        focalTarget: "actor golden heart and tightening rumination ring",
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
        "A red-to-gold ring tightens around the chest as the callout reveals Learned Industriousness and Night Rumination.",
      secondaryMotion:
        "Cool slate ambient particles drift calmly while the golden heart stays the focal beacon.",
      muteTestAction:
        "Even muted, the tightening ring and callout convey internal restlessness vs. outward energy.",
      props: ["LearnedIndustriousnessRing"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.7,
        ambientFilterOpacity: 0.28,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Clear analytical reframe linking restlessness to rumination",
        sfxCueCategory: "whoosh",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [6, 7, 8, 9],
        kineticPunchTextFa: "تلاشِ آموخته‌شده",
      },
      entryPoint: "Transition from hook into psychological reframe",
      exitPoint: "Hand opens toward 3-sign enumeration",
    },
    {
      sceneId: "ep18-scene-3-three-signs",
      index: 2,
      titleFa: "سه نشونهٔ پنهانِ این چرخه",
      titleEn: "Three Hidden Signs of the Novelty-Rumination Cycle",
      startSec: 35.4,
      endSec: 63.9,
      durationSec: 28.5,
      narrativeGoal:
        "Break down 3 recognizable signs: (1) Constant goal switching, (2) Escaping silence into night rumination, (3) Silent exhaustion after excitement.",
      knowledgeNodeIds: [
        "node-goal-switching",
        "node-silence-escape",
        "node-post-thrill-burnout",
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
        "Dynamic Enumeration smoothly spotlights Sign 1 (Goal Switching), Sign 2 (Escaping Silence), and Sign 3 (Silent Burnout) below the character before docking to Band 1.",
      secondaryMotion:
        "Actor stays centered as visual anchor while concise cards glide in and dock back.",
      muteTestAction:
        "Even muted, the 3 numbered spotlighted cards clearly sequence the three signs.",
      props: ["HmkDynamicEnumeration"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.28,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Clear, rhythmic breakdown of all three behavioral signs",
        sfxCueCategory: "ui_tick",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [10, 11, 12, 13, 14, 15, 16],
        kineticPunchTextFa: "سه نشونهٔ پنهان",
      },
      entryPoint: "Three concise cards fan out in Band 1 above actor",
      exitPoint: "Final card docks smoothly before clarity beat",
    },
    {
      sceneId: "ep18-scene-4-clarity-rescuer-loop",
      index: 3,
      titleFa: "آزادیِ واقعی، سوالِ نجات و حلقهٔ بازگشت",
      titleEn: "True Freedom, 1-Question Rescuer & Seamless Loop",
      startSec: 63.9,
      endSec: 84.2,
      durationSec: 20.3,
      narrativeGoal:
        "Deliver the piercing truth on conscious staying, ask 1 therapeutic question, and bridge CTA seamlessly back to sentence 1.",
      knowledgeNodeIds: ["node-conscious-staying"],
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
        "Even muted, the warm golden heart and 1-question card signal grounded clarity.",
      props: ["HmkTherapeuticRescuer", "HmkBrandSignatureHook"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.78,
        ambientFilterOpacity: 0.26,
        mood: "warm_clarity",
      },
      audioGoal: {
        voiceoverIntent: "Grounded clarity statement, 1 piercing question, and seamless CTA loop",
        sfxCueCategory: "clarity_chime",
        musicBedMood: "theme_clarity_warmth",
      },
      subtitles: {
        captionCueIndices: [17, 18, 19, 20, 21, 22, 23, 24],
        kineticPunchTextFa: "موندنِ آگاهانه",
      },
      entryPoint: "Emerge into clarity with clarity_chime",
      exitPoint: "Brand compass lock seamless loop",
    },
  ],
};
