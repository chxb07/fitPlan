import type { ReactElement } from "react";

export type FitPlanUiIconName =
  | "advanced"
  | "barChart"
  | "beginner"
  | "bodyweight"
  | "calendar"
  | "clock"
  | "daysFive"
  | "daysFour"
  | "daysSix"
  | "daysThree"
  | "dumbbell"
  | "download"
  | "femaleAvatar"
  | "fullHomeEquipment"
  | "generalFitness"
  | "gym"
  | "home"
  | "homeOverview"
  | "intermediate"
  | "maleAvatar"
  | "muscleBuilding"
  | "pencil"
  | "resistanceBands"
  | "rest"
  | "strength"
  | "target"
  | "weightLoss";

const uiIcons: Record<FitPlanUiIconName, string> = {
  advanced: "/assets/fitplan-ui/advanced.png",
  barChart: "/assets/grab3d/3d-icons-business-marketing/png/256/bar-chart-vivid-front.png",
  beginner: "/assets/fitplan-ui/beginner.png",
  bodyweight: "/assets/fitplan-ui/bodyweight.png",
  calendar: "/assets/fitplan-ui/calendar.png",
  clock: "/assets/fitplan-ui/clock.png",
  daysFive: "/assets/fitplan-ui/days-5.png",
  daysFour: "/assets/fitplan-ui/days-4.png",
  daysSix: "/assets/fitplan-ui/days-6.png",
  daysThree: "/assets/fitplan-ui/days-3.png",
  dumbbell: "/assets/fitplan-ui/dumbbell.webp",
  download: "/assets/grab3d/3d-icons-ui-basics-2/png/256/download-vivid-front.png",
  femaleAvatar: "/assets/fitplan-ui/female-avatar.png",
  fullHomeEquipment: "/assets/fitplan-ui/full-home-equipment.png",
  generalFitness: "/assets/fitplan-ui/general-fitness.png",
  gym: "/assets/fitplan-ui/gym.jpg",
  home: "/assets/fitplan-ui/house.png",
  homeOverview: "/assets/fitplan-ui/overview.png",
  intermediate: "/assets/fitplan-ui/intermediate.png",
  maleAvatar: "/assets/fitplan-ui/male-avatar.png",
  muscleBuilding: "/assets/fitplan-ui/muscle-building.png",
  pencil: "/assets/fitplan-ui/pencil.png",
  resistanceBands: "/assets/fitplan-ui/resistance-bands.png",
  rest: "/assets/fitplan-ui/rest.png",
  strength: "/assets/fitplan-ui/strength.png",
  target: "/assets/fitplan-ui/target.png",
  weightLoss: "/assets/fitplan-ui/weight-loss.png",
};

const monochromeUiIcons: ReadonlySet<FitPlanUiIconName> = new Set([
  "advanced",
  "beginner",
  "bodyweight",
  "daysFive",
  "daysFour",
  "daysSix",
  "daysThree",
  "fullHomeEquipment",
  "generalFitness",
  "intermediate",
  "muscleBuilding",
  "resistanceBands",
  "strength",
  "weightLoss",
]);

interface FitPlanUiIconProps {
  name: FitPlanUiIconName;
  className?: string;
}

export function FitPlanUiIcon({
  name,
  className,
}: FitPlanUiIconProps): ReactElement {
  const iconClassName = `fitplan-illustration${monochromeUiIcons.has(name) ? " fitplan-illustration--monochrome" : ""}${className === undefined ? "" : ` ${className}`}`;

  return (
    <img
      className={iconClassName}
      src={uiIcons[name]}
      alt=""
      aria-hidden="true"
      width={256}
      height={256}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}
