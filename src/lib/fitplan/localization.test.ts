import { describe, expect, it } from "vitest";
import { localizeExercise } from "./localization";
import { library } from "./workouts";
import type { AppLanguage } from "@/lib/i18n";

describe("exercise localization", () => {
  const languages: ReadonlyArray<AppLanguage> = ["fr", "ar"];

  it.each(languages)("localizes every exercise in %s without changing its assets", (language) => {
    for (const exercise of library) {
      const localized = localizeExercise(exercise, language);
      expect(localized.name.length).toBeGreaterThan(0);
      expect(localized.instructions).not.toBe(exercise.instructions);
      expect(localized.images).toEqual(exercise.images);
      expect(localized.id).toBe(exercise.id);
    }
  });
});
