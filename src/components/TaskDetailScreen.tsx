"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Trash2,
  Volume2,
} from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import { formatShortDate } from "@/client/storage";
import type { TaskItem, V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  task: TaskItem;
  onBack: () => void;
  onMarkDone: (taskId: string) => void;
  onMarkLater: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onReplay: (text: string) => void;
}

export function TaskDetailScreen({
  languageCode,
  task,
  onBack,
  onMarkDone,
  onMarkLater,
  onDelete,
  onReplay,
}: Props) {
  const s = UI_STRINGS[languageCode];
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [doneVisual, setDoneVisual] = useState(task.status === "done");

  function handleDone() {
    setDoneVisual(true);

    // Allowed GSAP animation #1: task card moving to Done (respects reduced motion)
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (cardRef.current) {
        gsap.to(cardRef.current, {
          y: 12,
          opacity: 0.72,
          duration: 0.28,
          ease: "power2.out",
          onComplete: () => {
            mm.revert();
            onMarkDone(task.id);
          },
        });
      } else {
        onMarkDone(task.id);
      }
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mm.revert();
      onMarkDone(task.id);
    }
  }

  return (
    <section className="stack-md" aria-labelledby="task-detail-title">
      <div className="top-bar">
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onBack}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{s.back}</span>
        </button>
        <h1 id="task-detail-title" className="top-bar-title">
          {s.taskDetailTitle}
        </h1>
      </div>

      <div
        ref={cardRef}
        className={`card ${
          doneVisual ? "card-done" : task.isOverdue ? "card-overdue" : ""
        }`}
      >
        {task.isOverdue && !doneVisual && (
          <span className="overdue-badge">
            <AlertTriangle size={16} aria-hidden="true" />
            <span>{s.overdueBadge}</span>
          </span>
        )}

        <div className="top-bar">
          <h2 className="section-title">{task.title}</h2>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={() => onReplay(`${task.title}. ${task.dueText}`)}
            aria-label={s.replay}
          >
            <Volume2 size={20} aria-hidden="true" />
            <span>{s.replay}</span>
          </button>
        </div>

        <p className="task-card-due">
          <Clock size={18} aria-hidden="true" />
          <span>{task.dueText}</span>
        </p>

        {task.steps.length > 0 && (
          <ol className="steps-list">
            {task.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        )}

        {task.bill && (
          <p className="turmeric-note">
            {s.keptUntilPrefix} {formatShortDate(task.bill.keptUntilIso, languageCode)}
          </p>
        )}

        {doneVisual && <p className="muted-text">{s.taskDoneNotice}</p>}
      </div>

      {!confirmDelete ? (
        <div className="btn-row-3">
          <button type="button" className="btn btn-primary" onClick={handleDone}>
            <Check size={22} aria-hidden="true" />
            <span>{s.doneBtn}</span>
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onMarkLater(task.id)}
          >
            <Clock size={22} aria-hidden="true" />
            <span>{s.laterBtn}</span>
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmDelete(true)}
          >
            <Trash2 size={22} aria-hidden="true" />
            <span>{s.deleteBtn}</span>
          </button>
        </div>
      ) : (
        <div className="card card-overdue" role="alertdialog" aria-label={s.deleteBtn}>
          <p>{s.deleteBtn}?</p>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setConfirmDelete(false)}
            >
              <span>{s.keepIt}</span>
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onDelete(task.id)}
            >
              <Trash2 size={20} aria-hidden="true" />
              <span>{s.deleteBtn}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
