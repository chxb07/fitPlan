import { z } from "zod";

export const preferencesSchema = z.object({
  gender: z.enum(["Male", "Female"]),
  location: z.enum(["Home", "Gym"]),
  frequency: z.union([z.literal(3), z.literal(4), z.literal(5), z.literal(6)]),
  goal: z.enum(["Muscle Building", "Weight Loss", "Strength", "General Fitness"]),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  equipment: z.enum(["Bodyweight only", "Dumbbells", "Resistance bands", "Full home equipment"]),
});
export type Preferences = z.infer<typeof preferencesSchema>;
export const defaults: Preferences = {
  gender: "Male",
  location: "Gym",
  frequency: 4,
  goal: "Muscle Building",
  level: "Beginner",
  equipment: "Bodyweight only",
};
type Group = "Push" | "Pull" | "Legs" | "Core";
type Gear = "bodyweight" | "dumbbell" | "band" | "gym";
export type ExerciseEquipment =
  | "barbell"
  | "cable"
  | "chest_press_machine"
  | "dumbbell"
  | "ez_bar"
  | "hack_squat"
  | "kettlebell"
  | "leg_curl"
  | "leg_extension"
  | "leg_press"
  | "loop_band"
  | "pec_deck"
  | "resistance_band"
  | "reverse_fly_machine"
  | "seated_row_machine"
  | "shoulder_press_machine"
  | "smith_machine";
export interface Exercise {
  id: string;
  name: string;
  group: Group;
  gear: Gear;
  repDbId: string | null;
  equipment: ExerciseEquipment | null;
  isBodyweight: boolean;
  muscles: string;
  instructions: string;
  images: ReadonlyArray<ExerciseImage> | null;
}
export interface ExerciseImage {
  path: string;
  position: "Start" | "Peak" | "Hold";
}
const entries: ReadonlyArray<readonly [string, Group, Gear, string, string]> = [
  [
    "Push-up",
    "Push",
    "bodyweight",
    "Chest · Triceps · Shoulders",
    "Place hands just wider than shoulders. Brace your core, lower your chest toward the floor, then press up. Keep your body in a straight line; use your knees if needed.",
  ],
  [
    "Incline push-up",
    "Push",
    "bodyweight",
    "Chest · Triceps",
    "Place hands on a sturdy elevated surface. Keep your body straight, lower your chest toward your hands, and press back up.",
  ],
  [
    "Pike push-up",
    "Push",
    "bodyweight",
    "Shoulders · Triceps",
    "Lift hips to form an inverted V. Bend elbows to lower your head between your hands, then push back up. Start with a small range of motion.",
  ],
  [
    "Dumbbell floor press",
    "Push",
    "dumbbell",
    "Chest · Triceps",
    "Lie on the floor with knees bent. Hold dumbbells over your chest, lower elbows gently to the floor, then press up without locking your elbows.",
  ],
  [
    "Dumbbell shoulder press",
    "Push",
    "dumbbell",
    "Shoulders · Triceps",
    "Stand tall with dumbbells at shoulder height. Brace your abdomen and press overhead. Lower slowly without arching your back.",
  ],
  [
    "Dumbbell lateral raise",
    "Push",
    "dumbbell",
    "Side shoulders",
    "Hold light dumbbells by your sides. With soft elbows, lift to shoulder height, then lower slowly. Avoid shrugging or swinging.",
  ],
  [
    "Band chest press",
    "Push",
    "band",
    "Chest · Triceps",
    "Secure your band behind you at chest height. Step forward, brace your core and press hands forward. Return slowly. Check the anchor before starting.",
  ],
  [
    "Band overhead press",
    "Push",
    "band",
    "Shoulders · Triceps",
    "Stand on the center of a band and hold ends at shoulders. Press upward with a neutral spine, then lower with control.",
  ],
  [
    "Barbell bench press",
    "Push",
    "gym",
    "Chest · Triceps · Shoulders",
    "Lie on a bench with feet planted. With a spotter or safety bars, lower the bar to your lower chest, then press up. Keep your shoulder blades stable.",
  ],
  [
    "Cable triceps pushdown",
    "Push",
    "gym",
    "Triceps",
    "Keep elbows tucked beside your body. Push the cable handle down until arms are nearly straight, then return slowly without moving your upper arms.",
  ],
  [
    "Prone W raise",
    "Pull",
    "bodyweight",
    "Upper back · Rear shoulders",
    "Lie face down with arms bent into a W. Lift hands and elbows slightly while drawing shoulder blades together, then lower. Keep your neck neutral.",
  ],
  [
    "Reverse snow angel",
    "Pull",
    "bodyweight",
    "Upper back · Shoulders",
    "Lie face down and lift arms slightly. Sweep them slowly from your hips toward overhead and back. Avoid lifting your chest excessively.",
  ],
  [
    "Prone back extension",
    "Pull",
    "bodyweight",
    "Back extensors · Glutes",
    "Lie face down with hands beside your head. Gently lift your chest a few inches, pause, and lower. Keep the movement small and pain-free.",
  ],
  [
    "Dumbbell bent-over row",
    "Pull",
    "dumbbell",
    "Lats · Upper back · Biceps",
    "Hinge at your hips with a flat back. Pull dumbbells toward your hips with elbows close to your sides, then lower slowly without swinging.",
  ],
  [
    "Dumbbell biceps curl",
    "Pull",
    "dumbbell",
    "Biceps",
    "Stand tall with elbows beside your torso. Curl the weights toward your shoulders, then lower slowly. Keep your shoulders and hips still.",
  ],
  [
    "Dumbbell reverse fly",
    "Pull",
    "dumbbell",
    "Rear shoulders · Upper back",
    "Hinge forward with a neutral spine and softly bent elbows. Lift light dumbbells out to your sides, squeeze shoulder blades, and lower.",
  ],
  [
    "Banded standing row",
    "Pull",
    "band",
    "Lats · Upper back",
    "Anchor a resistance band at chest height and stand facing it with your arms extended. Pull your elbows back, then return slowly while keeping your torso still.",
  ],
  [
    "Band pull-apart",
    "Pull",
    "band",
    "Rear shoulders · Upper back",
    "Hold a band in front of your chest. With soft elbows, pull your hands apart and squeeze shoulder blades. Return with control.",
  ],
  [
    "Band biceps curl",
    "Pull",
    "band",
    "Biceps",
    "Stand on the center of the band. Keep elbows beside your torso, curl your hands up, and slowly lower.",
  ],
  [
    "Lat pulldown",
    "Pull",
    "gym",
    "Lats · Biceps",
    "Sit with thighs secured. Pull the bar toward your upper chest while keeping shoulders down. Return slowly; do not pull behind your head.",
  ],
  [
    "Seated cable row",
    "Pull",
    "gym",
    "Upper back · Lats",
    "Sit tall with knees slightly bent. Pull the handle toward your abdomen, squeezing shoulder blades. Extend arms slowly without rounding your back.",
  ],
  [
    "Bodyweight squat",
    "Legs",
    "bodyweight",
    "Quads · Glutes",
    "Stand with feet shoulder-width apart. Sit your hips down and back while keeping knees aligned with toes. Stand by pushing through your whole foot.",
  ],
  [
    "Reverse lunge",
    "Legs",
    "bodyweight",
    "Quads · Glutes · Hamstrings",
    "Step one foot back and lower both knees. Keep the front heel planted and chest tall. Push through the front foot to return, then alternate sides.",
  ],
  [
    "Glute bridge",
    "Legs",
    "bodyweight",
    "Glutes · Hamstrings",
    "Lie on your back with knees bent and feet flat. Brace your core, lift hips by squeezing your glutes, pause, and lower without arching your back.",
  ],
  [
    "Calf raise",
    "Legs",
    "bodyweight",
    "Calves",
    "Stand near a wall for balance. Rise onto the balls of your feet, pause, and slowly lower your heels.",
  ],
  [
    "Dumbbell goblet squat",
    "Legs",
    "dumbbell",
    "Quads · Glutes",
    "Hold a dumbbell close to your chest. Squat between your knees with heels grounded and torso tall, then stand.",
  ],
  [
    "Dumbbell Romanian deadlift",
    "Legs",
    "dumbbell",
    "Hamstrings · Glutes",
    "Hold dumbbells in front of your thighs. With soft knees, hinge hips backward and lower weights close to your legs. Stand by squeezing glutes.",
  ],
  [
    "Dumbbell split squat",
    "Legs",
    "dumbbell",
    "Quads · Glutes",
    "Hold dumbbells at your sides in a staggered stance. Lower your rear knee toward the floor, then press through the front foot. Repeat on both sides.",
  ],
  [
    "Loop band squat",
    "Legs",
    "band",
    "Quads · Glutes",
    "Place a loop band just above your knees. Keep gentle outward pressure on the band as you squat to a comfortable depth, then drive through your heels to stand.",
  ],
  [
    "Band glute kickback",
    "Legs",
    "band",
    "Glutes",
    "Loop a band around your ankles and hold a support. Keep your torso still, extend one leg behind you, then return. Repeat on both sides.",
  ],
  [
    "Barbell back squat",
    "Legs",
    "gym",
    "Quads · Glutes",
    "Use a rack with safety bars. Set the bar on your upper back, brace, squat to a comfortable depth, and stand with knees tracking over toes.",
  ],
  [
    "Leg press",
    "Legs",
    "gym",
    "Quads · Glutes",
    "Set feet shoulder-width on the platform. Lower until knees are comfortably bent without rounding your lower back, then press without locking knees.",
  ],
  [
    "Seated leg curl",
    "Legs",
    "gym",
    "Hamstrings",
    "Adjust the machine so knees align with its pivot. Curl heels downward, pause briefly, and return slowly.",
  ],
  [
    "Plank",
    "Core",
    "bodyweight",
    "Abdominals · Core",
    "Place forearms beneath shoulders. Keep hips level and your body in a straight line. Breathe steadily and stop before your lower back sags.",
  ],
  [
    "Dead bug",
    "Core",
    "bodyweight",
    "Deep core",
    "Lie on your back with arms up and knees bent at 90 degrees. Extend opposite arm and leg slowly while keeping your back gently pressed down. Alternate sides.",
  ],
  [
    "Mountain climber",
    "Core",
    "bodyweight",
    "Core · Hip flexors",
    "Start in a high plank. Bring one knee toward your chest, return, and alternate. Keep your hips stable and use a pace you can control.",
  ],
  [
    "Side plank",
    "Core",
    "bodyweight",
    "Obliques · Core",
    "Lie on your side with elbow below shoulder. Lift hips and hold a straight line. Repeat on the other side; bend knees for an easier option.",
  ],
  [
    "Incline dumbbell press",
    "Push",
    "dumbbell",
    "Upper chest · Triceps",
    "Set a bench to a shallow incline and hold dumbbells at shoulder level. Press them up with control, then lower until your elbows are just below your torso.",
  ],
  [
    "Machine chest press",
    "Push",
    "gym",
    "Chest · Triceps",
    "Adjust the seat so the handles are level with mid-chest. Keep your back against the pad, press forward without locking your elbows, then return slowly.",
  ],
  [
    "Cable fly",
    "Push",
    "gym",
    "Chest",
    "Stand between cable columns with handles set high and a soft bend in your elbows. Bring your hands together in front of your chest, then open with control.",
  ],
  [
    "Pec deck",
    "Push",
    "gym",
    "Chest",
    "Adjust the seat so the handles align with mid-chest. Sit against the pad with elbows softly bent, bring your arms together, then return slowly.",
  ],
  [
    "Machine shoulder press",
    "Push",
    "gym",
    "Shoulders · Triceps",
    "Set the handles near shoulder height and sit with your back against the pad. Press overhead without shrugging, then lower with control.",
  ],
  [
    "Cable lateral raise",
    "Push",
    "gym",
    "Side shoulders",
    "Stand sideways to a low cable and hold the handle in your far hand. Raise your arm to shoulder height with a soft elbow, then lower slowly.",
  ],
  [
    "Bent-over barbell row",
    "Pull",
    "gym",
    "Lats · Upper back · Biceps",
    "Hinge at your hips with a flat back and hold the bar just outside your knees. Pull it toward your lower ribs, then lower without rounding your back.",
  ],
  [
    "Straight-arm pulldown",
    "Pull",
    "gym",
    "Lats",
    "Stand facing a high cable with arms nearly straight. Pull the bar down in an arc toward your thighs, then return until your shoulders are comfortably extended.",
  ],
  [
    "Machine reverse fly",
    "Pull",
    "gym",
    "Rear shoulders · Upper back",
    "Set the handles at shoulder height and sit facing the machine with your chest against the pad. Open your arms with a slight elbow bend, then return slowly.",
  ],
  [
    "Chest-supported machine row",
    "Pull",
    "gym",
    "Lats · Upper back",
    "Adjust the seat so the handles are near lower-chest height. Sit with your chest against the pad, pull the handles toward you, then extend your arms slowly.",
  ],
  [
    "Barbell curl",
    "Pull",
    "gym",
    "Biceps",
    "Stand tall with an underhand shoulder-width grip on the bar. Curl toward your shoulders while keeping elbows close to your sides, then lower slowly.",
  ],
  [
    "EZ-bar curl",
    "Pull",
    "gym",
    "Biceps",
    "Hold the angled grips of an EZ-bar with elbows beside your torso. Curl toward your shoulders without swinging, then lower with control.",
  ],
  [
    "Cable curl",
    "Pull",
    "gym",
    "Biceps",
    "Stand facing a low cable with an underhand grip and elbows at your sides. Curl the handle toward your shoulders, then extend your arms slowly.",
  ],
  [
    "Leg extension",
    "Legs",
    "gym",
    "Quadriceps",
    "Adjust the machine so the pad rests above your ankles. Extend your knees smoothly, pause without locking them, then lower the weight with control.",
  ],
  [
    "Hack squat",
    "Legs",
    "gym",
    "Quads · Glutes",
    "Position your shoulders and back against the pads with feet shoulder-width on the platform. Lower to a comfortable depth, then press through your whole foot.",
  ],
  [
    "Smith machine squat",
    "Legs",
    "gym",
    "Quads · Glutes",
    "Set the bar across your upper back and stand with feet slightly forward. Brace, squat to a comfortable depth with knees tracking over toes, then stand.",
  ],
  [
    "Lying leg curl",
    "Legs",
    "gym",
    "Hamstrings",
    "Lie face down with your ankles beneath the machine pad. Curl your heels toward your glutes without lifting your hips, then lower slowly.",
  ],
  [
    "Kettlebell swing",
    "Legs",
    "gym",
    "Glutes · Hamstrings",
    "Stand with feet shoulder-width and hinge to grip the kettlebell. Drive your hips forward to swing it to chest height, then guide it back between your legs.",
  ],
];
const repDbImageFiles = new Map<
  string,
  ReadonlyArray<readonly [string, ExerciseImage["position"]]>
>([
  [
    "push-up",
    [
      ["push-up-start.webp", "Start"],
      ["push-up-peak.webp", "Peak"],
    ],
  ],
  [
    "incline-push-ups",
    [
      ["incline-push-ups-start.webp", "Start"],
      ["incline-push-ups-peak.webp", "Peak"],
    ],
  ],
  [
    "pike-push-ups",
    [
      ["pike-push-ups-start.webp", "Start"],
      ["pike-push-ups-peak.webp", "Peak"],
    ],
  ],
  [
    "dumbbell-floor-press",
    [
      ["dumbbell-floor-press-start.webp", "Start"],
      ["dumbbell-floor-press-peak.webp", "Peak"],
    ],
  ],
  [
    "dumbbell-shoulder-press",
    [
      ["dumbbell-shoulder-press-start.webp", "Start"],
      ["dumbbell-shoulder-press-peak.webp", "Peak"],
    ],
  ],
  [
    "lateral-raise",
    [
      ["lateral-raise-start.webp", "Start"],
      ["lateral-raise-peak.webp", "Peak"],
    ],
  ],
  [
    "banded-overhead-press",
    [
      ["banded-overhead-press-start.webp", "Start"],
      ["banded-overhead-press-peak.webp", "Peak"],
    ],
  ],
  [
    "bench-press",
    [
      ["bench-press-start.webp", "Start"],
      ["bench-press-peak.webp", "Peak"],
    ],
  ],
  [
    "tricep-pushdown",
    [
      ["tricep-pushdown-start.webp", "Start"],
      ["tricep-pushdown-peak.webp", "Peak"],
    ],
  ],
  [
    "bent-over-db-row",
    [
      ["bent-over-db-row-start.webp", "Start"],
      ["bent-over-db-row-peak.webp", "Peak"],
    ],
  ],
  [
    "bicep-curl",
    [
      ["bicep-curl-start.webp", "Start"],
      ["bicep-curl-peak.webp", "Peak"],
    ],
  ],
  [
    "dumbbell-reverse-fly",
    [
      ["dumbbell-reverse-fly-start.webp", "Start"],
      ["dumbbell-reverse-fly-peak.webp", "Peak"],
    ],
  ],
  [
    "band-pull-apart",
    [
      ["band-pull-apart-start.webp", "Start"],
      ["band-pull-apart-peak.webp", "Peak"],
    ],
  ],
  [
    "lat-pulldown",
    [
      ["lat-pulldown-start.webp", "Start"],
      ["lat-pulldown-peak.webp", "Peak"],
    ],
  ],
  [
    "seated-cable-row",
    [
      ["seated-cable-row-start.webp", "Start"],
      ["seated-cable-row-peak.webp", "Peak"],
    ],
  ],
  [
    "bodyweight-squat",
    [
      ["bodyweight-squat-start.webp", "Start"],
      ["bodyweight-squat-peak.webp", "Peak"],
    ],
  ],
  [
    "bodyweight-reverse-lunge",
    [
      ["bodyweight-reverse-lunge-start.webp", "Start"],
      ["bodyweight-reverse-lunge-peak.webp", "Peak"],
    ],
  ],
  [
    "glute-bridge",
    [
      ["glute-bridge-start.webp", "Start"],
      ["glute-bridge-peak.webp", "Peak"],
    ],
  ],
  [
    "bodyweight-calf-raise",
    [
      ["bodyweight-calf-raise-start.webp", "Start"],
      ["bodyweight-calf-raise-peak.webp", "Peak"],
    ],
  ],
  [
    "db-goblet-squat",
    [
      ["db-goblet-squat-start.webp", "Start"],
      ["db-goblet-squat-peak.webp", "Peak"],
    ],
  ],
  [
    "dumbbell-romanian-deadlift",
    [
      ["dumbbell-romanian-deadlift-start.webp", "Start"],
      ["dumbbell-romanian-deadlift-peak.webp", "Peak"],
    ],
  ],
  [
    "dumbbell-split-squat",
    [
      ["dumbbell-split-squat-start.webp", "Start"],
      ["dumbbell-split-squat-peak.webp", "Peak"],
    ],
  ],
  [
    "squat",
    [
      ["squat-start.webp", "Start"],
      ["squat-peak.webp", "Peak"],
    ],
  ],
  [
    "leg-press",
    [
      ["leg-press-start.webp", "Start"],
      ["leg-press-peak.webp", "Peak"],
    ],
  ],
  [
    "seated-leg-curl",
    [
      ["seated-leg-curl-start.webp", "Start"],
      ["seated-leg-curl-peak.webp", "Peak"],
    ],
  ],
  ["plank", [["plank-main.webp", "Hold"]]],
  [
    "dead-bug",
    [
      ["dead-bug-start.webp", "Start"],
      ["dead-bug-peak.webp", "Peak"],
    ],
  ],
  [
    "mountain-climbers",
    [
      ["mountain-climbers-start.webp", "Start"],
      ["mountain-climbers-peak.webp", "Peak"],
    ],
  ],
  ["side-plank", [["side-plank-main.webp", "Hold"]]],
  [
    "incline-db-press",
    [
      ["incline-db-press-start.webp", "Start"],
      ["incline-db-press-peak.webp", "Peak"],
    ],
  ],
  [
    "chest-press-machine",
    [
      ["chest-press-machine-start.webp", "Start"],
      ["chest-press-machine-peak.webp", "Peak"],
    ],
  ],
  [
    "cable-fly",
    [
      ["cable-fly-start.webp", "Start"],
      ["cable-fly-peak.webp", "Peak"],
    ],
  ],
  [
    "pec-deck",
    [
      ["pec-deck-start.webp", "Start"],
      ["pec-deck-peak.webp", "Peak"],
    ],
  ],
  [
    "machine-shoulder-press",
    [
      ["machine-shoulder-press-start.webp", "Start"],
      ["machine-shoulder-press-peak.webp", "Peak"],
    ],
  ],
  [
    "cable-lateral-raise",
    [
      ["cable-lateral-raise-start.webp", "Start"],
      ["cable-lateral-raise-peak.webp", "Peak"],
    ],
  ],
  [
    "barbell-row",
    [
      ["barbell-row-start.webp", "Start"],
      ["barbell-row-peak.webp", "Peak"],
    ],
  ],
  [
    "straight-arm-pulldown",
    [
      ["straight-arm-pulldown-start.webp", "Start"],
      ["straight-arm-pulldown-peak.webp", "Peak"],
    ],
  ],
  [
    "machine-reverse-fly",
    [
      ["machine-reverse-fly-start.webp", "Start"],
      ["machine-reverse-fly-peak.webp", "Peak"],
    ],
  ],
  [
    "chest-supported-machine-row",
    [
      ["chest-supported-machine-row-start.webp", "Start"],
      ["chest-supported-machine-row-peak.webp", "Peak"],
    ],
  ],
  [
    "barbell-curl",
    [
      ["barbell-curl-start.webp", "Start"],
      ["barbell-curl-peak.webp", "Peak"],
    ],
  ],
  [
    "ez-bar-curl",
    [
      ["ez-bar-curl-start.webp", "Start"],
      ["ez-bar-curl-peak.webp", "Peak"],
    ],
  ],
  [
    "cable-curl",
    [
      ["cable-curl-start.webp", "Start"],
      ["cable-curl-peak.webp", "Peak"],
    ],
  ],
  [
    "leg-extension",
    [
      ["leg-extension-start.webp", "Start"],
      ["leg-extension-peak.webp", "Peak"],
    ],
  ],
  [
    "hack-squat",
    [
      ["hack-squat-start.webp", "Start"],
      ["hack-squat-peak.webp", "Peak"],
    ],
  ],
  [
    "smith-machine-squat",
    [
      ["smith-machine-squat-start.webp", "Start"],
      ["smith-machine-squat-peak.webp", "Peak"],
    ],
  ],
  [
    "leg-curl",
    [
      ["leg-curl-start.webp", "Start"],
      ["leg-curl-peak.webp", "Peak"],
    ],
  ],
  [
    "kettlebell-swing",
    [
      ["kettlebell-swing-start.webp", "Start"],
      ["kettlebell-swing-peak.webp", "Peak"],
    ],
  ],
  [
    "banded-standing-row",
    [
      ["banded-standing-row-start.webp", "Start"],
      ["banded-standing-row-peak.webp", "Peak"],
    ],
  ],
  [
    "banded-squat",
    [
      ["banded-squat-start.webp", "Start"],
      ["banded-squat-peak.webp", "Peak"],
    ],
  ],
]);
const exerciseSourceMetadata = new Map<
  string,
  readonly [string | null, ExerciseEquipment | null, boolean]
>([
  ["Push-up", ["push-up", null, true]],
  ["Incline push-up", ["incline-push-ups", null, true]],
  ["Pike push-up", ["pike-push-ups", null, true]],
  ["Dumbbell floor press", ["dumbbell-floor-press", "dumbbell", false]],
  ["Dumbbell shoulder press", ["dumbbell-shoulder-press", "dumbbell", false]],
  ["Dumbbell lateral raise", ["lateral-raise", "dumbbell", false]],
  ["Band chest press", [null, "resistance_band", false]],
  ["Band overhead press", ["banded-overhead-press", "resistance_band", false]],
  ["Barbell bench press", ["bench-press", "barbell", false]],
  ["Cable triceps pushdown", ["tricep-pushdown", "cable", false]],
  ["Prone W raise", [null, null, true]],
  ["Reverse snow angel", [null, null, true]],
  ["Prone back extension", [null, null, true]],
  ["Dumbbell bent-over row", ["bent-over-db-row", "dumbbell", false]],
  ["Dumbbell biceps curl", ["bicep-curl", "dumbbell", false]],
  ["Dumbbell reverse fly", ["dumbbell-reverse-fly", "dumbbell", false]],
  ["Banded standing row", ["banded-standing-row", "resistance_band", false]],
  ["Band pull-apart", ["band-pull-apart", "resistance_band", false]],
  ["Band biceps curl", [null, "resistance_band", false]],
  ["Lat pulldown", ["lat-pulldown", "cable", false]],
  ["Seated cable row", ["seated-cable-row", "cable", false]],
  ["Bodyweight squat", ["bodyweight-squat", null, true]],
  ["Reverse lunge", ["bodyweight-reverse-lunge", null, true]],
  ["Glute bridge", ["glute-bridge", null, true]],
  ["Calf raise", ["bodyweight-calf-raise", null, true]],
  ["Dumbbell goblet squat", ["db-goblet-squat", "dumbbell", false]],
  ["Dumbbell Romanian deadlift", ["dumbbell-romanian-deadlift", "dumbbell", false]],
  ["Dumbbell split squat", ["dumbbell-split-squat", "dumbbell", false]],
  ["Loop band squat", ["banded-squat", "loop_band", false]],
  ["Band glute kickback", [null, "loop_band", false]],
  ["Barbell back squat", ["squat", "barbell", false]],
  ["Leg press", ["leg-press", "leg_press", false]],
  ["Seated leg curl", ["seated-leg-curl", "leg_curl", false]],
  ["Plank", ["plank", null, true]],
  ["Dead bug", ["dead-bug", null, true]],
  ["Mountain climber", ["mountain-climbers", null, true]],
  ["Side plank", ["side-plank", null, true]],
  ["Incline dumbbell press", ["incline-db-press", "dumbbell", false]],
  ["Machine chest press", ["chest-press-machine", "chest_press_machine", false]],
  ["Cable fly", ["cable-fly", "cable", false]],
  ["Pec deck", ["pec-deck", "pec_deck", false]],
  ["Machine shoulder press", ["machine-shoulder-press", "shoulder_press_machine", false]],
  ["Cable lateral raise", ["cable-lateral-raise", "cable", false]],
  ["Bent-over barbell row", ["barbell-row", "barbell", false]],
  ["Straight-arm pulldown", ["straight-arm-pulldown", "cable", false]],
  ["Machine reverse fly", ["machine-reverse-fly", "reverse_fly_machine", false]],
  ["Chest-supported machine row", ["chest-supported-machine-row", "seated_row_machine", false]],
  ["Barbell curl", ["barbell-curl", "barbell", false]],
  ["EZ-bar curl", ["ez-bar-curl", "ez_bar", false]],
  ["Cable curl", ["cable-curl", "cable", false]],
  ["Leg extension", ["leg-extension", "leg_extension", false]],
  ["Hack squat", ["hack-squat", "hack_squat", false]],
  ["Smith machine squat", ["smith-machine-squat", "smith_machine", false]],
  ["Lying leg curl", ["leg-curl", "leg_curl", false]],
  ["Kettlebell swing", ["kettlebell-swing", "kettlebell", false]],
]);
export const library: ReadonlyArray<Exercise> = entries.map(
  ([name, group, gear, muscles, instructions], index) => {
    const metadata = exerciseSourceMetadata.get(name);
    if (metadata === undefined) {
      throw new Error(`Missing verified exercise metadata for ${name}`);
    }
    const [repDbId, equipment, isBodyweight] = metadata;
    const imageFiles = repDbId === null ? undefined : repDbImageFiles.get(repDbId);
    if (repDbId !== null && imageFiles === undefined) {
      throw new Error(`Missing local illustration mapping for RepDB exercise ${repDbId}`);
    }
    return {
      id: `ex-${String(index)}`,
      name,
      group,
      gear,
      repDbId,
      equipment,
      isBodyweight,
      muscles,
      instructions,
      images:
        imageFiles?.map(([filename, position]) => ({
          path: `/assets/exercises/${filename}`,
          position,
        })) ?? null,
    };
  },
);
export interface Prescription {
  exercise: Exercise;
  sets: number;
  reps: string;
  rest: number;
}
export interface Day {
  name: string;
  split: string;
  duration: number;
  exercises: ReadonlyArray<Prescription>;
}
export interface Plan {
  preferences: Preferences;
  variation: number;
  days: ReadonlyArray<Day>;
}
const trainingIndexes: Record<Preferences["frequency"], ReadonlyArray<number>> = {
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 4, 5],
  6: [0, 1, 2, 3, 4, 5],
};
const excludedFromPlanGeneration = new Set([
  "Prone W raise",
  "Reverse snow angel",
  "Prone back extension",
]);
const homeEquipment: Record<Preferences["equipment"], ReadonlyArray<ExerciseEquipment>> = {
  "Bodyweight only": [],
  Dumbbells: ["dumbbell"],
  "Resistance bands": ["resistance_band", "loop_band"],
  "Full home equipment": ["barbell", "cable", "dumbbell", "resistance_band", "loop_band"],
};
const equipmentNames: Record<ExerciseEquipment, string> = {
  barbell: "Barbell",
  cable: "Cable machine",
  chest_press_machine: "Chest press machine",
  dumbbell: "Dumbbells",
  ez_bar: "EZ-bar",
  hack_squat: "Hack squat machine",
  kettlebell: "Kettlebell",
  leg_curl: "Leg curl machine",
  leg_extension: "Leg extension machine",
  leg_press: "Leg press machine",
  loop_band: "Loop resistance band",
  pec_deck: "Pec deck",
  resistance_band: "Resistance band",
  reverse_fly_machine: "Reverse fly machine",
  seated_row_machine: "Seated row machine",
  shoulder_press_machine: "Shoulder press machine",
  smith_machine: "Smith machine",
};
export function equipmentLabel(exercise: Exercise): string {
  if (exercise.equipment === null) {
    return exercise.isBodyweight ? "Bodyweight" : "Equipment not specified";
  }
  return equipmentNames[exercise.equipment];
}
export function isExerciseCompatible(exercise: Exercise, preferences: Preferences): boolean {
  if (preferences.location === "Gym") {
    return true;
  }
  if (exercise.equipment === null) {
    return exercise.isBodyweight;
  }
  return homeEquipment[preferences.equipment].includes(exercise.equipment);
}
function isFreeWeightEquipment(
  equipment: ExerciseEquipment | null,
): equipment is "barbell" | "dumbbell" | "ez_bar" | "kettlebell" {
  return (
    equipment === "barbell" ||
    equipment === "dumbbell" ||
    equipment === "ez_bar" ||
    equipment === "kettlebell"
  );
}
function gymPriorityPool(
  group: Group,
  exercises: ReadonlyArray<Exercise>,
): ReadonlyArray<Exercise> {
  const gymEquipment = exercises.filter(
    (exercise) =>
      exercise.equipment !== null &&
      exercise.equipment !== "resistance_band" &&
      exercise.equipment !== "loop_band" &&
      !exercise.isBodyweight,
  );
  if (gymEquipment.length > 0) {
    const freeWeightOrder: ReadonlyArray<ExerciseEquipment> = [
      "barbell",
      "ez_bar",
      "dumbbell",
      "kettlebell",
    ];
    const freeWeights = freeWeightOrder.flatMap((equipment) =>
      gymEquipment.filter((exercise) => exercise.equipment === equipment),
    );
    const cables = gymEquipment.filter((exercise) => exercise.equipment === "cable");
    const machines = gymEquipment.filter(
      (exercise) => exercise.equipment !== "cable" && !isFreeWeightEquipment(exercise.equipment),
    );
    const categories = group === "Legs" ? [freeWeights, machines] : [freeWeights, cables, machines];
    const prioritized: Array<Exercise> = [];
    for (let offset = 0; categories.some((category) => offset < category.length); offset += 1) {
      for (const category of categories) {
        const exercise = category[offset];
        if (exercise !== undefined) {
          prioritized.push(exercise);
        }
      }
    }
    return prioritized;
  }
  const resistanceBands = exercises.filter(
    (exercise) => exercise.equipment === "resistance_band" || exercise.equipment === "loop_band",
  );
  return resistanceBands.length > 0 ? resistanceBands : exercises;
}
interface Split {
  name: string;
  groups: ReadonlyArray<Group>;
}
function splitFor(p: Preferences, index: number): Split {
  if (p.frequency === 3) {
    const split: Split = {
      name: "Full Body",
      groups: ["Legs", "Push", "Pull", "Core"],
    };
    return split;
  }
  if (p.frequency === 4) {
    return index % 2 === 0
      ? { name: "Upper Body", groups: ["Push", "Pull", "Core"] }
      : { name: "Lower Body", groups: ["Legs", "Core"] };
  }
  const groups: ReadonlyArray<Group> = ["Push", "Pull", "Legs"];
  const group = groups[index % 3] ?? "Push";
  const split: Split = { name: group, groups: [group, "Core"] };
  return split;
}
export function preferencesRequirePlanRegeneration(
  current: Preferences,
  next: Preferences,
): boolean {
  if (
    current.location !== next.location ||
    current.frequency !== next.frequency ||
    current.goal !== next.goal ||
    current.level !== next.level
  ) {
    return true;
  }
  if (next.location === "Home" && current.equipment !== next.equipment) {
    return true;
  }
  return false;
}
export function generatePlan(preferences: Preferences, variation = 0): Plan {
  const sets = preferences.level === "Beginner" ? 2 : preferences.level === "Intermediate" ? 3 : 4;
  const rest = preferences.goal === "Strength" ? 120 : preferences.goal === "Weight Loss" ? 45 : 75;
  const reps =
    preferences.goal === "Strength" ? "5–6" : preferences.goal === "Weight Loss" ? "12–15" : "8–12";
  const indexes = trainingIndexes[preferences.frequency];
  const usedExerciseIds: Record<Group, Set<string>> = {
    Push: new Set(),
    Pull: new Set(),
    Legs: new Set(),
    Core: new Set(),
  };
  const backExtensionReplacement = library.find(
    (exercise) =>
      exercise.name ===
      (preferences.location === "Gym" ? "Dumbbell Romanian deadlift" : "Glute bridge"),
  );
  if (backExtensionReplacement === undefined) {
    throw new Error("Missing illustrated back-extension replacement");
  }
  const days = Array.from({ length: 7 }, (_, dayIndex): Day => {
    const trainingIndex = indexes.indexOf(dayIndex);
    if (trainingIndex === -1) {
      return { name: "Rest Day", split: "Rest Day", duration: 0, exercises: [] };
    }
    const split = splitFor(preferences, trainingIndex);
    const dayUsedExerciseIds = new Set<string>();
    const exercises = split.groups.flatMap((group): ReadonlyArray<Prescription> => {
      const count = group === "Core" ? 1 : split.groups.length === 4 ? 1 : group === "Legs" ? 3 : 2;
      const compatiblePool = library.filter(
        (exercise) =>
          !excludedFromPlanGeneration.has(exercise.name) &&
          exercise.group === group &&
          isExerciseCompatible(exercise, preferences),
      );
      const priorityPool =
        preferences.location === "Gym" ? gymPriorityPool(group, compatiblePool) : compatiblePool;
      const pullReplacement = group === "Pull" ? backExtensionReplacement : undefined;
      const replacementAlreadyUsed =
        pullReplacement !== undefined &&
        usedExerciseIds[pullReplacement.group].has(pullReplacement.id);
      const pool =
        pullReplacement !== undefined && isExerciseCompatible(pullReplacement, preferences)
          ? [...priorityPool, pullReplacement]
          : priorityPool;
      if (pool.length === 0) {
        throw new Error(`No compatible ${group} exercises available`);
      }
      const availablePool = pool.filter((exercise) => !dayUsedExerciseIds.has(exercise.id));
      if (availablePool.length === 0) {
        if (group === "Pull" && replacementAlreadyUsed) {
          return [];
        }
        throw new Error(`No compatible ${group} exercises available`);
      }
      const selectedReplacement =
        pullReplacement !== undefined &&
        !replacementAlreadyUsed &&
        !dayUsedExerciseIds.has(pullReplacement.id)
          ? [pullReplacement]
          : [];
      const alreadyUsed = usedExerciseIds[group];
      const replacementIds = new Set(selectedReplacement.map((exercise) => exercise.id));
      const remainingPool = availablePool.filter((exercise) => !replacementIds.has(exercise.id));
      const remainingCount = count - selectedReplacement.length;
      const unusedPool = remainingPool.filter((exercise) => !alreadyUsed.has(exercise.id));
      const candidatePool =
        unusedPool.length >= remainingCount
          ? unusedPool
          : [...unusedPool, ...remainingPool.filter((exercise) => alreadyUsed.has(exercise.id))];
      const selectionOffset =
        unusedPool.length >= remainingCount && remainingCount > 0
          ? (trainingIndex + variation) % unusedPool.length
          : 0;
      const selectedExercises = [
        ...selectedReplacement,
        ...Array.from(
          { length: Math.min(remainingCount, candidatePool.length) },
          (_item, offset) => {
            const exercise = candidatePool[(selectionOffset + offset) % candidatePool.length];
            if (exercise === undefined) {
              throw new Error(`No compatible ${group} exercises available`);
            }
            return exercise;
          },
        ),
      ];
      for (const exercise of selectedExercises) {
        alreadyUsed.add(exercise.id);
        usedExerciseIds[exercise.group].add(exercise.id);
        if (exercise.id === backExtensionReplacement.id) {
          usedExerciseIds.Pull.add(exercise.id);
        }
        dayUsedExerciseIds.add(exercise.id);
      }
      return selectedExercises.map((exercise) => {
        const timed = exercise.name.includes("plank") || exercise.name === "Plank";
        return { exercise, sets, reps: timed ? "30 sec" : reps, rest };
      });
    });
    return {
      name: `Day ${String(trainingIndex + 1)}`,
      split: split.name,
      duration: 5 + Math.ceil((exercises.length * sets * (45 + rest)) / 60),
      exercises,
    };
  });
  return { preferences, variation, days };
}
export function formatTime(seconds: number): string {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
