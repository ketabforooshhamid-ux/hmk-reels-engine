import { KnowledgeConcept } from "../schema";

export const ep14PeoplePleasingKnowledge: KnowledgeConcept = {
  id: "concept-ep14-people-pleasing",
  episodeRef: "Reel-Ep14-PeoplePleasing-60s",
  titleFa: "باجِ عاطفی با نقابِ مهربونی (خشنودسازیِ اجباری)",
  titleEn: "People-Pleasing, Passive Accommodation & Appeasement",
  domain: "Interpersonal Psychology & Cognitive-Behavioral Formulation",
  clinicalStatus: {
    isFormalDiagnosis: false,
    classificationNote:
      "People-pleasing and the fawn/appeasement pattern are descriptive behavioral and relational concepts, not formal diagnoses in the DSM-5-TR or ICD-11.",
  },
  summaryFa:
    "الگوی اولویت‌دادنِ مزمن به آسایش و تأییدِ دیگران به قیمتِ نادیده‌گرفتنِ نیازها و مرزهای خود، که اغلب برای کاهشِ فوریِ اضطرابِ طرد شدن یا تعارض رخ می‌دهد اما در بلندمدت به فرسودگی و خشمِ پنهان منجر می‌شود.",
  summaryEn:
    "A chronic pattern of prioritizing others' comfort and approval over one's own needs and boundaries to reduce acute fear of rejection or conflict, producing short-term relief at the cost of long-term exhaustion and hidden resentment.",
  sources: [
    {
      id: "src-psychtools-passive-2026",
      citation:
        "Psychology Tools (2026). Passive Communication & People-Pleasing: Cognitive-Behavioral Maintenance Cycle.",
      authors: "Psychology Tools Clinical Editorial",
      year: 2026,
      studyType: "clinical-framework",
      evidenceStrength: "clinical-framework",
      url: "https://www.psychologytools.com/articles/passive-communication-and-people-pleasing",
      notes:
        "Details the CBT maintenance loop: negative prediction ('They won't like me') -> anxiety -> passive accommodation -> absence of corrective experience.",
    },
    {
      id: "src-leung-formulation-2026",
      citation:
        "Leung, T. (2026). Psychology of People-Pleasing: Models, Research & Clinical Formulation.",
      authors: "Dr. Tiffany Leung",
      year: 2026,
      studyType: "systematic-review",
      evidenceStrength: "correlational",
      url: "https://www.tiffany-leung.com/post/psychology-people-pleasing-models-research-clinical-formulation",
      notes:
        "Clarifies that psychology has no single unified construct for people-pleasing; distinguishes rejection sensitivity, self-silencing, masking, and contextual safety adaptations.",
    },
    {
      id: "src-chrysalis-fawn-2025",
      citation:
        "Chrysalis Psychology & Wellbeing (2025). Fawn Response and People-Pleasing: Threat Appeasement vs. Diagnosis.",
      authors: "Chrysalis Clinical Team",
      year: 2025,
      studyType: "clinical-framework",
      evidenceStrength: "clinical-framework",
      url: "https://www.chrysalispsychwell.com.au/post/fawn-response-people-pleasing-psychologist-hobart",
      notes:
        "Distinguishes descriptive appeasement/fawn survival strategies from formal ICD-11 or DSM-5-TR diagnoses.",
    },
    {
      id: "src-alfahmi-wellbeing-2026",
      citation:
        "The Relationship Between People Pleaser Behavior and Psychological Well-Being in Generation Z (2026).",
      authors: "ResearchGate / Alfahmi et al. (cited)",
      year: 2026,
      studyType: "correlational",
      evidenceStrength: "correlational",
      url: "https://www.researchgate.net/publication/412226851_The_Relationship_Between_People_Pleaser_Behavior_and_Psychological_Well-Being_in_Generation_Z",
      notes:
        "Correlational evidence linking higher people-pleasing tendencies with diminished psychological well-being, suppressed self-expression, and vulnerability to exploitation.",
    },
  ],
  scientificClaims: [
    {
      id: "claim-cbt-cycle",
      statement:
        "Passive accommodation is maintained by a negative-reinforcement CBT cycle: anticipating rejection triggers anxiety, compliance delivers short-term relief, and the person never gathers corrective evidence that speaking up is survivable.",
      evidenceStrength: "clinical-framework",
      sourceIds: ["src-psychtools-passive-2026"],
      uncertaintyNote:
        "Individual drivers vary; in genuinely unsafe environments, compliance can be protective rather than a cognitive distortion.",
    },
    {
      id: "claim-non-diagnostic",
      statement:
        "People-pleasing and the fawn/appeasement response are descriptive behavioral formulations rather than formal psychiatric diagnoses in DSM-5-TR or ICD-11.",
      evidenceStrength: "clinical-framework",
      sourceIds: ["src-leung-formulation-2026", "src-chrysalis-fawn-2025"],
      uncertaintyNote:
        "Researchers study overlapping sub-constructs (self-silencing, rejection sensitivity, non-assertiveness) rather than one single validated disorder.",
    },
    {
      id: "claim-wellbeing-cost",
      statement:
        "Chronic non-assertiveness and people-pleasing correlate with lower psychological well-being, bottled-up resentment, emotional exhaustion, and one-sided relationships.",
      evidenceStrength: "correlational",
      sourceIds: ["src-alfahmi-wellbeing-2026", "src-psychtools-passive-2026"],
      uncertaintyNote:
        "Most quantitative findings in this area are correlational and culturally bounded, not proof of a single universal causal pathway.",
    },
  ],
  causalModel: {
    nodes: [
      {
        id: "node-trigger-request",
        label: "Interpersonal Request & Ambiguous Tension",
        labelFa: "درخواست بیرونی یا احتمال دلخوری",
        kind: "trigger",
        description:
          "Another person asks for a favor, expresses dissatisfaction, or creates mild relational tension.",
      },
      {
        id: "node-appraisal-rejection",
        label: "Catastrophic Rejection Prediction",
        labelFa: "پیش‌بینی طرد شدن یا خشم طرف مقابل",
        kind: "appraisal",
        description:
          "Automatic belief that saying no or expressing a need will cause rejection, anger, or abandonment.",
      },
      {
        id: "node-anxiety-arousal",
        label: "Acute Threat & Nervous System Arousal",
        labelFa: "اضطراب و تپش هشدار در بدن",
        kind: "emotion_nervous_system",
        description:
          "Somatic dread and urgency to neutralize relational tension immediately.",
      },
      {
        id: "node-passive-yes",
        label: "Reflexive Compliance / Self-Silencing",
        labelFa: "بلهٔ خودکار و سرکوبِ نیازِ شخصی",
        kind: "behavior",
        description:
          "Agreeing before checking personal capacity, smiling through disrespect, or over-explaining.",
      },
      {
        id: "node-short-relief",
        label: "Short-Term Tension Relief",
        labelFa: "آرامشِ موقت و تأییدِ سطحی",
        kind: "short_term_relief",
        description:
          "Immediate drop in anxiety because conflict was avoided, reinforcing the habit.",
      },
      {
        id: "node-long-resentment",
        label: "Exhaustion, Resentment & Unchanged Beliefs",
        labelFa: "فرسودگی، خشمِ پنهان و تداومِ ترس",
        kind: "long_term_cost",
        description:
          "Chronic depletion, hidden anger toward self/others, and zero corrective learning.",
      },
      {
        id: "node-boundary-test",
        label: "Titrated Boundary & Behavioral Experiment",
        labelFa: "نهِ سنجیده و آزمایشِ مرز",
        kind: "intervention",
        description:
          "Practicing a low-stakes, respectful 'no' to test whether the predicted catastrophe actually occurs.",
      },
    ],
    edges: [
      {
        id: "edge-1",
        from: "node-trigger-request",
        to: "node-appraisal-rejection",
        mechanism:
          "Rejection-sensitive appraisal interprets a routine request as a loyalty or safety test.",
        polarity: "reinforcing",
        timescale: "immediate",
        sourceIds: ["src-leung-formulation-2026", "src-psychtools-passive-2026"],
      },
      {
        id: "edge-2",
        from: "node-appraisal-rejection",
        to: "node-anxiety-arousal",
        mechanism:
          "Anticipated social threat activates acute somatic anxiety.",
        polarity: "reinforcing",
        timescale: "immediate",
        sourceIds: ["src-psychtools-passive-2026"],
      },
      {
        id: "edge-3",
        from: "node-anxiety-arousal",
        to: "node-passive-yes",
        mechanism:
          "Compliance is deployed as an immediate appeasement strategy to quiet the alarm.",
        polarity: "reinforcing",
        timescale: "immediate",
        sourceIds: ["src-chrysalis-fawn-2025", "src-psychtools-passive-2026"],
      },
      {
        id: "edge-4",
        from: "node-passive-yes",
        to: "node-short-relief",
        mechanism:
          "Avoiding immediate conflict yields rapid negative reinforcement.",
        polarity: "reinforcing",
        timescale: "immediate",
        sourceIds: ["src-psychtools-passive-2026"],
      },
      {
        id: "edge-5",
        from: "node-short-relief",
        to: "node-long-resentment",
        mechanism:
          "Repeated self-sacrifice depletes energy, blocks corrective experiences, and erodes psychological well-being.",
        polarity: "reinforcing",
        timescale: "chronic",
        sourceIds: ["src-alfahmi-wellbeing-2026", "src-psychtools-passive-2026"],
      },
      {
        id: "edge-6",
        from: "node-boundary-test",
        to: "node-appraisal-rejection",
        mechanism:
          "Corrective relational evidence weakens catastrophic predictions about speaking up.",
        polarity: "inhibiting",
        timescale: "hours",
        sourceIds: ["src-psychtools-passive-2026"],
      },
    ],
  },
  visualMetaphors: [
    {
      id: "meta-exhausted-desk",
      metaphorName: "Overloaded Late-Night Desk",
      metaphorNameFa: "میزِ سنگینِ نیمه‌شب",
      targetConceptNodeId: "node-long-resentment",
      visualDescription:
        "Actor hunched at a dimly lit desk late at night, carrying unfinished burdens of others while depleted.",
      hmkAssetMapping: {
        backdropAsset: "images/ep14/scene1_exhausted_desk.jpg",
        heartColorHex: "#334155",
        actorEmotion: "neutral",
        actorHandPose: "open",
      },
      isMetaphorNotLiteralFact: true,
      metaphorLimitation:
        "Depicts subjective emotional exhaustion visually; people-pleasing also occurs in energetic daytime work and social settings.",
    },
    {
      id: "meta-porcelain-mask",
      metaphorName: "Porcelain Kindness Mask",
      metaphorNameFa: "نقابِ چینیِ لبخند",
      targetConceptNodeId: "node-passive-yes",
      visualDescription:
        "A fragile porcelain smiling mask held over the actor's silhouette, hiding red anxious heart arousal underneath.",
      hmkAssetMapping: {
        backdropAsset: "images/ep14/scene2_porcelain_mask.jpg",
        tactileProp: "PorcelainMask",
        heartColorHex: "#EF4444",
        actorEmotion: "explaining",
        actorHandPose: "open",
      },
      isMetaphorNotLiteralFact: true,
      metaphorLimitation:
        "Metaphor for the gap between outward compliance and internal anxiety; it does not imply all kindness is fake or manipulative.",
    },
    {
      id: "meta-heavy-spheres",
      metaphorName: "Carried Heavy Spheres",
      metaphorNameFa: "گوی‌های سنگینِ مسئولیتِ دیگران",
      targetConceptNodeId: "node-anxiety-arousal",
      visualDescription:
        "Actor reaching to hold multiple heavy spheres belonging to others while internal tension mounts.",
      hmkAssetMapping: {
        backdropAsset: "images/ep14/scene3_heavy_spheres.jpg",
        tactileProp: "HeavySpheres",
        heartColorHex: "#EF4444",
        actorEmotion: "anxious",
        actorHandPose: "reach",
      },
      isMetaphorNotLiteralFact: true,
      metaphorLimitation:
        "Visualizes somatic burden and over-responsibility; real boundaries are conversational and relational, not physical weights.",
    },
    {
      id: "meta-calm-key",
      metaphorName: "Golden Boundary Key",
      metaphorNameFa: "کلیدِ طلاییِ مرزگذاری",
      targetConceptNodeId: "node-boundary-test",
      visualDescription:
        "Warm golden heart glow (#FBBF24) and calm open stance signaling self-respecting boundary clarity.",
      hmkAssetMapping: {
        backdropAsset: "images/ep14/scene4_calm_key.jpg",
        tactileProp: "GoldenKey",
        heartColorHex: "#FBBF24",
        actorEmotion: "clarity",
        actorHandPose: "open",
      },
      isMetaphorNotLiteralFact: true,
      metaphorLimitation:
        "Symbolizes psychological clarity and agency; healthy boundary-setting is an iterative skill, not a one-click unlock.",
    },
  ],
  misconceptionGuards: [
    {
      id: "guard-not-kindness",
      commonMyth:
        "Saying yes to everyone is simply being a kind, generous person—or conversely, all helpfulness is toxic people-pleasing.",
      evidenceBasedCorrection:
        "Genuine kindness is chosen and flexible; compulsive people-pleasing is threat-driven appeasement organized around avoiding rejection or conflict, often accompanied by resentment.",
      sourceIds: ["src-leung-formulation-2026", "src-psychtools-passive-2026"],
    },
    {
      id: "guard-not-diagnosis",
      commonMyth:
        "People-pleasing or the 'fawn response' is an official clinical psychiatric diagnosis.",
      evidenceBasedCorrection:
        "Neither people-pleasing nor fawning is a formal DSM-5-TR or ICD-11 diagnosis; clinicians use them as descriptive formulations alongside context and safety.",
      sourceIds: ["src-chrysalis-fawn-2025", "src-leung-formulation-2026"],
    },
    {
      id: "guard-safety-context",
      commonMyth:
        "Accommodation is always irrational and anyone can stop it instantly by just saying no.",
      evidenceBasedCorrection:
        "In genuinely coercive or high-risk situations, compliance may be a rational safety strategy; behavioral experiments should start with low-stakes, safe relationships.",
      sourceIds: ["src-psychtools-passive-2026", "src-leung-formulation-2026"],
    },
  ],
  learningObjectives: [
    {
      id: "obj-distinguish-kindness",
      audienceOutcomeFa:
        "تشخیصِ تفاوتِ میانِ مهربانیِ انتخابی و باجِ عاطفیِ ناشی از ترسِ طرد شدن.",
      audienceOutcomeEn:
        "Distinguish chosen kindness from fear-driven compulsive accommodation.",
      observableShift:
        "Viewer pauses before giving an automatic 'yes' and checks for internal dread or resentment.",
    },
    {
      id: "obj-spot-relief-trap",
      audienceOutcomeFa:
        "درکِ اینکه آرامشِ لحظه‌ایِ بله‌گفتن، اضطرابِ بلندمدت را تثبیت می‌کند.",
      audienceOutcomeEn:
        "Recognize how short-term conflict avoidance reinforces long-term anxiety and depletion.",
      observableShift:
        "Viewer notices post-compliance anger/rumination as a boundary signal rather than a personal flaw.",
    },
  ],
  narrativeOpportunities: {
    hookAngleFa:
      "به قیمتِ لِه شدنِ خودت به همه بگی باشه و اسمشو بذاری مهربونی!",
    hookAngleEn:
      "Crushing yourself to say yes to everyone—and calling it kindness.",
    openLoops: [
      "چرا با وجودِ خستگی و بی‌میلی، بازم لبخند می‌زنی و قبول می‌کنی؟",
      "اگه یه بار واقعی نه بگی و طرف بره، واقعاً دوستت داشته یا فقط بهت عادت داشته؟",
    ],
    muteTestVisualBeat:
      "Actor holds a smiling porcelain mask while heart pulses red (#EF4444), shoulders sink under heavy spheres, then drops the burden into warm golden clarity (#FBBF24).",
    therapeuticRescuerQuestionFa:
      "راستی، می‌دونی گرون‌ترین باجی که آدم‌ها به اسمِ مهربونی می‌دن چیه؟",
    therapeuticRescuerQuestionEn:
      "By the way, do you know the highest price people pay in the name of being 'nice'?",
  },
};
