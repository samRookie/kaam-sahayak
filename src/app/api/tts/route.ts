import { NextRequest, NextResponse } from "next/server";
import { requireAccessCode } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { synthesizeSpeech } from "@/lib/sarvam-client";
import {
  validateLanguageCode,
  validateSpeaker,
  validateText,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const authError = requireAccessCode(request);
  if (authError) return authError;

  const rateError = checkRateLimit(request, "tts");
  if (rateError) return rateError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const textResult = validateText(data.text);
  if (!textResult.ok) {
    return NextResponse.json({ error: textResult.error }, { status: 400 });
  }

  const langResult = validateLanguageCode(data.languageCode, true);
  if (!langResult.ok) {
    return NextResponse.json({ error: langResult.error }, { status: 400 });
  }

  const speakerResult = validateSpeaker(data.speaker, langResult.value);
  if (!speakerResult.ok) {
    return NextResponse.json({ error: speakerResult.error }, { status: 400 });
  }

  try {
    const result = await synthesizeSpeech({
      text: textResult.value,
      languageCode: langResult.value,
      speaker: speakerResult.value,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Could not play voice right now. Please try again." },
      { status: 502 }
    );
  }
}
