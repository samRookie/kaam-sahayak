export type V1LanguageCode = "hi-IN" | "mr-IN" | "od-IN" | "te-IN" | "en-IN";

export type CheckInWindow = "morning" | "after_lunch" | "evening";

export type AppScreen =
  | "language"
  | "home"
  | "confirm"
  | "task"
  | "bill-photo"
  | "bill-result"
  | "check-in"
  | "settings";

export interface BillMeta {
  amount: string;
  amountOriginalLine: string;
  dueDate: string;
  dueDateOriginalLine: string;
  action: string;
  actionOriginalLine: string;
  spokenSummary: string;
  keptUntilIso: string; // 15 days from save
}

export interface TaskItem {
  id: string;
  title: string;
  steps: string[];
  dueText: string;
  isOverdue: boolean;
  status: "active" | "done" | "later";
  createdAtIso: string;
  bill?: BillMeta;
}

export interface UserPreferences {
  languageCode: V1LanguageCode;
  voiceId: string;
  checkInWindow: CheckInWindow;
  weekendsEnabled: boolean;
  lastCheckInDate?: string; // YYYY-MM-DD (at most one check-in per day)
  onboardingDone: boolean;
}

export interface PendingAgentDraft {
  sourceText: string;
  understood: string;
  steps: string[];
  suggestedDueText: string;
  confirmationPrompt: string;
  isSampleFallback?: boolean;
}

export interface PendingBillResult {
  amount: string;
  amountOriginalLine: string;
  dueDate: string;
  dueDateOriginalLine: string;
  action: string;
  actionOriginalLine: string;
  spokenSummary: string;
}
