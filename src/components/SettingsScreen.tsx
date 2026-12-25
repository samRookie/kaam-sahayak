"use client";

import { useState } from "react";
import { ArrowLeft, Globe, ShieldCheck, Trash2, Volume2 } from "lucide-react";
import { UI_STRINGS, V1_LANGUAGE_LIST } from "@/client/i18n";
import type { CheckInWindow, UserPreferences } from "@/client/types";

interface Props {
  prefs: UserPreferences;
  onChangePrefs: (next: UserPreferences) => void;
  onOpenLanguage: () => void;
  onBack: () => void;
  onDeleteEverything: () => void;
  onReplay: (text: string) => void;
}

const CHECK_IN_WINDOWS: CheckInWindow[] = ["morning", "after_lunch", "evening"];

export function SettingsScreen({
  prefs,
  onChangePrefs,
  onOpenLanguage,
  onBack,
  onDeleteEverything,
  onReplay,
}: Props) {
  const s = UI_STRINGS[prefs.languageCode];
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);

  const currentLang = V1_LANGUAGE_LIST.find((l) => l.code === prefs.languageCode);

  return (
    <section className="stack-md" aria-labelledby="settings-title">
      <div className="top-bar">
        <button
          type="button"
          className="btn btn-outline btn-compact"
          onClick={onBack}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{s.back}</span>
        </button>
        <h1 id="settings-title" className="top-bar-title">
          {s.settingsTitle}
        </h1>
      </div>

      <div className="card">
        <div className="setting-row">
          <div>
            <p className="muted-text">{s.languageSetting}</p>
            <strong>{currentLang?.nativeName ?? prefs.languageCode}</strong>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-compact"
            onClick={onOpenLanguage}
          >
            <Globe size={20} aria-hidden="true" />
            <span>{s.voiceSetting}</span>
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">{s.checkInSetting}</h2>
        <div className="btn-row-3" role="radiogroup" aria-label={s.checkInSetting}>
          {CHECK_IN_WINDOWS.map((win) => {
            const selected = prefs.checkInWindow === win;
            return (
              <button
                key={win}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`btn ${selected ? "btn-outline-selected" : "btn-outline"}`}
                onClick={() => onChangePrefs({ ...prefs, checkInWindow: win })}
              >
                <span>{s.windowLabels[win]}</span>
              </button>
            );
          })}
        </div>

        <hr className="divider" />

        <div className="setting-row">
          <span>{s.weekendsSetting}</span>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.weekendsEnabled}
            className={`btn btn-compact ${
              prefs.weekendsEnabled ? "btn-primary" : "btn-outline"
            }`}
            onClick={() =>
              onChangePrefs({
                ...prefs,
                weekendsEnabled: !prefs.weekendsEnabled,
              })
            }
          >
            <span>{prefs.weekendsEnabled ? s.onLabel : s.offLabel}</span>
          </button>
        </div>
      </div>

      <div className="card">
        <div className="top-bar">
          <h2 className="section-title">{s.billRetentionTitle}</h2>
          <ShieldCheck size={22} aria-hidden="true" />
        </div>
        <p className="muted-text">{s.billRetentionText}</p>
        <p className="muted-text">{s.spokenFallbackNote}</p>
        <p className="muted-text">{s.quietHoursNote}</p>
      </div>

      {!confirmDeleteAll ? (
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setConfirmDeleteAll(true)}
        >
          <Trash2 size={22} aria-hidden="true" />
          <span>{s.deleteAllBtn}</span>
        </button>
      ) : (
        <div
          className="card card-overdue"
          role="alertdialog"
          aria-labelledby="del-all-title"
        >
          <div className="top-bar">
            <h2 id="del-all-title" className="section-title">
              {s.deleteConfirmTitle}
            </h2>
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={() => onReplay(`${s.deleteConfirmTitle} ${s.deleteConfirmText}`)}
              aria-label={s.replay}
            >
              <Volume2 size={18} aria-hidden="true" />
              <span>{s.replay}</span>
            </button>
          </div>
          <p>{s.deleteConfirmText}</p>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setConfirmDeleteAll(false)}
            >
              <span>{s.keepIt}</span>
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                setConfirmDeleteAll(false);
                onDeleteEverything();
              }}
            >
              <Trash2 size={20} aria-hidden="true" />
              <span>{s.deleteConfirmAction}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
