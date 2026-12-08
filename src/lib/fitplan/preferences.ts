import type { FitPlanUiIconName } from "@/components/fitplan/illustration-icon";
import type { Preferences } from "@/lib/fitplan/workouts";

export interface PreferenceChoice {
  key: string;
  labelKey: string;
  descriptionKey: string;
  count: number | null;
  illustration?: FitPlanUiIconName;
  apply: (preferences: Preferences) => Preferences;
  selected: (preferences: Preferences) => boolean;
}

export interface PreferenceStep {
  field: keyof Preferences;
  titleKey: string;
  subtitleKey: string;
  shortKey: string;
  choices: ReadonlyArray<PreferenceChoice>;
}

export const preferenceSteps: ReadonlyArray<PreferenceStep> = [
  {
    field: "gender",
    shortKey: "build.stepAbout",
    titleKey: "build.aboutTitle",
    subtitleKey: "build.aboutText",
    choices: [
      {
        key: "male",
        labelKey: "build.male",
        descriptionKey: "build.genderText",
        count: null,
        illustration: "maleAvatar",
        apply: (preferences) => ({ ...preferences, gender: "Male" }),
        selected: (preferences) => preferences.gender === "Male",
      },
      {
        key: "female",
        labelKey: "build.female",
        descriptionKey: "build.genderText",
        count: null,
        illustration: "femaleAvatar",
        apply: (preferences) => ({ ...preferences, gender: "Female" }),
        selected: (preferences) => preferences.gender === "Female",
      },
    ],
  },
  {
    field: "location",
    shortKey: "build.stepLocation",
    titleKey: "build.locationTitle",
    subtitleKey: "build.locationText",
    choices: [
      {
        key: "home",
        labelKey: "build.home",
        descriptionKey: "build.homeText",
        count: null,
        illustration: "home",
        apply: (preferences) => ({ ...preferences, location: "Home" }),
        selected: (preferences) => preferences.location === "Home",
      },
      {
        key: "gym",
        labelKey: "build.gym",
        descriptionKey: "build.gymText",
        count: null,
        illustration: "gym",
        apply: (preferences) => ({ ...preferences, location: "Gym" }),
        selected: (preferences) => preferences.location === "Gym",
      },
    ],
  },
  {
    field: "frequency",
    shortKey: "build.stepSchedule",
    titleKey: "build.scheduleTitle",
    subtitleKey: "build.scheduleText",
    choices: [3, 4, 5, 6].map((days): PreferenceChoice => ({
      key: `days-${String(days)}`,
      labelKey: "build.daysPerWeek",
      descriptionKey:
        days === 3
          ? "build.daysThree"
          : days === 4
            ? "build.daysFour"
            : days === 5
              ? "build.daysFive"
              : "build.daysSix",
      count: days,
      illustration:
        days === 3
          ? "daysThree"
          : days === 4
            ? "daysFour"
            : days === 5
              ? "daysFive"
              : "daysSix",
      apply: (preferences) => ({
        ...preferences,
        frequency: days === 3 ? 3 : days === 4 ? 4 : days === 5 ? 5 : 6,
      }),
      selected: (preferences) => preferences.frequency === days,
    })),
  },
  {
    field: "goal",
    shortKey: "build.stepGoal",
    titleKey: "build.goalTitle",
    subtitleKey: "build.goalText",
    choices: [
      {
        key: "muscle-building",
        labelKey: "build.muscleBuilding",
        descriptionKey: "build.muscleBuildingText",
        count: null,
        illustration: "muscleBuilding",
        apply: (preferences) => ({ ...preferences, goal: "Muscle Building" }),
        selected: (preferences) => preferences.goal === "Muscle Building",
      },
      {
        key: "weight-loss",
        labelKey: "build.weightLoss",
        descriptionKey: "build.weightLossText",
        count: null,
        illustration: "weightLoss",
        apply: (preferences) => ({ ...preferences, goal: "Weight Loss" }),
        selected: (preferences) => preferences.goal === "Weight Loss",
      },
      {
        key: "strength",
        labelKey: "build.strength",
        descriptionKey: "build.strengthText",
        count: null,
        illustration: "strength",
        apply: (preferences) => ({ ...preferences, goal: "Strength" }),
        selected: (preferences) => preferences.goal === "Strength",
      },
      {
        key: "general-fitness",
        labelKey: "build.generalFitness",
        descriptionKey: "build.generalFitnessText",
        count: null,
        illustration: "generalFitness",
        apply: (preferences) => ({ ...preferences, goal: "General Fitness" }),
        selected: (preferences) => preferences.goal === "General Fitness",
      },
    ],
  },
  {
    field: "level",
    shortKey: "build.stepExperience",
    titleKey: "build.experienceTitle",
    subtitleKey: "build.experienceText",
    choices: [
      {
        key: "beginner",
        labelKey: "build.beginner",
        descriptionKey: "build.beginnerText",
        count: null,
        illustration: "beginner",
        apply: (preferences) => ({ ...preferences, level: "Beginner" }),
        selected: (preferences) => preferences.level === "Beginner",
      },
      {
        key: "intermediate",
        labelKey: "build.intermediate",
        descriptionKey: "build.intermediateText",
        count: null,
        illustration: "intermediate",
        apply: (preferences) => ({ ...preferences, level: "Intermediate" }),
        selected: (preferences) => preferences.level === "Intermediate",
      },
      {
        key: "advanced",
        labelKey: "build.advanced",
        descriptionKey: "build.advancedText",
        count: null,
        illustration: "advanced",
        apply: (preferences) => ({ ...preferences, level: "Advanced" }),
        selected: (preferences) => preferences.level === "Advanced",
      },
    ],
  },
  {
    field: "equipment",
    shortKey: "build.stepEquipment",
    titleKey: "build.equipmentTitle",
    subtitleKey: "build.equipmentText",
    choices: [
      {
        key: "bodyweight",
        labelKey: "build.bodyweight",
        descriptionKey: "build.bodyweightText",
        count: null,
        illustration: "bodyweight",
        apply: (preferences) => ({ ...preferences, equipment: "Bodyweight only" }),
        selected: (preferences) => preferences.equipment === "Bodyweight only",
      },
      {
        key: "dumbbells",
        labelKey: "build.dumbbells",
        descriptionKey: "build.dumbbellsText",
        count: null,
        illustration: "dumbbell",
        apply: (preferences) => ({ ...preferences, equipment: "Dumbbells" }),
        selected: (preferences) => preferences.equipment === "Dumbbells",
      },
      {
        key: "bands",
        labelKey: "build.bands",
        descriptionKey: "build.bandsText",
        count: null,
        illustration: "resistanceBands",
        apply: (preferences) => ({ ...preferences, equipment: "Resistance bands" }),
        selected: (preferences) => preferences.equipment === "Resistance bands",
      },
      {
        key: "full-home",
        labelKey: "build.fullHome",
        descriptionKey: "build.fullHomeText",
        count: null,
        illustration: "fullHomeEquipment",
        apply: (preferences) => ({ ...preferences, equipment: "Full home equipment" }),
        selected: (preferences) => preferences.equipment === "Full home equipment",
      },
    ],
  },
];
