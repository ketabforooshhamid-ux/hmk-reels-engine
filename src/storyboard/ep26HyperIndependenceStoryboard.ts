import { StoryboardPlan } from "./schema";

export const ep26HyperIndependenceStoryboardPlan: StoryboardPlan = {
  id: "sb-ep26-hyper-independence-v3",
  episodeRef: "ep26_hyper_independence",
  knowledgeConceptId: "hyper-independence-armor-trap",
  fps: 30,
  totalDurationSec: 44.67,
  totalFrames: 1340,
  aspectRatio: "9:16",
  scenes: [
    {
      sceneId: "ep26-scene-1-armor-hook",
      index: 0,
      titleFa: "هوک بازتعریف: استقلالِ سالم نیست؛ زرهِ ترس از ناامید شدنه",
      titleEn: "Identity Reframing Hook: Hyper-Independence Armor",
      startSec: 0.0,
      endSec: 6.0,
      durationSec: 6.0,
      narrativeGoal:
        "Break the illusion that doing everything alone is healthy independence; name it as emotional armor against disappointment.",
      knowledgeNodeIds: ["node-hyper-independence-hook"],
      metaphorIds: ["metaphor-loneliness-armor"],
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
        "Even muted, the crossed-out healthy independence label vs armor badge reads instantly.",
      props: ["HmkBrandSignatureHook", "IdentityReframeCard"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.3,
        mood: "intimate_tension",
      },
      audioGoal: {
        voiceoverIntent: "Calm, unhurried Tehrani reframe with natural pauses",
        sfxCueCategory: "clarity_chime",
        musicBedMood: "theme_intimacy_tension",
      },
      subtitles: {
        captionCueIndices: [0, 1],
        kineticPunchTextFa: "زرهِ ترس از ناامید شدنه",
      },
      entryPoint: "Brand signature compass opens into reframe card",
      exitPoint: "Transitions into mirror confession question",
    },
    {
      sceneId: "ep26-scene-2-mirror-diagnosis",
      index: 1,
      titleFa: "آینه و تشخیص: تکیه‌کردن = زمین‌خوردن",
      titleEn: "Mirror Confession & Fear of Leaning",
      startSec: 6.0,
      endSec: 17.0,
      durationSec: 11.0,
      narrativeGoal:
        "Expose why refusing help even under crushing pressure feels safer: the nervous system learned that leaning equals falling.",
      knowledgeNodeIds: ["node-fear-of-leaning"],
      metaphorIds: ["metaphor-leaning-fall"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level analytical",
        movement: "subtle_hold",
        focalTarget: "Band 1 diagnosis card",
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
        "Mirror question collapses into the diagnosis equation: Leaning = Falling.",
      secondaryMotion:
        "Open hand gesture invites self-recognition.",
      muteTestAction:
        "Even muted, the equation card makes the defensive armor mechanism unmistakable.",
      props: ["ArmorDiagnosisCard"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.72,
        ambientFilterOpacity: 0.28,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Clear, empathetic diagnosis with breathing room",
        sfxCueCategory: "lock_click",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [2, 3, 4, 5],
        kineticPunchTextFa: "اگه تکیه کنی، زمین می‌خوری",
      },
      entryPoint: "Mirror question enters Band 1",
      exitPoint: "Transitions into 3 Signs enumeration",
    },
    {
      sceneId: "ep26-scene-3-three-signs",
      index: 2,
      titleFa: "۳ نشانه که تو این تله‌ای",
      titleEn: "3 Signs of Hyper-Independence",
      startSec: 17.0,
      endSec: 36.4,
      durationSec: 19.4,
      narrativeGoal:
        "Show the 3 concrete daily signs: solving everything before anyone arrives, hearing 'can I help?' as weakness, feeling exhausted from loneliness even in a crowd.",
      knowledgeNodeIds: ["node-3-hyper-independence-signs"],
      metaphorIds: ["metaphor-3-sign-cards"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level direct",
        movement: "subtle_hold",
        focalTarget: "Band 1 HmkDynamicEnumeration 3-sign grid",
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
        "HmkDynamicEnumeration pops each of the 3 signs in sync with spoken cues.",
      secondaryMotion:
        "Grounded posture keeps golden heart unobstructed in Band 2.",
      muteTestAction:
        "Even muted, 3 numbered cards in Band 1 communicate all 3 signs clearly.",
      props: ["HmkDynamicEnumeration"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.74,
        ambientFilterOpacity: 0.26,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Unhurried 1-2-3 pacing with 0.5-1.0s pauses",
        sfxCueCategory: "lock_click",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [6, 7, 8, 9, 10, 11, 12],
        kineticPunchTextFa: "وسط جمع هم از تنهایی خسته‌ای",
      },
      entryPoint: "3-sign grid enters Band 1",
      exitPoint: "Transitions into 1-question Therapeutic Rescuer",
    },
    {
      sceneId: "ep26-scene-4-rescuer-and-loop",
      index: 3,
      titleFa: "سؤال نجات‌بخش و حلقهٔ بی‌وقفه",
      titleEn: "1-Question Therapeutic Rescuer & Seamless Loop",
      startSec: 36.4,
      endSec: 44.67,
      durationSec: 8.27,
      narrativeGoal:
        "Prompt immediate comment/DM reflection with 1 piercing question, then loop seamlessly back to the opening hook.",
      knowledgeNodeIds: ["node-rescuer-question", "node-seamless-loop"],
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
        kineticPunchTextFa: "آخرین بار کی گفتی کمکم می‌کنی؟",
      },
      entryPoint: "Rescuer enters Band 3",
      exitPoint: "Loops cleanly to frame 0",
    },
  ],
};
