"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import {
  getMockAgentPlan,
  getMockBillExtraction,
  getMockTranscript,
} from "@/lib/mocks/sarvam-mocks";
import { UI_STRINGS } from "@/client/i18n";
import {
  DEFAULT_PREFS,
  clearAllDeviceData,
  computeBillKeptUntilIso,
  getLocalDateStamp,
  loadPreferences,
  loadTasks,
  purgeExpiredBillEntries,
  savePreferences,
  saveTasks,
} from "@/client/storage";
import type {
  AppScreen,
  PendingAgentDraft,
  PendingBillResult,
  TaskItem,
  UserPreferences,
} from "@/client/types";
import { BillPhotoScreen } from "./BillPhotoScreen";
import { BillResultScreen } from "./BillResultScreen";
import { CheckInScreen } from "./CheckInScreen";
import { HomeScreen } from "./HomeScreen";
import { LanguageVoiceScreen } from "./LanguageVoiceScreen";
import { SettingsScreen } from "./SettingsScreen";
import { TaskConfirmScreen } from "./TaskConfirmScreen";
import { TaskDetailScreen } from "./TaskDetailScreen";

interface Props {
  mockMode: boolean;
}

export function KaamSahayakApp({ mockMode }: Props) {
  const [hydrated, setHydrated] = useState(false);
  const [prefs, setPrefs] = useState<UserPreferences>(DEFAULT_PREFS);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [screen, setScreen] = useState<AppScreen>("language");
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [pendingDraft, setPendingDraft] = useState<PendingAgentDraft | null>(null);
  const [pendingBill, setPendingBill] = useState<PendingBillResult | null>(null);
  const [lastSpokenNotice, setLastSpokenNotice] = useState<string | null>(null);
  const [voiceUnavailable, setVoiceUnavailable] = useState(false);
  // Kept strictly in React memory — never stored in localStorage, sessionStorage, cookies, or URL.
  const [accessCode, setAccessCode] = useState("");
  const [isSubmittingAgent, setIsSubmittingAgent] = useState(false);
  const [agentSubmitError, setAgentSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function init() {
      const storedPrefs = loadPreferences();
      const storedTasks = await loadTasks();
      if (!active) return;
      setPrefs(storedPrefs);
      setTasks(storedTasks);
      setScreen(storedPrefs.onboardingDone ? "home" : "language");
      setHydrated(true);
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  function navigateTo(next: AppScreen) {
    setVoiceUnavailable(false);
    setScreen(next);
  }

  function updatePrefs(next: UserPreferences) {
    if (next.languageCode !== prefs.languageCode) {
      setVoiceUnavailable(false);
    }
    setPrefs(next);
    savePreferences(next);
  }

  async function updateTasks(next: TaskItem[]) {
    setTasks(next);
    await saveTasks(next);
  }

  function handleReplay(text: string) {
    // Zero paid Sarvam calls in Step 3: use Web Speech API fallback when available.
    setLastSpokenNotice(text);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceUnavailable(true);
      return;
    }

    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const langPrefix = prefs.languageCode.split("-")[0].toLowerCase();
      const hasMatchingVoice =
        voices.length === 0
          ? false
          : voices.some(
              (v) =>
                v.lang.toLowerCase() === prefs.languageCode.toLowerCase() ||
                v.lang.toLowerCase().startsWith(`${langPrefix}-`) ||
                v.lang.toLowerCase() === langPrefix
            );

      if (!hasMatchingVoice) {
        setVoiceUnavailable(true);
        return;
      }

      setVoiceUnavailable(false);
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = prefs.languageCode;
      utter.rate = 0.92;
      synth.speak(utter);
    } catch {
      setVoiceUnavailable(true);
    }
  }

  function openMockConfirmation(text: string, isSampleFallback = false) {
    const mockPlan = getMockAgentPlan(prefs.languageCode);
    setPendingDraft({
      sourceText: text,
      understood: mockMode ? `${mockPlan.understood} (${text})` : mockPlan.understood,
      steps: mockPlan.steps,
      suggestedDueText: mockPlan.suggestedDueText,
      confirmationPrompt: mockPlan.confirmationPrompt,
      isSampleFallback,
    });
    navigateTo("confirm");
  }

  async function handleSubmitTypedTask(text: string): Promise<boolean> {
    setIsSubmittingAgent(true);
    setAgentSubmitError(null);
    const s = UI_STRINGS[prefs.languageCode];

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-access-code": accessCode,
        },
        body: JSON.stringify({
          text,
          languageCode: prefs.languageCode,
        }),
      });

      if (res.status === 401 || res.status === 403) {
        setAgentSubmitError(s.invalidAccessCodeError);
        return false;
      }

      if (res.ok) {
        const data = (await res.json()) as {
          plan?: {
            understood?: string;
            steps?: string[];
            suggestedDueText?: string;
            confirmationPrompt?: string;
          };
        };
        const plan = data.plan;
        if (
          plan &&
          typeof plan.understood === "string" &&
          plan.understood.trim() &&
          Array.isArray(plan.steps) &&
          plan.steps.length > 0 &&
          typeof plan.suggestedDueText === "string" &&
          typeof plan.confirmationPrompt === "string"
        ) {
          setPendingDraft({
            sourceText: text,
            understood: plan.understood,
            steps: plan.steps,
            suggestedDueText: plan.suggestedDueText,
            confirmationPrompt: plan.confirmationPrompt,
            isSampleFallback: false,
          });
          navigateTo("confirm");
          return true;
        }
      }

      // 502 or unexpected response: fall back visibly to sample mock plan.
      openMockConfirmation(text, true);
      return true;
    } catch {
      // Network error: fall back visibly to sample mock plan.
      openMockConfirmation(text, true);
      return true;
    } finally {
      setIsSubmittingAgent(false);
    }
  }

  function handleSimulateSpeak() {
    const transcript = getMockTranscript(prefs.languageCode);
    openMockConfirmation(transcript, false);
  }

  async function handleConfirmTask() {
    if (!pendingDraft) return;
    const s = UI_STRINGS[prefs.languageCode];
    const newTask: TaskItem = {
      id: `task_${Date.now()}`,
      title: pendingDraft.sourceText,
      steps: pendingDraft.steps,
      dueText: pendingDraft.isSampleFallback
        ? s.noDueDateSample
        : pendingDraft.suggestedDueText,
      isOverdue: false,
      status: "active",
      createdAtIso: new Date().toISOString(),
    };
    await updateTasks([newTask, ...tasks]);
    setPendingDraft(null);
    navigateTo("home");
  }

  function handleOpenBillResult() {
    const mockBill = getMockBillExtraction(prefs.languageCode);
    setPendingBill(mockBill);
    navigateTo("bill-result");
  }

  async function handleSaveBillTask() {
    if (!pendingBill) return;
    const newTask: TaskItem = {
      id: `bill_${Date.now()}`,
      title: `${pendingBill.action} (${pendingBill.amount})`,
      steps: [pendingBill.amountOriginalLine, pendingBill.dueDateOriginalLine],
      dueText: pendingBill.dueDate,
      isOverdue: false,
      status: "active",
      createdAtIso: new Date().toISOString(),
      bill: {
        ...pendingBill,
        keptUntilIso: computeBillKeptUntilIso(),
      },
    };
    await updateTasks([newTask, ...tasks]);
    setPendingBill(null);
    navigateTo("home");
  }

  async function handleOpenCheckIn() {
    // Purge expired bill entries on every check-in.
    const { tasks: cleaned, removedCount } = purgeExpiredBillEntries(tasks);
    if (removedCount > 0) {
      await updateTasks(cleaned);
    }
    navigateTo("check-in");
  }

  function handleNotToday() {
    updatePrefs({
      ...prefs,
      lastCheckInDate: getLocalDateStamp(),
    });
    navigateTo("home");
  }

  async function handleMarkDone(taskId: string) {
    const next = tasks.map((t) => (t.id === taskId ? { ...t, status: "done" as const } : t));
    await updateTasks(next);
    setSelectedTaskId(null);
    navigateTo("home");
  }

  async function handleMarkLater(taskId: string) {
    const next = tasks.map((t) => (t.id === taskId ? { ...t, status: "later" as const } : t));
    await updateTasks(next);
    setSelectedTaskId(null);
    navigateTo("home");
  }

  async function handleDeleteTask(taskId: string) {
    const next = tasks.filter((t) => t.id !== taskId);
    await updateTasks(next);
    setSelectedTaskId(null);
    navigateTo("home");
  }

  function handleDeleteEverything() {
    clearAllDeviceData();
    setPrefs(DEFAULT_PREFS);
    setTasks([]);
    setSelectedTaskId(null);
    setPendingDraft(null);
    setPendingBill(null);
    navigateTo("language");
  }

  const s = UI_STRINGS[prefs.languageCode];
  const selectedTask = tasks.find((t) => t.id === selectedTaskId) ?? null;

  if (!hydrated) {
    return (
      <main className="app-shell">
        <p className="muted-text">{s.appName}…</p>
      </main>
    );
  }

  return (
    <main className="app-shell" lang={prefs.languageCode}>
      {mockMode && process.env.NODE_ENV !== "production" && (
        <span className="demo-pill">{s.mockBadge}</span>
      )}

      {voiceUnavailable && (
        <div className="error-box" role="status">
          <AlertTriangle size={20} aria-hidden="true" />
          <span>{s.noVoiceAvailableMsg}</span>
        </div>
      )}

      {lastSpokenNotice && (
        <p className="sr-only" aria-live="polite">
          {lastSpokenNotice}
        </p>
      )}

      {screen === "language" && (
        <LanguageVoiceScreen
          prefs={prefs}
          onChangePrefs={updatePrefs}
          onContinue={() => {
            updatePrefs({ ...prefs, onboardingDone: true });
            navigateTo("home");
          }}
          onReplay={handleReplay}
        />
      )}

      {screen === "home" && (
        <HomeScreen
          languageCode={prefs.languageCode}
          tasks={tasks}
          accessCode={accessCode}
          onChangeAccessCode={setAccessCode}
          isSubmitting={isSubmittingAgent}
          submitError={agentSubmitError}
          onClearSubmitError={() => setAgentSubmitError(null)}
          onSimulateSpeak={handleSimulateSpeak}
          onSubmitTypedTask={handleSubmitTypedTask}
          onOpenTask={(id) => {
            setSelectedTaskId(id);
            navigateTo("task");
          }}
          onOpenBillPhoto={() => navigateTo("bill-photo")}
          onOpenCheckIn={() => void handleOpenCheckIn()}
          onOpenSettings={() => navigateTo("settings")}
          onReplay={handleReplay}
        />
      )}

      {screen === "confirm" && pendingDraft && (
        <TaskConfirmScreen
          languageCode={prefs.languageCode}
          draft={pendingDraft}
          onConfirm={() => void handleConfirmTask()}
          onCancel={() => {
            setPendingDraft(null);
            navigateTo("home");
          }}
          onReplay={handleReplay}
        />
      )}

      {screen === "task" && selectedTask && (
        <TaskDetailScreen
          languageCode={prefs.languageCode}
          task={selectedTask}
          onBack={() => {
            setSelectedTaskId(null);
            navigateTo("home");
          }}
          onMarkDone={(id) => void handleMarkDone(id)}
          onMarkLater={(id) => void handleMarkLater(id)}
          onDelete={(id) => void handleDeleteTask(id)}
          onReplay={handleReplay}
        />
      )}

      {screen === "bill-photo" && (
        <BillPhotoScreen
          languageCode={prefs.languageCode}
          onBack={() => navigateTo("home")}
          onPhotoAccepted={handleOpenBillResult}
          onReplay={handleReplay}
        />
      )}

      {screen === "bill-result" && pendingBill && (
        <BillResultScreen
          languageCode={prefs.languageCode}
          bill={pendingBill}
          onBack={() => navigateTo("bill-photo")}
          onSaveAsTask={() => void handleSaveBillTask()}
          onReplay={handleReplay}
        />
      )}

      {screen === "check-in" && (
        <CheckInScreen
          languageCode={prefs.languageCode}
          tasks={tasks}
          onBack={() => navigateTo("home")}
          onNotToday={handleNotToday}
          onOpenTask={(id) => {
            setSelectedTaskId(id);
            navigateTo("task");
          }}
          onReplay={handleReplay}
        />
      )}

      {screen === "settings" && (
        <SettingsScreen
          prefs={prefs}
          onChangePrefs={updatePrefs}
          onOpenLanguage={() => navigateTo("language")}
          onBack={() => navigateTo("home")}
          onDeleteEverything={handleDeleteEverything}
          onReplay={handleReplay}
        />
      )}
    </main>
  );
}
