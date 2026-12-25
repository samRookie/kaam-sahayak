"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Camera,
  Clock,
  Keyboard,
  Mic,
  Send,
  Settings,
  Sun,
  Volume2,
} from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import type { TaskItem, V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  tasks: TaskItem[];
  onSimulateSpeak: () => void;
  onSubmitTypedTask: (text: string) => void;
  onOpenTask: (taskId: string) => void;
  onOpenBillPhoto: () => void;
  onOpenCheckIn: () => void;
  onOpenSettings: () => void;
  onReplay: (text: string) => void;
}

export function HomeScreen({
  languageCode,
  tasks,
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

  const visibleTasks = tasks.filter((t) => t.status !== "done");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = typedText.trim();
    if (!cleaned) {
      setError(s.typePlaceholder);
      return;
    }
    setError(null);
    onSubmitTypedTask(cleaned);
    setTypedText("");
    setShowTyping(false);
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
        <div className="top-bar">
          <p className="muted-text">{s.speakPrompt}</p>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={() => onReplay(s.speakPrompt)}
            aria-label={s.replay}
          >
            <Volume2 size={20} aria-hidden="true" />
            <span>{s.replay}</span>
          </button>
        </div>

        <div className="mic-area">
          <button
            type="button"
            className="mic-btn"
            onClick={onSimulateSpeak}
            aria-label={s.micLabel}
          >
            <Mic size={44} aria-hidden="true" />
          </button>
          <span className="mic-label">{s.micLabel}</span>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setShowTyping((prev) => !prev)}
            aria-expanded={showTyping}
          >
            <Keyboard size={20} aria-hidden="true" />
            <span>{s.typeLabel}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onOpenBillPhoto}
          >
            <Camera size={20} aria-hidden="true" />
            <span>{s.scanBillLabel}</span>
          </button>
        </div>

        {showTyping && (
          <form onSubmit={handleSubmit} className="stack-sm">
            <label htmlFor="task-text-input" className="sr-only">
              {s.typePlaceholder}
            </label>
            <input
              id="task-text-input"
              type="text"
              maxLength={1000}
              className="text-input"
              value={typedText}
              onChange={(e) => setTypedText(e.target.value)}
              placeholder={s.typePlaceholder}
            />
            {error && (
              <div className="error-box" role="alert">
                <AlertTriangle size={20} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
            <button type="submit" className="btn btn-primary">
              <Send size={20} aria-hidden="true" />
              <span>{s.sendLabel}</span>
            </button>
          </form>
        )}
      </div>

      <button type="button" className="btn btn-outline" onClick={onOpenCheckIn}>
        <Sun size={20} aria-hidden="true" />
        <span>{s.checkInLabel}</span>
      </button>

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
              className={`task-card-btn ${task.isOverdue ? "task-card-btn-overdue" : ""}`}
              onClick={() => onOpenTask(task.id)}
            >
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
            </button>
          ))
        )}
      </div>
    </section>
  );
}
