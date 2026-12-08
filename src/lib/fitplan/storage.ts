import { z } from "zod";
import { defaults, generatePlan, preferencesSchema } from "./workouts";
import type { Plan } from "./workouts";

const PLAN_KEY = "fitplan-plan";
const PROGRESS_KEY = "fitplan-progress";

const planSchema = z.object({
  preferences: preferencesSchema,
  variation: z.number().int().nonnegative(),
});

const progressSchema = z.object({
  completed: z.array(z.string()),
});

export function readSavedPlan(): Plan | null {
  try {
    const raw = localStorage.getItem(PLAN_KEY);
    if (raw === null) {
      return null;
    }
    const parsed = planSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return null;
    }
    return generatePlan(parsed.data.preferences, parsed.data.variation);
  } catch {
    return null;
  }
}

export function readSavedProgress(): ReadonlyArray<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = progressSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return [];
    }
    return parsed.data.completed;
  } catch {
    return [];
  }
}

export function savePlan(plan: Plan): boolean {
  try {
    localStorage.setItem(
      PLAN_KEY,
      JSON.stringify({ preferences: plan.preferences, variation: plan.variation }),
    );
    return true;
  } catch {
    return false;
  }
}

export function saveProgress(completed: ReadonlyArray<string>): boolean {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({ completed }));
    return true;
  } catch {
    return false;
  }
}

export function clearPlan(): void {
  try {
    localStorage.removeItem(PLAN_KEY);
  } catch {
    // ignore
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // ignore
  }
}

export function initialPlan(): Plan {
  return generatePlan(defaults);
}