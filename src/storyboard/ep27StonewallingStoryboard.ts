import { StoryboardPlan } from "./schema";

export const ep27StonewallingStoryboardPlan: StoryboardPlan = {
  id: "sb-ep27-stonewalling-v3",
  episodeRef: "ep27_stonewalling",
  knowledgeConceptId: "punitive-stonewalling-trap",
  fps: 30,
  totalDurationSec: 34.86,
  totalFrames: 1046,
  aspectRatio: "9:16",
  scenes: [
    {
      sceneId: "ep27-scene-1-reframe-hook",
      index: 0,
      titleFa: "هوک بازتعریف: صبوری و خویشتن‌داری نیست؛ مجازاتِ با سکوته",
      titleEn: "Identity Reframing Hook: Punitive Stonewalling",
      startSec: 0.0,
      endSec: 3.59,
      durationSec: 3.59,
      narrativeGoal:
        "Break the illusion that going silent during conflict is calm self-control; name it as punitive silence.",
      knowledgeNodeIds: ["node-stonewalling-hook"],
      metaphorIds: ["metaphor-ice-wall"],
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
        "Even muted, the crossed-out patience label vs punitive silence badge reads instantly.",
      props: ["HmkBrandSignatureHook", "StonewallReframeCard"],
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
        kineticPunchTextFa: "مجازاتِ با سکوته",
      },
      entryPoint: "Brand signature compass opens into reframe card",
      exitPoint: "Transitions into ice-wall mirror confession",
    },
    {
      sceneId: "ep27-scene-2-ice-wall",
      index: 1,
      titleFa: "دیوار کشیدن و یخ‌زدنِ رابطه",
      titleEn: "The Ice Wall & Freezing the Relationship",
      startSec: 3.59,
      endSec: 14.32,
      durationSec: 10.73,
      narrativeGoal:
        "Show the exact moment someone shuts down mid-argument ('nothing is wrong, you know what you did') and freezes the bond until the partner breaks.",
      knowledgeNodeIds: ["node-freezing-bond"],
      metaphorIds: ["metaphor-ice-wall"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level analytical",
        movement: "subtle_hold",
        focalTarget: "Band 1 ice-wall confession card",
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
        "Mirror confession card pops the silent phrase and reveals the freezing mechanism.",
      secondaryMotion:
        "Open hand gesture invites self-recognition.",
      muteTestAction:
        "Even muted, the quote vs freezing-bond card makes the stonewalling dynamic clear.",
      props: ["IceWallDiagnosisCard"],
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
        captionCueIndices: [2, 3, 4, 5, 6, 7],
        kineticPunchTextFa: "داری رابطه‌رو یخ می‌زنی",
      },
      entryPoint: "Mirror confession enters Band 1",
      exitPoint: "Transitions into Healthy Space vs Punitive Silence contrast",
    },
    {
      sceneId: "ep27-scene-3-space-vs-punishment",
      index: 2,
      titleFa: "فرقِ فاصلهٔ سالم با سکوتِ تنبیهی",
      titleEn: "Healthy Time-Out vs Punitive Stonewalling",
      startSec: 14.32,
      endSec: 26.3,
      durationSec: 11.98,
      narrativeGoal:
        "Give viewers the save-worthy diagnostic contrast: healthy space names a return time ('back at 8 PM'), punitive silence withholds until submission.",
      knowledgeNodeIds: ["node-healthy-space-contrast"],
      metaphorIds: ["metaphor-contrast-cards"],
      shotSize: "MCU",
      cameraPosition: {
        angle: "eye-level direct",
        movement: "subtle_hold",
        focalTarget: "Band 1 contrast comparison card",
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
        "Two-row contrast card pops Healthy Space (with return time) then Punitive Silence.",
      secondaryMotion:
        "Grounded posture keeps golden heart unobstructed in Band 2.",
      muteTestAction:
        "Even muted, green checkmark vs red cross contrast communicates the distinction.",
      props: ["SpaceVsPunishmentCard"],
      lighting: {
        keyLightColor: "#94A3B8",
        rimLightIntensity: 0.74,
        ambientFilterOpacity: 0.26,
        mood: "cognitive_focus",
      },
      audioGoal: {
        voiceoverIntent: "Crisp contrast delivery with clear breathing pauses",
        sfxCueCategory: "ui_tick",
        musicBedMood: "theme_inner_conflict",
      },
      subtitles: {
        captionCueIndices: [8, 9, 10, 11, 12],
        kineticPunchTextFa: "فاصلهٔ سالم vs سکوتِ تنبیهی",
      },
      entryPoint: "Contrast card enters Band 1",
      exitPoint: "Transitions into 1-question Therapeutic Rescuer",
    },
    {
      sceneId: "ep27-scene-4-rescuer-and-loop",
      index: 3,
      titleFa: "سؤال نجات‌بخش و حلقهٔ بی‌وقفه",
      titleEn: "1-Question Therapeutic Rescuer & Seamless Loop",
      startSec: 26.3,
      endSec: 34.86,
      durationSec: 8.56,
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
        captionCueIndices: [13, 14, 15, 16],
        kineticPunchTextFa: "آروم بودی یا تنبیهش می‌کردی؟",
      },
      entryPoint: "Rescuer enters Band 3",
      exitPoint: "Loops cleanly to frame 0",
    },
  ],
};
