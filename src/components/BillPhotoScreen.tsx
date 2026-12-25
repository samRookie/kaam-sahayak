"use client";

import { useRef, useState } from "react";
import { AlertTriangle, ArrowLeft, Camera, RotateCcw, Volume2 } from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import { checkAndCompressBillPhoto } from "@/client/image-quality";
import type { V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  onBack: () => void;
  onPhotoAccepted: () => void;
  onReplay: (text: string) => void;
}

export function BillPhotoScreen({
  languageCode,
  onBack,
  onPhotoAccepted,
  onReplay,
}: Props) {
  const s = UI_STRINGS[languageCode];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [issue, setIssue] = useState<"too_dark" | "too_blurry" | "invalid_file" | null>(
    null
  );

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    // Reset input value so the same file can be retried.
    e.target.value = "";
    if (!file) return;

    const result = await checkAndCompressBillPhoto(file);
    if (!result.ok) {
      setIssue(result.reason ?? "invalid_file");
      return;
    }

    setIssue(null);
    // Discard compressed photo immediately in mock mode — no live upload performed.
    onPhotoAccepted();
  }

  const issueTitle =
    issue === "too_dark"
      ? s.tooDarkTitle
      : issue === "too_blurry"
        ? s.tooBlurryTitle
        : s.genericError;

  const issueTip =
    issue === "too_dark"
      ? s.tooDarkTip
      : issue === "too_blurry"
        ? s.tooBlurryTip
        : s.invalidFileTip;

  return (
    <section className="stack-md" aria-labelledby="bill-photo-title">
      <div className="top-bar">
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onBack}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{s.back}</span>
        </button>
        <h1 id="bill-photo-title" className="top-bar-title">
          {s.billPhotoTitle}
        </h1>
      </div>

      <div className="bill-frame">
        <Camera size={44} aria-hidden="true" />
        <p>{s.billGuideText}</p>
        <button
          type="button"
          className="btn btn-secondary btn-compact"
          onClick={() => onReplay(s.billGuideText)}
          aria-label={s.replay}
        >
          <Volume2 size={20} aria-hidden="true" />
          <span>{s.replay}</span>
        </button>
      </div>

      {issue && (
        <div className="error-box" role="alert">
          <AlertTriangle size={24} aria-hidden="true" />
          <div className="stack-sm">
            <strong>{issueTitle}</strong>
            <span>{issueTip}</span>
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={() => onReplay(`${issueTitle} ${issueTip}`)}
            >
              <Volume2 size={18} aria-hidden="true" />
              <span>{s.replay}</span>
            </button>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        capture="environment"
        className="sr-only"
        onChange={handleFileChange}
      />

      <button
        type="button"
        className="btn btn-primary"
        onClick={() => fileInputRef.current?.click()}
      >
        {issue ? (
          <RotateCcw size={22} aria-hidden="true" />
        ) : (
          <Camera size={22} aria-hidden="true" />
        )}
        <span>{issue ? s.tryAgainBtn : s.takePhotoBtn}</span>
      </button>

      {process.env.NODE_ENV !== "production" && (
        <button
          type="button"
          className="btn btn-outline"
          onClick={onPhotoAccepted}
        >
          <span>{s.billResultTitle} (dev)</span>
        </button>
      )}
    </section>
  );
}
