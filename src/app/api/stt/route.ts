import { NextRequest, NextResponse } from "next/server";
import { requireAccessCode } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { transcribeSpeech } from "@/lib/sarvam-client";
import { validateAudioFile, validateLanguageCode } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const authError = requireAccessCode(request);
  if (authError) return authError;

  const rateError = checkRateLimit(request, "stt");
  if (rateError) return rateError;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const fileResult = validateAudioFile(formData.get("file"));
  if (!fileResult.ok) {
    return NextResponse.json({ error: fileResult.error }, { status: 400 });
  }

  const langResult = validateLanguageCode(formData.get("languageCode"), false);
  if (!langResult.ok) {
    return NextResponse.json({ error: langResult.error }, { status: 400 });
  }

  try {
    const result = await transcribeSpeech({
      file: fileResult.value,
      languageCode: langResult.value,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Could not understand the audio. Please try again." },
      { status: 502 }
    );
  }
}
