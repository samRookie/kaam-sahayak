"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowLeft, Check, Clock, Volume2 } from "lucide-react";
import { UI_STRINGS } from "@/client/i18n";
import type { TaskItem, V1LanguageCode } from "@/client/types";

interface Props {
  languageCode: V1LanguageCode;
  tasks: TaskItem[];
  onBack: () => void;
  onNotToday: () => void;
  onOpenTask: (taskId: string) => void;
  onReplay: (text: string) => void;
}

export function CheckInScreen({
  languageCode,
  tasks,
  onBack,
  onNotToday,
  onOpenTask,
  onReplay,
}: Props) {
  const s = UI_STRINGS[languageCode];
  const cardRef = useRef<HTMLDivElement | null>(null);

  const topThree = tasks.filter((t) => t.status !== "done").slice(0, 3);

  useEffect(() => {
    // Allowed GSAP animation #2: check-in card appearing (respects reduced motion)
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.32,
          ease: "power2.out",
        });
      }
    });
    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="stack-md" aria-labelledby="check-in-title">
      <div className="top-bar">
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onBack}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{s.back}</span>
        </button>
        <h1 id="check-in-title" className="top-bar-title">
          {s.checkInTitle}
        </h1>
      </div>

      <div ref={cardRef} className="card card-highlight">
        <div className="top-bar">
          <p>{s.checkInGreeting}</p>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={() => onReplay(s.checkInGreeting)}
            aria-label={s.replay}
          >
            <Volume2 size={20} aria-hidden="true" />
            <span>{s.replay}</span>
          </button>
        </div>

        <h2 className="section-title">{s.checkInTopThree}</h2>

        {topThree.length === 0 ? (
          <p className="muted-text">{s.noTasksText}</p>
        ) : (
          <div className="stack-sm">
            {topThree.map((task) => (
              <button
                key={task.id}
                type="button"
                className="task-card-btn"
                onClick={() => onOpenTask(task.id)}
              >
                <span className="task-card-title">{task.title}</span>
                <span className="task-card-due">
                  <Clock size={16} aria-hidden="true" />
                  <span>{task.dueText}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        <p className="muted-text">{s.quietHoursNote}</p>
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn-outline" onClick={onNotToday}>
          <span>{s.notToday}</span>
        </button>
        <button type="button" className="btn btn-primary" onClick={onBack}>
          <Check size={20} aria-hidden="true" />
          <span>{s.yesToday}</span>
        </button>
      </div>
    </section>
  );
}
