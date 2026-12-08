import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  defaults,
  generatePlan,
  isExerciseCompatible,
  library,
  preferencesRequirePlanRegeneration,
  preferencesSchema,
} from "./workouts";
import type { ExerciseEquipment, Preferences } from "./workouts";
describe("FitPlan weekly schedule", () => {
  it("maps verified RepDB IDs to local WebP files and preserves unmatched exercises", () => {
    expect(new Set(library.map((exercise) => exercise.id)).size).toBe(library.length);
    const mappedExercises = library.filter((exercise) => exercise.images !== null);
    const imagePaths = mappedExercises.flatMap(
      (exercise) => exercise.images?.map((image) => image.path) ?? [],
    );
    expect(mappedExercises).toHaveLength(49);
    expect(imagePaths).toHaveLength(96);
    expect(new Set(imagePaths).size).toBe(imagePaths.length);
    for (const exercise of library) {
      expect(exercise.repDbId !== null).toBe(exercise.images !== null);
      if (exercise.images !== null) {
        const positions = exercise.images.map((image) => image.position);
        expect(positions).toEqual(positions.includes("Hold") ? ["Hold"] : ["Start", "Peak"]);
      }
      if (exercise.equipment === null) {
        expect(exercise.isBodyweight).toBe(true);
      } else {
        expect(exercise.isBodyweight).toBe(false);
      }
    }
    for (const imagePath of imagePaths) {
      const image = readFileSync(resolve(process.cwd(), "public", imagePath.slice(1)));
      expect(image.subarray(0, 4).toString()).toBe("RIFF");
      expect(image.subarray(8, 12).toString()).toBe("WEBP");
    }
    expect(
      library.filter((exercise) => exercise.images === null).map((exercise) => exercise.name),
    ).toEqual([
      "Band chest press",
      "Prone W raise",
      "Reverse snow angel",
      "Prone back extension",
      "Band biceps curl",
      "Band glute kickback",
    ]);
  });
  const frequencies: ReadonlyArray<Preferences["frequency"]> = [3, 4, 5, 6];
  const expectedSchedules: Record<Preferences["frequency"], ReadonlyArray<string>> = {
    3: ["Day 1", "Rest Day", "Day 2", "Rest Day", "Day 3", "Rest Day", "Rest Day"],
    4: ["Day 1", "Day 2", "Rest Day", "Day 3", "Day 4", "Rest Day", "Rest Day"],
    5: ["Day 1", "Day 2", "Day 3", "Rest Day", "Day 4", "Day 5", "Rest Day"],
    6: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Rest Day"],
  };
  for (const frequency of frequencies) {
    it(`creates exactly ${String(frequency)} training days and ${String(7 - frequency)} rest days`, () => {
      const plan = generatePlan({ ...defaults, frequency });
      expect(plan.days).toHaveLength(7);
      expect(plan.days.filter((day) => day.exercises.length > 0)).toHaveLength(frequency);
      expect(plan.days.filter((day) => day.exercises.length === 0)).toHaveLength(7 - frequency);
      expect(plan.days.map((day) => day.name)).toEqual(expectedSchedules[frequency]);
      if (frequency === 4) {
        expect(plan.days.filter((day) => day.exercises.length > 0).map((day) => day.split)).toEqual(
          ["Upper Body", "Lower Body", "Upper Body", "Lower Body"],
        );
      }
    });
  }
  it("accepts only Male and Female gender preferences", () => {
    expect(preferencesSchema.safeParse({ ...defaults, gender: "Male" }).success).toBe(true);
    expect(preferencesSchema.safeParse({ ...defaults, gender: "Female" }).success).toBe(true);
    expect(preferencesSchema.safeParse({ ...defaults, gender: "Other" }).success).toBe(false);
  });
  it("uses only bodyweight for a no-equipment home plan", () => {
    const preferences = {
      ...defaults,
      location: "Home",
      equipment: "Bodyweight only",
      frequency: 6,
    } satisfies Preferences;
    const exercises = generatePlan(preferences).days.flatMap((day) => day.exercises);
    expect(exercises.length).toBeGreaterThan(0);
    expect(
      exercises.every(
        (item) =>
          isExerciseCompatible(item.exercise, preferences) &&
          item.exercise.equipment === null &&
          item.exercise.isBodyweight,
      ),
    ).toBe(true);
  });
  it("uses only bodyweight and dumbbells for a dumbbell home plan", () => {
    const preferences = {
      ...defaults,
      location: "Home",
      equipment: "Dumbbells",
      frequency: 6,
    } satisfies Preferences;
    const exercises = generatePlan(preferences).days.flatMap((day) => day.exercises);
    expect(exercises.some((item) => item.exercise.equipment === "dumbbell")).toBe(true);
    expect(exercises.every((item) => isExerciseCompatible(item.exercise, preferences))).toBe(true);
  });
  it("uses only bands and bodyweight for a resistance-band home plan", () => {
    const preferences = {
      ...defaults,
      location: "Home",
      equipment: "Resistance bands",
      frequency: 6,
    } satisfies Preferences;
    const exercises = generatePlan(preferences).days.flatMap((day) => day.exercises);
    expect(
      exercises.some(
        (item) =>
          item.exercise.equipment === "resistance_band" || item.exercise.equipment === "loop_band",
      ),
    ).toBe(true);
    expect(exercises.every((item) => isExerciseCompatible(item.exercise, preferences))).toBe(true);
  });
  it("limits full-home plans to their listed equipment and bodyweight", () => {
    const preferences = {
      ...defaults,
      location: "Home",
      equipment: "Full home equipment",
      frequency: 6,
    } satisfies Preferences;
    const exercises = generatePlan(preferences).days.flatMap((day) => day.exercises);
    const gymMachines = new Set<ExerciseEquipment>([
      "chest_press_machine",
      "hack_squat",
      "leg_curl",
      "leg_extension",
      "leg_press",
      "pec_deck",
      "reverse_fly_machine",
      "seated_row_machine",
      "shoulder_press_machine",
      "smith_machine",
    ]);
    expect(exercises.every((item) => isExerciseCompatible(item.exercise, preferences))).toBe(true);
    expect(
      exercises.every(
        (item) => item.exercise.equipment === null || !gymMachines.has(item.exercise.equipment),
      ),
    ).toBe(true);
  });
  it.each(["Muscle Building", "Strength", "General Fitness", "Weight Loss"] as const)(
    "prioritizes gym equipment for %s across training frequencies",
    (goal) => {
      for (const frequency of frequencies) {
        const preferences = {
          ...defaults,
          location: "Gym",
          goal,
          frequency,
        } satisfies Preferences;
        const exercises = generatePlan(preferences).days.flatMap((day) => day.exercises);
        const nonCore = exercises.filter((item) => item.exercise.group !== "Core");
        expect(exercises.length).toBeGreaterThan(0);
        expect(exercises.every((item) => isExerciseCompatible(item.exercise, preferences))).toBe(
          true,
        );
        expect(
          nonCore.every((item) => item.exercise.equipment !== null && !item.exercise.isBodyweight),
        ).toBe(true);
        expect(nonCore.length / exercises.length).toBeGreaterThan(0.5);
        expect(new Set(nonCore.map((item) => item.exercise.id)).size).toBe(nonCore.length);
      }
    },
  );
  it("includes varied free-weight, cable, and machine options for gym plans", () => {
    const availableEquipment = new Set(
      library.filter((exercise) => !exercise.isBodyweight).map((exercise) => exercise.equipment),
    );
    const expectedEquipment: ReadonlyArray<ExerciseEquipment> = [
      "barbell",
      "cable",
      "chest_press_machine",
      "dumbbell",
      "ez_bar",
      "hack_squat",
      "kettlebell",
      "leg_extension",
      "leg_press",
      "pec_deck",
      "reverse_fly_machine",
      "seated_row_machine",
      "shoulder_press_machine",
      "smith_machine",
    ];
    expect(expectedEquipment.every((equipment) => availableEquipment.has(equipment))).toBe(true);
  });
  it("uses varied gym equipment without repeating exercises when alternatives exist", () => {
    const exercises = generatePlan(defaults).days.flatMap((day) => day.exercises);
    const usedEquipment = new Set<ExerciseEquipment>(
      exercises.flatMap((item) =>
        item.exercise.equipment === null ? [] : [item.exercise.equipment],
      ),
    );
    expect(new Set(exercises.map((item) => item.exercise.id)).size).toBe(exercises.length);
    expect(usedEquipment.has("barbell")).toBe(true);
    expect(usedEquipment.has("cable")).toBe(true);
    expect(usedEquipment.has("kettlebell")).toBe(true);
    expect(
      exercises.some(
        (item) =>
          item.exercise.equipment === "chest_press_machine" ||
          item.exercise.equipment === "leg_press" ||
          item.exercise.equipment === "leg_curl",
      ),
    ).toBe(true);
  });
  it("keeps retired exercises in the library but excludes them from generated plans", () => {
    const retiredNames = new Set(["Prone W raise", "Reverse snow angel", "Prone back extension"]);
    expect(library.filter((exercise) => retiredNames.has(exercise.name))).toHaveLength(3);
    const preferences: ReadonlyArray<Preferences> = [
      { ...defaults, location: "Gym", frequency: 6 },
      { ...defaults, location: "Home", equipment: "Bodyweight only", frequency: 6 },
      { ...defaults, location: "Home", equipment: "Dumbbells", frequency: 6 },
      { ...defaults, location: "Home", equipment: "Resistance bands", frequency: 6 },
      { ...defaults, location: "Home", equipment: "Full home equipment", frequency: 6 },
    ];
    for (const preference of preferences) {
      const plan = generatePlan(preference);
      const exercises = plan.days.flatMap((day) => day.exercises);
      expect(exercises.every((item) => !retiredNames.has(item.exercise.name))).toBe(true);
      expect(exercises.every((item) => isExerciseCompatible(item.exercise, preference))).toBe(true);
      for (const day of plan.days) {
        expect(new Set(day.exercises.map((item) => item.exercise.id)).size).toBe(
          day.exercises.length,
        );
      }
      if (preference.location === "Home") {
        expect(exercises.some((item) => item.exercise.name === "Machine reverse fly")).toBe(false);
        expect(exercises.some((item) => item.exercise.name === "Cable face pull")).toBe(false);
      }
    }
  });
  it("uses illustrated, equipment-compatible back-extension alternatives", () => {
    const homePreferences = {
      ...defaults,
      location: "Home",
      equipment: "Bodyweight only",
      frequency: 4,
    } satisfies Preferences;
    const gymPreferences = {
      ...defaults,
      location: "Gym",
      frequency: 4,
    } satisfies Preferences;
    const homeReplacement = library.find((exercise) => exercise.name === "Glute bridge");
    const gymReplacement = library.find(
      (exercise) => exercise.name === "Dumbbell Romanian deadlift",
    );
    expect(homeReplacement?.images).toHaveLength(2);
    expect(homeReplacement?.equipment).toBeNull();
    expect(homeReplacement?.isBodyweight).toBe(true);
    expect(gymReplacement?.images).toHaveLength(2);
    expect(gymReplacement?.equipment).toBe("dumbbell");
    expect(gymReplacement?.isBodyweight).toBe(false);
    if (homeReplacement === undefined || gymReplacement === undefined) {
      throw new Error("Expected illustrated replacement exercises in the library");
    }

    const homePlan = generatePlan(homePreferences);
    const gymPlan = generatePlan(gymPreferences);
    const homePullDays = homePlan.days.filter((day) => day.split === "Upper Body");
    const gymPullDays = gymPlan.days.filter((day) => day.split === "Upper Body");
    expect(
      homePullDays.some((day) =>
        day.exercises.some((item) => item.exercise.id === homeReplacement.id),
      ),
    ).toBe(true);
    expect(
      gymPullDays.some((day) =>
        day.exercises.some((item) => item.exercise.id === gymReplacement.id),
      ),
    ).toBe(true);
    expect(isExerciseCompatible(homeReplacement, homePreferences)).toBe(true);
    expect(isExerciseCompatible(gymReplacement, gymPreferences)).toBe(true);
    for (const day of [...homePlan.days, ...gymPlan.days]) {
      expect(day.exercises.some((item) => item.exercise.name === "Prone back extension")).toBe(
        false,
      );
      expect(new Set(day.exercises.map((item) => item.exercise.id)).size).toBe(
        day.exercises.length,
      );
    }
  });
  it("uses the available illustrated gym alternatives across plan variations", () => {
    const replacements = new Set(["Dumbbell reverse fly", "Machine reverse fly"]);
    const gymPlans = Array.from({ length: 30 }, (_, variation) =>
      generatePlan({ ...defaults, location: "Gym", frequency: 6 }, variation),
    );
    const gymExerciseNames = gymPlans.flatMap((plan) =>
      plan.days.flatMap((day) => day.exercises.map((item) => item.exercise.name)),
    );
    expect(gymExerciseNames.some((name) => replacements.has(name))).toBe(true);
    expect(gymExerciseNames).toContain("Machine reverse fly");
    expect(gymExerciseNames).toContain("Dumbbell reverse fly");
    for (const name of replacements) {
      const exercise = library.find((item) => item.name === name);
      expect(exercise?.images).not.toBeNull();
      expect(exercise?.images).toHaveLength(2);
    }
  });
  it("changes exercises when regenerating and never duplicates within a session", () => {
    const first = generatePlan(defaults);
    expect(generatePlan(defaults, 1).days).not.toEqual(first.days);
    for (const day of first.days) {
      expect(new Set(day.exercises.map((item) => item.exercise.id)).size).toBe(
        day.exercises.length,
      );
    }
  });
  it("adapts the prescription to the goal and experience", () => {
    const strength = generatePlan({ ...defaults, goal: "Strength", level: "Advanced" }).days[0]
      ?.exercises[0];
    const weightLoss = generatePlan({ ...defaults, goal: "Weight Loss", level: "Beginner" }).days[0]
      ?.exercises[0];
    expect(strength?.sets).toBe(4);
    expect(strength?.reps).toBe("5–6");
    expect(strength?.rest).toBe(120);
    expect(weightLoss?.sets).toBe(2);
    expect(weightLoss?.reps).toBe("12–15");
    expect(weightLoss?.rest).toBe(45);
  });
  it("detects when preference edits require regenerating the plan", () => {
    expect(preferencesRequirePlanRegeneration(defaults, { ...defaults, gender: "Female" })).toBe(
      false,
    );
    expect(
      preferencesRequirePlanRegeneration(
        { ...defaults, location: "Gym" },
        { ...defaults, location: "Gym", equipment: "Dumbbells" },
      ),
    ).toBe(false);
    expect(
      preferencesRequirePlanRegeneration(
        { ...defaults, location: "Home", equipment: "Bodyweight only" },
        { ...defaults, location: "Home", equipment: "Dumbbells" },
      ),
    ).toBe(true);
    expect(preferencesRequirePlanRegeneration(defaults, { ...defaults, frequency: 5 })).toBe(true);
    expect(preferencesRequirePlanRegeneration(defaults, { ...defaults, goal: "Strength" })).toBe(
      true,
    );
    expect(preferencesRequirePlanRegeneration(defaults, { ...defaults, level: "Advanced" })).toBe(
      true,
    );
    expect(preferencesRequirePlanRegeneration(defaults, { ...defaults, location: "Home" })).toBe(
      true,
    );
  });
});
