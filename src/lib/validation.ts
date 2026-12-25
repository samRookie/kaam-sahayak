import {
  ALLOWED_ALL_LANGUAGE_CODES,
  ALLOWED_VOICE_LANGUAGE_CODES,
  INPUT_LIMITS,
  getVoiceLanguage,
  type SupportedLanguageCode,
  type VoiceLanguageCode,
} from "./config";

export interface ValidationFailure {
  ok: false;
  error: string;
}

export interface ValidationSuccess<T> {
  ok: true;
  value: T;
}

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

export function validateText(raw: unknown): ValidationResult<string> {
  if (typeof raw !== "string") {
    return { ok: false, error: "Please enter text." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "Text cannot be empty." };
  }
  if (trimmed.length > INPUT_LIMITS.maxTextLength) {
    return {
      ok: false,
      error: `Text must be ${INPUT_LIMITS.maxTextLength} characters or fewer.`,
    };
  }
  return { ok: true, value: trimmed };
}

export function validateLanguageCode(
  raw: unknown,
  requireVoiceSupport: true
): ValidationResult<VoiceLanguageCode>;
export function validateLanguageCode(
  raw: unknown,
  requireVoiceSupport?: false
): ValidationResult<SupportedLanguageCode>;
export function validateLanguageCode(
  raw: unknown,
  requireVoiceSupport = false
): ValidationResult<SupportedLanguageCode> {
  if (typeof raw !== "string") {
    return { ok: false, error: "Language code is required." };
  }
  const code = raw.trim();
  const allowSet = requireVoiceSupport
    ? ALLOWED_VOICE_LANGUAGE_CODES
    : ALLOWED_ALL_LANGUAGE_CODES;

  if (!allowSet.has(code)) {
    return { ok: false, error: "Selected language is not supported." };
  }
  return { ok: true, value: code as SupportedLanguageCode };
}

export function validateSpeaker(
  rawSpeaker: unknown,
  languageCode: VoiceLanguageCode
): ValidationResult<string> {
  const lang = getVoiceLanguage(languageCode);
  if (!lang) {
    return { ok: false, error: "Voice language not supported." };
  }
  if (rawSpeaker === undefined || rawSpeaker === null || rawSpeaker === "") {
    return { ok: true, value: lang.speakers[0] };
  }
  if (typeof rawSpeaker !== "string") {
    return { ok: false, error: "Invalid voice selection." };
  }
  if (!lang.speakers.includes(rawSpeaker)) {
    return { ok: false, error: "Selected voice is not allowed for this language." };
  }
  return { ok: true, value: rawSpeaker };
}

function normalizeMimeType(mimeType: string): string {
  return mimeType.split(";")[0]?.trim().toLowerCase() ?? "";
}

export function validateAudioFile(file: unknown): ValidationResult<File> {
  if (!(file instanceof File)) {
    return { ok: false, error: "Audio file is required." };
  }
  if (file.size === 0) {
    return { ok: false, error: "Audio file is empty." };
  }
  if (file.size > INPUT_LIMITS.maxAudioBytes) {
    return { ok: false, error: "Audio file exceeds the 5 MB limit." };
  }
  const mime = normalizeMimeType(file.type);
  if (!INPUT_LIMITS.allowedAudioTypes.has(mime)) {
    return { ok: false, error: "Unsupported audio file type." };
  }
  return { ok: true, value: file };
}

export function validateImageFile(file: unknown): ValidationResult<File> {
  if (!(file instanceof File)) {
    return { ok: false, error: "Bill photo is required." };
  }
  if (file.size === 0) {
    return { ok: false, error: "Bill photo is empty." };
  }
  if (file.size > INPUT_LIMITS.maxImageBytes) {
    return { ok: false, error: "Bill photo exceeds the 5 MB limit." };
  }
  const mime = normalizeMimeType(file.type);
  if (!INPUT_LIMITS.allowedImageTypes.has(mime)) {
    return { ok: false, error: "Only JPEG or PNG bill photos are allowed." };
  }
  return { ok: true, value: file };
}
