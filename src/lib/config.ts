export type VoiceLanguageCode =
  | "hi-IN"
  | "mr-IN"
  | "od-IN"
  | "te-IN"
  | "en-IN"
  | "bn-IN"
  | "gu-IN"
  | "kn-IN"
  | "ml-IN"
  | "pa-IN"
  | "ta-IN";

export type SttOnlyLanguageCode =
  | "as-IN"
  | "ur-IN"
  | "ne-IN"
  | "kok-IN"
  | "ks-IN"
  | "sd-IN"
  | "sa-IN"
  | "sat-IN"
  | "mni-IN"
  | "brx-IN"
  | "mai-IN"
  | "doi-IN";

export type SupportedLanguageCode = VoiceLanguageCode | SttOnlyLanguageCode;

export interface VoiceLanguageOption {
  code: VoiceLanguageCode;
  nativeName: string;
  englishName: string;
  ttsModel: "bulbul:v4-flash" | "bulbul:v3";
  speakers: readonly string[];
  v1FullUi: boolean;
}

/**
 * Languages confirmed in sarvamai@1.1.25 for BOTH speech-to-text (saaras:v4)
 * and text-to-speech (bulbul:v4-flash / bulbul:v3).
 * Odia uses `od-IN` on REST STT/TTS (not `or-IN`).
 */
export const VOICE_LANGUAGES: readonly VoiceLanguageOption[] = [
  {
    code: "hi-IN",
    nativeName: "हिन्दी",
    englishName: "Hindi",
    ttsModel: "bulbul:v4-flash",
    speakers: ["shubh_hi_customer", "ritu_hi_customer_warm", "simran_hi_assistant"],
    v1FullUi: true,
  },
  {
    code: "mr-IN",
    nativeName: "मराठी",
    englishName: "Marathi",
    ttsModel: "bulbul:v4-flash",
    speakers: ["ishita_mr_conversational", "ritu_mr_narration", "soham_mr_narration"],
    v1FullUi: true,
  },
  {
    code: "od-IN",
    nativeName: "ଓଡ଼ିଆ",
    englishName: "Odia",
    ttsModel: "bulbul:v3",
    speakers: ["shubh", "ritu", "priya"],
    v1FullUi: true,
  },
  {
    code: "te-IN",
    nativeName: "తెలుగు",
    englishName: "Telugu",
    ttsModel: "bulbul:v4-flash",
    speakers: ["kavitha_te_conversation", "pooja_te_conversation", "tarun_te_narration"],
    v1FullUi: true,
  },
  {
    code: "en-IN",
    nativeName: "English (India)",
    englishName: "English",
    ttsModel: "bulbul:v4-flash",
    speakers: ["shubh_en_narration_gentle", "simran_en_customer", "ishita_en_customer"],
    v1FullUi: true,
  },
  {
    code: "bn-IN",
    nativeName: "বাংলা",
    englishName: "Bengali",
    ttsModel: "bulbul:v4-flash",
    speakers: ["arnab_bn_conversation", "roopa_bn_conversational"],
    v1FullUi: false,
  },
  {
    code: "gu-IN",
    nativeName: "ગુજરાતી",
    englishName: "Gujarati",
    ttsModel: "bulbul:v4-flash",
    speakers: ["bhavik_gu_conversation", "pooja_gu_conversational", "pooja_gu_customer"],
    v1FullUi: false,
  },
  {
    code: "kn-IN",
    nativeName: "ಕನ್ನಡ",
    englishName: "Kannada",
    ttsModel: "bulbul:v4-flash",
    speakers: ["chaitra_kn_conversation", "chetan_kn_conversation"],
    v1FullUi: false,
  },
  {
    code: "ml-IN",
    nativeName: "മലയാളം",
    englishName: "Malayalam",
    ttsModel: "bulbul:v3",
    speakers: ["shubh", "ritu", "priya"],
    v1FullUi: false,
  },
  {
    code: "pa-IN",
    nativeName: "ਪੰਜਾਬੀ",
    englishName: "Punjabi",
    ttsModel: "bulbul:v4-flash",
    speakers: ["anand_pa_conversation", "anand_pa_customer", "harpreet_pa_narration"],
    v1FullUi: false,
  },
  {
    code: "ta-IN",
    nativeName: "தமிழ்",
    englishName: "Tamil",
    ttsModel: "bulbul:v4-flash",
    speakers: ["gokul_ta_narration", "vijay_ta_narration"],
    v1FullUi: false,
  },
] as const;

export const STT_ONLY_LANGUAGES: readonly { code: SttOnlyLanguageCode; nativeName: string; englishName: string }[] = [
  { code: "as-IN", nativeName: "অসমীয়া", englishName: "Assamese" },
  { code: "ur-IN", nativeName: "اردو", englishName: "Urdu" },
  { code: "ne-IN", nativeName: "नेपाली", englishName: "Nepali" },
  { code: "kok-IN", nativeName: "कोंकणी", englishName: "Konkani" },
  { code: "ks-IN", nativeName: "کٲشُر", englishName: "Kashmiri" },
  { code: "sd-IN", nativeName: "سنڌي", englishName: "Sindhi" },
  { code: "sa-IN", nativeName: "संस्कृतम्", englishName: "Sanskrit" },
  { code: "sat-IN", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", englishName: "Santali" },
  { code: "mni-IN", nativeName: "মৈতৈলোন্", englishName: "Manipuri" },
  { code: "brx-IN", nativeName: "बर'", englishName: "Bodo" },
  { code: "mai-IN", nativeName: "मैथिली", englishName: "Maithili" },
  { code: "doi-IN", nativeName: "डोगरी", englishName: "Dogri" },
] as const;

export const ALLOWED_VOICE_LANGUAGE_CODES = new Set<string>(VOICE_LANGUAGES.map((l) => l.code));
export const ALLOWED_ALL_LANGUAGE_CODES = new Set<string>([
  ...VOICE_LANGUAGES.map((l) => l.code),
  ...STT_ONLY_LANGUAGES.map((l) => l.code),
]);

export const SARVAM_MODELS = {
  agent: "sarvam-105b",
  stt: "saaras:v4",
  ttsV4: "bulbul:v4-flash",
  ttsV3: "bulbul:v3",
} as const;

export const INPUT_LIMITS = {
  maxImageBytes: 5 * 1024 * 1024, // 5 MB
  maxAudioBytes: 5 * 1024 * 1024, // 5 MB
  maxTextLength: 1000,
  allowedImageTypes: new Set(["image/jpeg", "image/png"]),
  allowedAudioTypes: new Set(["audio/webm", "audio/wav", "audio/wave", "audio/x-wav", "audio/ogg", "audio/mp4", "audio/m4a", "audio/x-m4a"]),
} as const;

/**
 * Estimated pay-as-you-go INR rates from Sarvam docs (excluding GST).
 * NOTE: Verify exact Bulbul TTS per-1K-char rate before live launch (see README.md).
 */
export const ESTIMATED_PRICING_INR = {
  sttPerMinute: 0.49,
  ttsPerThousandChars: 1.5, // Conservative placeholder — confirm on Sarvam billing page
  llmInputPerMillionTokens: 10.0,
  llmOutputPerMillionTokens: 25.0,
  docAiParsePerPage: 0.5,
} as const;

export type SarvamRouteName = "agent" | "bill" | "stt" | "tts";

/**
 * Mock mode is ON by default. Only explicitly setting MOCK_SARVAM="false" enables live calls.
 */
export function isMockMode(): boolean {
  return process.env.MOCK_SARVAM !== "false";
}

/**
 * Returns true ONLY when MOCK_SARVAM === "false" AND the route name is explicitly
 * listed in the comma-separated LIVE_ROUTES environment variable (default: empty).
 */
export function isRouteLive(route: SarvamRouteName): boolean {
  if (isMockMode()) return false;
  const raw = process.env.LIVE_ROUTES ?? "";
  if (!raw.trim()) return false;
  const allowed = raw
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(route);
}

export function getVoiceLanguage(code: string): VoiceLanguageOption | undefined {
  return VOICE_LANGUAGES.find((l) => l.code === code);
}
