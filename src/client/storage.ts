"use client";

import type { TaskItem, UserPreferences } from "./types";

const PREFS_KEY = "kaam_sahayak_prefs_v1";
const TASKS_KEY = "kaam_sahayak_tasks_v1";
const BILL_RETENTION_MS = 15 * 24 * 60 * 60 * 1000;

export const DEFAULT_PREFS: UserPreferences = {
  languageCode: "hi-IN",
  voiceId: "shubh_hi_customer",
  checkInWindow: "morning",
  weekendsEnabled: false,
  onboardingDone: false,
};

export function computeBillKeptUntilIso(from = new Date()): string {
  return new Date(from.getTime() + BILL_RETENTION_MS).toISOString();
}

export function formatShortDate(iso: string, languageCode: string): string {
  try {
    return new Intl.DateTimeFormat(languageCode, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function getLocalDateStamp(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isWithinQuietHours(date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= 21 || hour < 7;
}

export function shouldShowCheckIn(prefs: UserPreferences, now = new Date()): boolean {
  if (!prefs.onboardingDone) return false;
  if (isWithinQuietHours(now)) return false;
  const day = now.getDay();
  const isWeekend = day === 0 || day === 6;
  if (isWeekend && !prefs.weekendsEnabled) return false;
  if (prefs.lastCheckInDate === getLocalDateStamp(now)) return false;
  return true;
}

/**
 * Purges expired bill fields (> 15 days). Keeps non-bill tasks intact.
 */
export function purgeExpiredBillEntries(
  tasks: TaskItem[],
  now = new Date()
): { tasks: TaskItem[]; removedCount: number } {
  const nowMs = now.getTime();
  let removedCount = 0;

  const kept = tasks.filter((task) => {
    if (!task.bill) return true;
    const expiryMs = Date.parse(task.bill.keptUntilIso);
    if (Number.isNaN(expiryMs) || expiryMs <= nowMs) {
      removedCount += 1;
      return false;
    }
    return true;
  });

  return { tasks: kept, removedCount };
}

/**
 * Lightly compresses JSON text using browser-native CompressionStream when available,
 * otherwise stores plain UTF-8 JSON. Zero extra dependencies.
 */
export async function compressJsonPayload(value: unknown): Promise<string> {
  const json = JSON.stringify(value);
  if (typeof CompressionStream === "undefined") {
    return `plain:${json}`;
  }

  try {
    const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
    const buf = await new Response(stream).arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return `gz:${btoa(binary)}`;
  } catch {
    return `plain:${json}`;
  }
}

export async function decompressJsonPayload<T>(raw: string | null): Promise<T | null> {
  if (!raw) return null;
  try {
    if (raw.startsWith("plain:")) {
      return JSON.parse(raw.slice(6)) as T;
    }
    if (raw.startsWith("gz:") && typeof DecompressionStream !== "undefined") {
      const binary = atob(raw.slice(3));
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      const text = await new Response(stream).text();
      return JSON.parse(text) as T;
    }
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function loadPreferences(): UserPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<UserPreferences>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePreferences(prefs: UserPreferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Storage quota or private mode — ignore gracefully.
  }
}

export async function loadTasks(): Promise<TaskItem[]> {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(TASKS_KEY);
  const parsed = await decompressJsonPayload<TaskItem[]>(raw);
  if (!Array.isArray(parsed)) return [];
  const { tasks, removedCount } = purgeExpiredBillEntries(parsed);
  if (removedCount > 0) {
    await saveTasks(tasks);
  }
  return tasks;
}

export async function saveTasks(tasks: TaskItem[]): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const payload = await compressJsonPayload(tasks);
    window.localStorage.setItem(TASKS_KEY, payload);
  } catch {
    // Storage quota or private mode — ignore gracefully.
  }
}

export function clearAllDeviceData(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PREFS_KEY);
    window.localStorage.removeItem(TASKS_KEY);
  } catch {
    // Ignore errors when clearing storage.
  }
}
