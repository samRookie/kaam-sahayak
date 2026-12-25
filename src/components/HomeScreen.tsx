"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  ChevronRight,
  Clock,
  Keyboard,
  Mic,
  Send,
  Settings,
  Sun,
  Volume2,
  X,
} from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import type { TaskItem, V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  tasks: TaskItem[];
  accessCode: string;
  onChangeAccessCode: (next: string) => void;
  isSubmitting: boolean;
  submitError: string | null;
  onClearSubmitError: () => void;
  onSimulateSpeak: () => void;
  onSubmitTypedTask: (text: string) => Promise<boolean>;
  onOpenTask: (taskId: string) => void;
  onOpenBillPhoto: () => void;
  onOpenCheckIn: () => void;
  onOpenSettings: () => void;
  onReplay: (text: string) => void;
}

type HomeStatus = "idle" | "listening" | "understanding" | "done";

export function HomeScreen({
  languageCode,
  tasks,
  accessCode,
  onChangeAccessCode,
  isSubmitting,
  submitError,
  onClearSubmitError,
  onSimulateSpeak,
  onSubmitTypedTask,
  onOpenTask,
  onOpenBillPhoto,
  onOpenCheckIn,
  onOpenSettings,
  onReplay,
}: Props) {
  const s = UI_STRINGS[languageCode];
  const [showTyping, setShowTyping] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<HomeStatus>("idle");
  const textInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (showTyping) {
      textInputRef.current?.focus();
    }
  }, [showTyping]);

  // Sort overdue tasks first while preserving relative order.
  const visibleTasks = tasks
    .filter((t) => t.status !== "done")
    .sort((a, b) => Number(b.isOverdue) - Number(a.isOverdue));

  const statusText =
    status === "listening"
      ? s.statusListening
      : status === "understanding"
        ? s.statusUnderstanding
        : status === "done"
          ? s.statusDone
          : "";

  function handleMicClick() {
    setStatus("listening");
    onSimulateSpeak();
  }

  function handleReplayClick(text: string) {
    setStatus("done");
    onReplay(text);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;
    const cleaned = typedText.trim();
    if (!cleaned) {
      setError(s.typeEmptyError);
      return;
    }
    setError(null);
    onClearSubmitError();
    setStatus("understanding");
    const ok = await onSubmitTypedTask(cleaned);
    if (ok) {
      setTypedText("");
      setShowTyping(false);
    } else {
      setStatus("idle");
    }
  }

  return (
    <section className="stack-md" aria-labelledby="home-title">
      <div className="top-bar">
        <h1 id="home-title" className="top-bar-title">
          {s.homeTitle}
        </h1>
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onOpenSettings}
          aria-label={s.settingsLabel}
        >
          <Settings size={20} aria-hidden="true" />
          <span>{s.settingsLabel}</span>
        </button>
      </div>

      <div className="card">
        <div className="prompt-stack">
          <p className="muted-text">{s.speakPrompt}</p>
          <button
            type="button"
            className="btn btn-outline btn-compact"
            onClick={() => handleReplayClick(s.speakPrompt)}
            aria-label={s.replay}
          >
            <Volume2 size={20} aria-hidden="true" />
            <span>{s.replay}</span>
          </button>
        </div>

        <div className="mic-area">
          <button
            type="button"
            className="mic-btn-wrap"
            onClick={handleMicClick}
          >
            <span className="mic-circle" aria-hidden="true">
              <Mic size={44} aria-hidden="true" />
            </span>
            <span className="mic-label">{s.micLabel}</span>
          </button>
          <p className="mic-status" aria-live="polite">
            {statusText}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setShowTyping((prev) => !prev)}
          aria-expanded={showTyping}
        >
          <Keyboard size={20} aria-hidden="true" />
          <span>{s.typeLabel}</span>
        </button>

        {showTyping && (
          <form onSubmit={handleSubmit} className="stack-sm">
            <label htmlFor="task-text-input" className="sr-only">
              {s.typePlaceholder}
            </label>
            <textarea
              ref={textInputRef}
              id="task-text-input"
              rows={2}
              maxLength={1000}
              className="text-input text-area"
              value={typedText}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "task-text-error" : undefined}
              onChange={(e) => {
                setTypedText(e.target.value);
                if (error) setError(null);
              }}
              placeholder={s.typePlaceholder}
            />
            <label htmlFor="access-code-input" className="muted-text">
              {s.accessCodeLabel}
            </label>
            <input
              id="access-code-input"
              type="password"
              autoComplete="off"
              className="text-input"
              value={accessCode}
              onChange={(e) => {
                onChangeAccessCode(e.target.value);
                if (submitError) onClearSubmitError();
              }}
              placeholder={s.accessCodePlaceholder}
            />
            {(error || submitError) && (
              <div id="task-text-error" className="error-box" role="alert">
                <AlertTriangle size={20} aria-hidden="true" />
                <div className="stack-sm">
                  <span>{error ?? submitError}</span>
                  <button
                    type="button"
                    className="btn btn-outline btn-compact"
                    onClick={() => handleReplayClick(error ?? submitError ?? "")}
                    aria-label={s.replay}
                  >
                    <Volume2 size={18} aria-hidden="true" />
                    <span>{s.replay}</span>
                  </button>
                </div>
              </div>
            )}
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-outline"
                disabled={isSubmitting}
                onClick={() => {
                  setTypedText("");
                  setError(null);
                  onClearSubmitError();
                  setShowTyping(false);
                }}
              >
                <X size={20} aria-hidden="true" />
                <span>{s.cancel}</span>
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                <Send size={20} aria-hidden="true" />
                <span>{isSubmitting ? s.statusUnderstanding : s.sendLabel}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onOpenBillPhoto}
        >
          <Camera size={20} aria-hidden="true" />
          <span>{s.scanBillLabel}</span>
        </button>

        <button type="button" className="btn btn-outline" onClick={onOpenCheckIn}>
          <Sun size={20} aria-hidden="true" />
          <span>{s.checkInLabel}</span>
        </button>
      </div>

      <div className="stack-sm">
        <h2 className="section-title">{s.todayTasksTitle}</h2>
        {visibleTasks.length === 0 ? (
          <div className="card">
            <p className="muted-text">{s.noTasksText}</p>
          </div>
        ) : (
          visibleTasks.map((task) => (
            <button
              key={task.id}
              type="button"
              className={`task-card-btn task-card-row ${task.isOverdue ? "task-card-btn-overdue" : ""}`}
              onClick={() => onOpenTask(task.id)}
            >
              <span className="task-card-content">
                {task.isOverdue && (
                  <span className="overdue-badge">
                    <AlertTriangle size={16} aria-hidden="true" />
                    <span>{s.overdueBadge}</span>
                  </span>
                )}
                <span className="task-card-title">{task.title}</span>
                <span className="task-card-due">
                  <Clock size={16} aria-hidden="true" />
                  <span>{task.dueText}</span>
                </span>
              </span>
              <ChevronRight size={22} aria-hidden="true" className="task-card-chevron" />
            </button>
          ))
        )}
      </div>
    </section>
  );
}
