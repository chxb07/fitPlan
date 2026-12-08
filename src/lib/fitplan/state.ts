import { useEffect, useSyncExternalStore } from "react";
import { readSavedPlan, readSavedProgress, savePlan, saveProgress, clearPlan, clearProgress } from "./storage";
import type { Plan, Preferences } from "./workouts";

interface Progress {
  plan: Plan | null;
  completed: ReadonlyArray<string>;
  remember: boolean;
  storageError: boolean;
}

const empty: Progress = { plan: null, completed: [], remember: false, storageError: false };
let current: Progress = empty;
let restored = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function snapshot(): Progress {
  return current;
}

function serverSnapshot(): Progress {
  return empty;
}

function publish(next: Progress): void {
  let storageError = false;
  
  // Always save the plan when it changes
  if (next.plan !== current.plan && next.plan !== null) {
    storageError = !savePlan(next.plan) || storageError;
  }
  
  // Save progress only when remember is true
  if (next.remember && next.completed !== current.completed) {
    storageError = !saveProgress(next.completed) || storageError;
  }
  
  // If remember is turned off, clear progress
  if (!next.remember && current.remember) {
    clearProgress();
  }
  
  current = { ...next, storageError };
  for (const listener of listeners) {
    listener();
  }
}

export function setPlan(plan: Plan): void {
  publish({ ...current, plan, completed: [] });
}

export function updatePreferences(preferences: Preferences): void {
  if (current.plan === null) {
    return;
  }
  publish({
    ...current,
    plan: {
      ...current.plan,
      preferences,
    },
  });
}

export function replacePlanKeepingMatchingProgress(plan: Plan): void {
  const validIds = new Set(
    plan.days.flatMap((day) => day.exercises.map((prescription) => `${day.name}-${prescription.exercise.id}`)),
  );
  const matchingCompleted = current.completed.filter((id) => validIds.has(id));
  const nextCompleted =
    matchingCompleted.length === current.completed.length ? current.completed : matchingCompleted;
  publish({ ...current, plan, completed: nextCompleted });
}

export function toggleCompleted(id: string): void {
  const completed = current.completed.includes(id)
    ? current.completed.filter((item) => item !== id)
    : [...current.completed, id];
  publish({ ...current, completed });
}

export function setRemember(remember: boolean): void {
  if (!remember) {
    clearProgress();
  }
  publish({ ...current, remember });
}

export function useProgress(): Progress {
  const state = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  useEffect(() => {
    if (restored) {
      return;
    }
    restored = true;
    const savedPlan = readSavedPlan();
    const savedProgress = readSavedProgress();
    if (savedPlan !== null) {
      publish({
        plan: savedPlan,
        completed: savedProgress,
        remember: savedProgress.length > 0,
        storageError: false,
      });
    }
  }, []);
  return state;
}

export function clearSavedPlan(): void {
  clearPlan();
  clearProgress();
  publish(empty);
}