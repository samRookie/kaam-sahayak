"use client";

import { ArrowLeft, Check, Volume2, X } from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import type { PendingAgentDraft, V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  draft: PendingAgentDraft;
  onConfirm: () => void;
  onCancel: () => void;
  onReplay: (text: string) => void;
}

export function TaskConfirmScreen({
  languageCode,
  draft,
  onConfirm,
  onCancel,
  onReplay,
}: Props) {
  const s = UI_STRINGS[languageCode];
  const spokenText = `${draft.understood} ${draft.confirmationPrompt}`;

  return (
    <section className="stack-md" aria-labelledby="confirm-title">
      <div className="top-bar">
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onCancel}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{s.back}</span>
        </button>
        <h1 id="confirm-title" className="top-bar-title">
          {draft.isSampleFallback ? s.sampleConfirmTitle : s.confirmTitle}
        </h1>
      </div>

      {draft.isSampleFallback && (
        <div className="card card-highlight" role="status">
          <p className="turmeric-note">{s.agentFallbackNotice}</p>
        </div>
      )}

      <div className="card card-highlight">
        <div className="top-bar">
          <h2 className="section-title">{s.understoodLabel}</h2>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={() => onReplay(spokenText)}
            aria-label={s.replay}
          >
            <Volume2 size={20} aria-hidden="true" />
            <span>{s.replay}</span>
          </button>
        </div>

        <p>{draft.understood}</p>

        <hr className="divider" />

        <h3 className="section-title">{s.stepsLabel}</h3>
        <ol className="steps-list">
          {draft.steps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>

        <p className="muted-text">
          {draft.isSampleFallback ? (
            s.noDueDateSample
          ) : (
            <>
              <strong>{s.dueLabel}:</strong> {draft.suggestedDueText}
            </>
          )}
        </p>

        <p>{draft.confirmationPrompt}</p>
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          <X size={20} aria-hidden="true" />
          <span>{s.cancel}</span>
        </button>
        <button type="button" className="btn btn-primary" onClick={onConfirm}>
          <Check size={20} aria-hidden="true" />
          <span>{draft.isSampleFallback ? s.saveSampleBtn : s.addTaskBtn}</span>
        </button>
      </div>
    </section>
  );
}
