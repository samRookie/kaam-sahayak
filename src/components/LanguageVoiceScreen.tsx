"use client";

import { ArrowRight, Check, Volume2, VolumeX } from "lucide-react";
import { STT_ONLY_LANGUAGES } from "@/lib/config";
import { UI_STRINGS, V1_LANGUAGE_LIST } from "@/client/i18n";
import type { CheckInWindow, UserPreferences, V1LanguageCode } from "@/client/types";

interface Props {
  prefs: UserPreferences;
  onChangePrefs: (next: UserPreferences) => void;
  onContinue: () => void;
  onReplay: (text: string) => void;
}

const CHECK_IN_WINDOWS: CheckInWindow[] = ["morning", "after_lunch", "evening"];

export function LanguageVoiceScreen({
  prefs,
  onChangePrefs,
  onContinue,
  onReplay,
}: Props) {
  const s = UI_STRINGS[prefs.languageCode];
  const activeLang =
    V1_LANGUAGE_LIST.find((l) => l.code === prefs.languageCode) ??
    V1_LANGUAGE_LIST[0];

  function selectLanguage(code: V1LanguageCode) {
    const lang =
      V1_LANGUAGE_LIST.find((l) => l.code === code) ?? V1_LANGUAGE_LIST[0];
    onChangePrefs({
      ...prefs,
      languageCode: code,
      voiceId: lang.voices[0].id,
    });
  }

  return (
    <section className="stack-md" aria-labelledby="lang-title">
      <div className="top-bar">
        <h1 id="lang-title" className="top-bar-title">
          {s.chooseLanguageTitle}
        </h1>
        <button
          type="button"
          className="btn btn-secondary btn-compact"
          onClick={() => onReplay(`${s.chooseLanguageTitle}. ${s.chooseLanguageSub}`)}
          aria-label={s.replay}
        >
          <Volume2 size={20} aria-hidden="true" />
          <span>{s.replay}</span>
        </button>
      </div>

      <p className="muted-text">{s.chooseLanguageSub}</p>

      <div className="lang-grid" role="radiogroup" aria-label={s.chooseLanguageTitle}>
        {V1_LANGUAGE_LIST.map((lang) => {
          const selected = lang.code === prefs.languageCode;
          return (
            <button
              key={lang.code}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`btn ${selected ? "btn-outline-selected" : "btn-outline"}`}
              onClick={() => selectLanguage(lang.code)}
            >
              {selected && <Check size={22} aria-hidden="true" />}
              <span>{lang.nativeName}</span>
            </button>
          );
        })}
      </div>

      <div className="card">
        <h2 className="section-title">{s.chooseVoiceTitle}</h2>
        <p className="turmeric-note">{s.samplePending}</p>
        <div className="stack-sm" role="radiogroup" aria-label={s.chooseVoiceTitle}>
          {activeLang.voices.map((voice) => {
            const selected = voice.id === prefs.voiceId;
            return (
              <button
                key={voice.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`btn ${selected ? "btn-outline-selected" : "btn-outline"}`}
                onClick={() => onChangePrefs({ ...prefs, voiceId: voice.id })}
              >
                {selected ? (
                  <Check size={20} aria-hidden="true" />
                ) : (
                  <VolumeX size={20} aria-hidden="true" />
                )}
                <span>{voice.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">{s.checkInTimeTitle}</h2>
        <div className="btn-row-3" role="radiogroup" aria-label={s.checkInTimeTitle}>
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
      </div>

      <div className="card">
        <p className="muted-text">{s.sttOnlyNote}</p>
        <div className="stt-only-list">
          {STT_ONLY_LANGUAGES.map((l) => (
            <span key={l.code} className="stt-only-chip">
              {l.nativeName}
            </span>
          ))}
        </div>
      </div>

      <button type="button" className="btn btn-primary" onClick={onContinue}>
        <span>{s.continueBtn}</span>
        <ArrowRight size={22} aria-hidden="true" />
      </button>
    </section>
  );
}
