import { NextRequest, NextResponse } from "next/server";
import { requireAccessCode } from "@/lib/auth";
import { SarvamReplyError } from "@/lib/parse-reply";
import { checkRateLimit } from "@/lib/rate-limit";
import { runTaskAgent } from "@/lib/sarvam-client";
import { validateLanguageCode, validateText } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const authError = requireAccessCode(request);
  if (authError) return authError;

  const rateError = checkRateLimit(request, "agent");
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

  const langResult = validateLanguageCode(data.languageCode, false);
  if (!langResult.ok) {
    return NextResponse.json({ error: langResult.error }, { status: 400 });
  }

  try {
    const result = await runTaskAgent({
      text: textResult.value,
      languageCode: langResult.value,
    });
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof SarvamReplyError) {
      return NextResponse.json(
        {
          error: "Could not read the assistant reply. Please try again.",
          errorType: err.errorType,
        },
        { status: 502 }
      );
    }
    return NextResponse.json(
      { error: "Could not process your request right now. Please try again." },
      { status: 502 }
    );
  }
}
