import "server-only";
import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

/**
 * Verifies the shared ACCESS_CODE header (`x-access-code`).
 * Fails closed when ACCESS_CODE is missing on the server or mismatched.
 */
export function requireAccessCode(request: NextRequest): NextResponse | null {
  const configured = process.env.ACCESS_CODE?.trim();
  if (!configured) {
    return NextResponse.json(
      { error: "Server access code is not configured." },
      { status: 503 }
    );
  }

  const provided = request.headers.get("x-access-code")?.trim() ?? "";
  if (!provided) {
    return NextResponse.json(
      { error: "Access code required." },
      { status: 401 }
    );
  }

  const configuredBuf = Buffer.from(configured, "utf8");
  const providedBuf = Buffer.from(provided, "utf8");

  if (
    configuredBuf.length !== providedBuf.length ||
    !timingSafeEqual(configuredBuf, providedBuf)
  ) {
    return NextResponse.json(
      { error: "Invalid access code." },
      { status: 401 }
    );
  }

  return null;
}
