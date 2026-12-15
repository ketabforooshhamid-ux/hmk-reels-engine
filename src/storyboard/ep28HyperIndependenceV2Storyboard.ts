import { StoryboardPlan } from "./schema";

export const ep28HyperIndependenceV2StoryboardPlan: StoryboardPlan = {
  id: "sb-ep28-hyper-independence-v2-v3",
  episodeRef: "ep28_hyper_independence_v2",
  knowledgeConceptId: "hyper-independence-armor-v2",
  fps: 30,
  totalDurationSec: 32.77,
  totalFrames: 983,
  aspectRatio: "9:16",
  scenes: [
    {
      sceneId: "ep28-scene-1-reframe-hook",
      index: 0,
      titleFa: "هوک بازتعریف: این قوی بودن نیست؛ زرهِ ترس از زخمی شدنه",
      titleEn: "Identity Reframing Hook: Armor of Fear",
      startSec: 0.0,
      endSec: 4.03,
      durationSec: 4.03,
      narrativeGoal:
        "Reframe hyper-independence from strength to an armor built from fear of getting hurt again.",
      knowledgeNodeIds: ["node-armor-hook-v2"],
      metaphorIds: ["metaphor-armor-shield"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level centered",
        movement: "slow_drift_in",
        focalTarget: "golden glowing heart and reframe banner",
        zoomRange: [1.0, 1.02],
      },
      characterState: {
        emotion: "anxious",
        handPose: "temple",
        heartColorHex: "#FBBF24",
        heartGlow: 0.94,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: -2,
      },
      primaryMotion:
        "Brand signature opens into the identity-reframe card in Band 1.",
      secondaryMotion:
        "Golden heart pulses steadily in charcoal studio void.",
      muteTestAction:
        "Even muted, the crossed-out strength label vs fear-armor badge reads instantly.",
      props: ["HmkBrandSignatureHook", "ArmorReframeCard"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.3,
        mood: "intimate_tension",
      },
      audioGoal: {
        voiceoverIntent: "Fluid, natural Tehrani reframe with crisp pacing",
        sfxCueCategory: "clarity_chime",
        musicBedMood: "theme_intimacy_tension",
      },
      subtitles: {
        captionCueIndices: [0, 1],
        kineticPunchTextFa: "زرهِ ترس از زخمی شدنه",
      },
      entryPoint: "Brand signature compass opens into reframe card",
      exitPoint: "Transitions into mirror confession & mechanism",
    },
    {
      sceneId: "ep28-scene-2-blindspot",
      index: 1,
      titleFa: "نقطهٔ کور: سریع میگی نه، خودم هستم",
      titleEn: "Mirror Confession & Mechanism",
      startSec: 4.03,
      endSec: 12.14,
      durationSec: 8.11,
      narrativeGoal:
        "Reflect the automatic 'no, I got it' reflex and explain the brain's fear of leaning on someone.",
      knowledgeNodeIds: ["node-reflex-v2"],
      metaphorIds: ["metaphor-reflex-wall"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level analytical",
        movement: "subtle_hold",
        focalTarget: "Band 1 mirror confession card",
        zoomRange: [1.01, 1.02],
      },
      characterState: {
        emotion: "explaining",
        handPose: "open",
        heartColorHex: "#F59E0B",
        heartGlow: 0.92,
        stageX: 0,
        stageY: 0,
        facingDeg: 2,
        spineBendDeg: 0,
      },
      primaryMotion:
        "Mirror confession card pops the automatic refusal and reveals the deeper fear.",
      secondaryMotion:
        "Open hand gesture invites self-recognition.",
      muteTestAction:
        "Even muted, the quote vs mechanism badge makes the reflex clear.",
      props: ["ArmorMechanismCard"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.28,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Clear, grounded insight with clean inter-cue pauses",
        sfxCueCategory: "lock_click",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [2, 3, 4, 5],
        kineticPunchTextFa: "تکیه کنی، دردش کشنده‌تره",
      },
      entryPoint: "Mirror confession enters Band 1",
      exitPoint: "Transitions into 3 signs enumeration",
    },
    {
      sceneId: "ep28-scene-3-three-signs",
      index: 2,
      titleFa: "سه نشونه که تو این زره‌ای",
      titleEn: "3 Signs of Hyper-Independence Armor",
      startSec: 12.14,
      endSec: 26.69,
      durationSec: 14.55,
      narrativeGoal:
        "Deliver the 3 concrete signs in Band 1 without occluding the centered character or golden heart.",
      knowledgeNodeIds: ["node-three-signs-v2"],
      metaphorIds: ["metaphor-enumeration-cards"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level direct",
        movement: "subtle_hold",
        focalTarget: "Band 1 HmkDynamicEnumeration",
        zoomRange: [1.01, 1.01],
      },
      characterState: {
        emotion: "explaining",
        handPose: "open",
        heartColorHex: "#FBBF24",
        heartGlow: 0.94,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 0,
      },
      primaryMotion:
        "Dynamic enumeration highlights each of the 3 signs in sync with voice cues.",
      secondaryMotion:
        "Grounded posture keeps golden heart unobstructed in Band 2.",
      muteTestAction:
        "Even muted, the numbered 3-sign checklist is immediately save-worthy.",
      props: ["HmkDynamicEnumeration"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.74,
        ambientFilterOpacity: 0.26,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Crisp enumeration with breathing pauses",
        sfxCueCategory: "ui_tick",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [6, 7, 8, 9, 10, 11, 12],
        kineticPunchTextFa: "سه نشونهٔ زرهِ قوی بودن",
      },
      entryPoint: "Enumeration enters Band 1",
      exitPoint: "Transitions into 1-question Therapeutic Rescuer",
    },
    {
      sceneId: "ep28-scene-4-rescuer-and-loop",
      index: 3,
      titleFa: "سؤال نجات‌بخش و حلقهٔ بی‌وقفه",
      titleEn: "1-Question Therapeutic Rescuer & Seamless Loop",
      startSec: 26.69,
      endSec: 32.77,
      durationSec: 6.08,
      narrativeGoal:
        "Prompt immediate comment/DM reflection with 1 piercing question, then loop seamlessly back to the opening hook.",
      knowledgeNodeIds: ["node-rescuer-question-v2", "node-seamless-loop-v2"],
      metaphorIds: ["metaphor-therapeutic-rescuer"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level direct",
        movement: "slow_drift_in",
        focalTarget: "Band 3 HmkTherapeuticRescuer",
        zoomRange: [1.02, 1.0],
      },
      characterState: {
        emotion: "clarity",
        handPose: "open",
        heartColorHex: "#FBBF24",
        heartGlow: 1.0,
        stageX: 0,
        stageY: 0,
        facingDeg: 0,
        spineBendDeg: 0,
      },
      primaryMotion:
        "HmkTherapeuticRescuer anchors Band 3, followed by HmkBrandSignatureHook closing loop.",
      secondaryMotion:
        "Hand rests on golden heart in warm clarity resolve.",
      muteTestAction:
        "Even muted, the single Rescuer question card invites reflection.",
      props: ["HmkTherapeuticRescuer", "HmkBrandSignatureHook"],
      lighting: {
        keyLightColor: "#CBD5E1",
        rimLightIntensity: 0.8,
        ambientFilterOpacity: 0.22,
        mood: "clarity_resolve",
      },
      audioGoal: {
        voiceoverIntent: "Warm intimate question + seamless loop handoff",
        sfxCueCategory: "clarity_chime",
        musicBedMood: "theme_clarity_resolve",
      },
      subtitles: {
        captionCueIndices: [13, 14, 15],
        kineticPunchTextFa: "کی گفتی کمکم می‌کنی؟",
      },
      entryPoint: "Rescuer enters Band 3",
      exitPoint: "Loops cleanly to frame 0",
    },
  ],
};
