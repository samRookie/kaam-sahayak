"use client";

import { ArrowLeft, Check, Volume2 } from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import type { PendingBillResult, V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  bill: PendingBillResult;
  onBack: () => void;
  onSaveAsTask: () => void;
  onReplay: (text: string) => void;
}

export function BillResultScreen({
  languageCode,
  bill,
  onBack,
  onSaveAsTask,
  onReplay,
}: Props) {
  const s = UI_STRINGS[languageCode];

  return (
    <section className="stack-md" aria-labelledby="bill-result-title">
      <div className="top-bar">
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onBack}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{s.back}</span>
        </button>
        <h1 id="bill-result-title" className="top-bar-title">
          {s.billResultTitle}
        </h1>
      </div>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => onReplay(bill.spokenSummary)}
      >
        <Volume2 size={22} aria-hidden="true" />
        <span>{s.listenSummaryBtn}</span>
      </button>

      <div className="card">
        <div>
          <p className="muted-text">{s.amountLabel}</p>
          <p className="bill-value">{bill.amount}</p>
          <p className="bill-original-line">
            <strong>{s.originalLineLabel}:</strong> {bill.amountOriginalLine}
          </p>
        </div>

        <hr className="divider" />

        <div>
          <p className="muted-text">{s.dueDateLabel}</p>
          <p className="bill-value">{bill.dueDate}</p>
          <p className="bill-original-line">
            <strong>{s.originalLineLabel}:</strong> {bill.dueDateOriginalLine}
          </p>
        </div>

        <hr className="divider" />

        <div>
          <p className="muted-text">{s.actionLabel}</p>
          <p className="section-title">{bill.action}</p>
          <p className="bill-original-line">
            <strong>{s.originalLineLabel}:</strong> {bill.actionOriginalLine}
          </p>
        </div>
      </div>

      <p className="muted-text">{s.photoDeletedNote}</p>

      <button type="button" className="btn btn-primary" onClick={onSaveAsTask}>
        <Check size={22} aria-hidden="true" />
        <span>{s.saveBillTaskBtn}</span>
      </button>
    </section>
  );
}
