# Exercise Image Coverage Audit

## Summary

- Unique exercises in the central FitPlan library: **55**
- Exercises with valid, complete illustrations: **49**
- Exercises missing an illustration: **6**
- Exercises with broken image paths or invalid WebP files: **0**
- Exercises with suspicious duplicate image mappings: **0**
- Exercises whose asset filenames do not match their RepDB IDs: **0**
- Exercises with incomplete Start/Peak image pairs: **0**
- Exercises with both Start and Peak illustrations: **47**
- Exercises with one Hold illustration: **2**
- Broken image paths/files detected: **0**
- Duplicate image paths detected: **0**

## Exercises still needing illustrations

- Band chest press (Push · band)
- Prone W raise (Pull · bodyweight)
- Reverse snow angel (Pull · bodyweight)
- Prone back extension (Pull · bodyweight)
- Band biceps curl (Pull · band)
- Band glute kickback (Legs · band)

## Broken paths and files

None.

## Suspicious duplicate mappings

None.

## RepDB ID and asset filename mismatches

None.

## Verification notes

- The audit iterates the complete exported `library`, which is the source catalog used by all workout splits and variations.
- Each assigned path must be under `public/assets/exercises/`, exist locally, and contain a complete RIFF/WebP file.
- Each paired illustration must have exactly one Start and one Peak position. A single Hold illustration is accepted as a one-image exercise.
- Duplicate paths across exercises are flagged as suspicious rather than silently accepted.
- Each mapped asset filename must match its exercise's RepDB ID and position. The script also validates file integrity, image positions, and duplicate reuse; it cannot infer exercise semantics from pixels.

Run `npm run audit:exercise-images` to regenerate this report and print the summary. Known missing illustrations are reported without being replaced by unrelated images.

## Complete exercise table

| Exercise                    | Category                            | Image Path                                                                                                              | Start Image                                                | Peak Image                                                | Status   |
| --------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------- | -------- |
| Push-up                     | Push · bodyweight · Bodyweight      | `/assets/exercises/push-up-start.webp`<br>`/assets/exercises/push-up-peak.webp`                                         | `/assets/exercises/push-up-start.webp`                     | `/assets/exercises/push-up-peak.webp`                     | VERIFIED |
| Incline push-up             | Push · bodyweight · Bodyweight      | `/assets/exercises/incline-push-ups-start.webp`<br>`/assets/exercises/incline-push-ups-peak.webp`                       | `/assets/exercises/incline-push-ups-start.webp`            | `/assets/exercises/incline-push-ups-peak.webp`            | VERIFIED |
| Pike push-up                | Push · bodyweight · Bodyweight      | `/assets/exercises/pike-push-ups-start.webp`<br>`/assets/exercises/pike-push-ups-peak.webp`                             | `/assets/exercises/pike-push-ups-start.webp`               | `/assets/exercises/pike-push-ups-peak.webp`               | VERIFIED |
| Dumbbell floor press        | Push · dumbbell · Dumbbells         | `/assets/exercises/dumbbell-floor-press-start.webp`<br>`/assets/exercises/dumbbell-floor-press-peak.webp`               | `/assets/exercises/dumbbell-floor-press-start.webp`        | `/assets/exercises/dumbbell-floor-press-peak.webp`        | VERIFIED |
| Dumbbell shoulder press     | Push · dumbbell · Dumbbells         | `/assets/exercises/dumbbell-shoulder-press-start.webp`<br>`/assets/exercises/dumbbell-shoulder-press-peak.webp`         | `/assets/exercises/dumbbell-shoulder-press-start.webp`     | `/assets/exercises/dumbbell-shoulder-press-peak.webp`     | VERIFIED |
| Dumbbell lateral raise      | Push · dumbbell · Dumbbells         | `/assets/exercises/lateral-raise-start.webp`<br>`/assets/exercises/lateral-raise-peak.webp`                             | `/assets/exercises/lateral-raise-start.webp`               | `/assets/exercises/lateral-raise-peak.webp`               | VERIFIED |
| Band chest press            | Push · band · Resistance band       | —                                                                                                                       | —                                                          | —                                                         | MISSING  |
| Band overhead press         | Push · band · Resistance band       | `/assets/exercises/banded-overhead-press-start.webp`<br>`/assets/exercises/banded-overhead-press-peak.webp`             | `/assets/exercises/banded-overhead-press-start.webp`       | `/assets/exercises/banded-overhead-press-peak.webp`       | VERIFIED |
| Barbell bench press         | Push · gym · Barbell                | `/assets/exercises/bench-press-start.webp`<br>`/assets/exercises/bench-press-peak.webp`                                 | `/assets/exercises/bench-press-start.webp`                 | `/assets/exercises/bench-press-peak.webp`                 | VERIFIED |
| Cable triceps pushdown      | Push · gym · Cable machine          | `/assets/exercises/tricep-pushdown-start.webp`<br>`/assets/exercises/tricep-pushdown-peak.webp`                         | `/assets/exercises/tricep-pushdown-start.webp`             | `/assets/exercises/tricep-pushdown-peak.webp`             | VERIFIED |
| Prone W raise               | Pull · bodyweight · Bodyweight      | —                                                                                                                       | —                                                          | —                                                         | MISSING  |
| Reverse snow angel          | Pull · bodyweight · Bodyweight      | —                                                                                                                       | —                                                          | —                                                         | MISSING  |
| Prone back extension        | Pull · bodyweight · Bodyweight      | —                                                                                                                       | —                                                          | —                                                         | MISSING  |
| Dumbbell bent-over row      | Pull · dumbbell · Dumbbells         | `/assets/exercises/bent-over-db-row-start.webp`<br>`/assets/exercises/bent-over-db-row-peak.webp`                       | `/assets/exercises/bent-over-db-row-start.webp`            | `/assets/exercises/bent-over-db-row-peak.webp`            | VERIFIED |
| Dumbbell biceps curl        | Pull · dumbbell · Dumbbells         | `/assets/exercises/bicep-curl-start.webp`<br>`/assets/exercises/bicep-curl-peak.webp`                                   | `/assets/exercises/bicep-curl-start.webp`                  | `/assets/exercises/bicep-curl-peak.webp`                  | VERIFIED |
| Dumbbell reverse fly        | Pull · dumbbell · Dumbbells         | `/assets/exercises/dumbbell-reverse-fly-start.webp`<br>`/assets/exercises/dumbbell-reverse-fly-peak.webp`               | `/assets/exercises/dumbbell-reverse-fly-start.webp`        | `/assets/exercises/dumbbell-reverse-fly-peak.webp`        | VERIFIED |
| Banded standing row         | Pull · band · Resistance band       | `/assets/exercises/banded-standing-row-start.webp`<br>`/assets/exercises/banded-standing-row-peak.webp`                 | `/assets/exercises/banded-standing-row-start.webp`         | `/assets/exercises/banded-standing-row-peak.webp`         | VERIFIED |
| Band pull-apart             | Pull · band · Resistance band       | `/assets/exercises/band-pull-apart-start.webp`<br>`/assets/exercises/band-pull-apart-peak.webp`                         | `/assets/exercises/band-pull-apart-start.webp`             | `/assets/exercises/band-pull-apart-peak.webp`             | VERIFIED |
| Band biceps curl            | Pull · band · Resistance band       | —                                                                                                                       | —                                                          | —                                                         | MISSING  |
| Lat pulldown                | Pull · gym · Cable machine          | `/assets/exercises/lat-pulldown-start.webp`<br>`/assets/exercises/lat-pulldown-peak.webp`                               | `/assets/exercises/lat-pulldown-start.webp`                | `/assets/exercises/lat-pulldown-peak.webp`                | VERIFIED |
| Seated cable row            | Pull · gym · Cable machine          | `/assets/exercises/seated-cable-row-start.webp`<br>`/assets/exercises/seated-cable-row-peak.webp`                       | `/assets/exercises/seated-cable-row-start.webp`            | `/assets/exercises/seated-cable-row-peak.webp`            | VERIFIED |
| Bodyweight squat            | Legs · bodyweight · Bodyweight      | `/assets/exercises/bodyweight-squat-start.webp`<br>`/assets/exercises/bodyweight-squat-peak.webp`                       | `/assets/exercises/bodyweight-squat-start.webp`            | `/assets/exercises/bodyweight-squat-peak.webp`            | VERIFIED |
| Reverse lunge               | Legs · bodyweight · Bodyweight      | `/assets/exercises/bodyweight-reverse-lunge-start.webp`<br>`/assets/exercises/bodyweight-reverse-lunge-peak.webp`       | `/assets/exercises/bodyweight-reverse-lunge-start.webp`    | `/assets/exercises/bodyweight-reverse-lunge-peak.webp`    | VERIFIED |
| Glute bridge                | Legs · bodyweight · Bodyweight      | `/assets/exercises/glute-bridge-start.webp`<br>`/assets/exercises/glute-bridge-peak.webp`                               | `/assets/exercises/glute-bridge-start.webp`                | `/assets/exercises/glute-bridge-peak.webp`                | VERIFIED |
| Calf raise                  | Legs · bodyweight · Bodyweight      | `/assets/exercises/bodyweight-calf-raise-start.webp`<br>`/assets/exercises/bodyweight-calf-raise-peak.webp`             | `/assets/exercises/bodyweight-calf-raise-start.webp`       | `/assets/exercises/bodyweight-calf-raise-peak.webp`       | VERIFIED |
| Dumbbell goblet squat       | Legs · dumbbell · Dumbbells         | `/assets/exercises/db-goblet-squat-start.webp`<br>`/assets/exercises/db-goblet-squat-peak.webp`                         | `/assets/exercises/db-goblet-squat-start.webp`             | `/assets/exercises/db-goblet-squat-peak.webp`             | VERIFIED |
| Dumbbell Romanian deadlift  | Legs · dumbbell · Dumbbells         | `/assets/exercises/dumbbell-romanian-deadlift-start.webp`<br>`/assets/exercises/dumbbell-romanian-deadlift-peak.webp`   | `/assets/exercises/dumbbell-romanian-deadlift-start.webp`  | `/assets/exercises/dumbbell-romanian-deadlift-peak.webp`  | VERIFIED |
| Dumbbell split squat        | Legs · dumbbell · Dumbbells         | `/assets/exercises/dumbbell-split-squat-start.webp`<br>`/assets/exercises/dumbbell-split-squat-peak.webp`               | `/assets/exercises/dumbbell-split-squat-start.webp`        | `/assets/exercises/dumbbell-split-squat-peak.webp`        | VERIFIED |
| Loop band squat             | Legs · band · Loop resistance band  | `/assets/exercises/banded-squat-start.webp`<br>`/assets/exercises/banded-squat-peak.webp`                               | `/assets/exercises/banded-squat-start.webp`                | `/assets/exercises/banded-squat-peak.webp`                | VERIFIED |
| Band glute kickback         | Legs · band · Loop resistance band  | —                                                                                                                       | —                                                          | —                                                         | MISSING  |
| Barbell back squat          | Legs · gym · Barbell                | `/assets/exercises/squat-start.webp`<br>`/assets/exercises/squat-peak.webp`                                             | `/assets/exercises/squat-start.webp`                       | `/assets/exercises/squat-peak.webp`                       | VERIFIED |
| Leg press                   | Legs · gym · Leg press machine      | `/assets/exercises/leg-press-start.webp`<br>`/assets/exercises/leg-press-peak.webp`                                     | `/assets/exercises/leg-press-start.webp`                   | `/assets/exercises/leg-press-peak.webp`                   | VERIFIED |
| Seated leg curl             | Legs · gym · Leg curl machine       | `/assets/exercises/seated-leg-curl-start.webp`<br>`/assets/exercises/seated-leg-curl-peak.webp`                         | `/assets/exercises/seated-leg-curl-start.webp`             | `/assets/exercises/seated-leg-curl-peak.webp`             | VERIFIED |
| Plank                       | Core · bodyweight · Bodyweight      | `/assets/exercises/plank-main.webp`                                                                                     | Single hold image                                          | —                                                         | VERIFIED |
| Dead bug                    | Core · bodyweight · Bodyweight      | `/assets/exercises/dead-bug-start.webp`<br>`/assets/exercises/dead-bug-peak.webp`                                       | `/assets/exercises/dead-bug-start.webp`                    | `/assets/exercises/dead-bug-peak.webp`                    | VERIFIED |
| Mountain climber            | Core · bodyweight · Bodyweight      | `/assets/exercises/mountain-climbers-start.webp`<br>`/assets/exercises/mountain-climbers-peak.webp`                     | `/assets/exercises/mountain-climbers-start.webp`           | `/assets/exercises/mountain-climbers-peak.webp`           | VERIFIED |
| Side plank                  | Core · bodyweight · Bodyweight      | `/assets/exercises/side-plank-main.webp`                                                                                | Single hold image                                          | —                                                         | VERIFIED |
| Incline dumbbell press      | Push · dumbbell · Dumbbells         | `/assets/exercises/incline-db-press-start.webp`<br>`/assets/exercises/incline-db-press-peak.webp`                       | `/assets/exercises/incline-db-press-start.webp`            | `/assets/exercises/incline-db-press-peak.webp`            | VERIFIED |
| Machine chest press         | Push · gym · Chest press machine    | `/assets/exercises/chest-press-machine-start.webp`<br>`/assets/exercises/chest-press-machine-peak.webp`                 | `/assets/exercises/chest-press-machine-start.webp`         | `/assets/exercises/chest-press-machine-peak.webp`         | VERIFIED |
| Cable fly                   | Push · gym · Cable machine          | `/assets/exercises/cable-fly-start.webp`<br>`/assets/exercises/cable-fly-peak.webp`                                     | `/assets/exercises/cable-fly-start.webp`                   | `/assets/exercises/cable-fly-peak.webp`                   | VERIFIED |
| Pec deck                    | Push · gym · Pec deck               | `/assets/exercises/pec-deck-start.webp`<br>`/assets/exercises/pec-deck-peak.webp`                                       | `/assets/exercises/pec-deck-start.webp`                    | `/assets/exercises/pec-deck-peak.webp`                    | VERIFIED |
| Machine shoulder press      | Push · gym · Shoulder press machine | `/assets/exercises/machine-shoulder-press-start.webp`<br>`/assets/exercises/machine-shoulder-press-peak.webp`           | `/assets/exercises/machine-shoulder-press-start.webp`      | `/assets/exercises/machine-shoulder-press-peak.webp`      | VERIFIED |
| Cable lateral raise         | Push · gym · Cable machine          | `/assets/exercises/cable-lateral-raise-start.webp`<br>`/assets/exercises/cable-lateral-raise-peak.webp`                 | `/assets/exercises/cable-lateral-raise-start.webp`         | `/assets/exercises/cable-lateral-raise-peak.webp`         | VERIFIED |
| Bent-over barbell row       | Pull · gym · Barbell                | `/assets/exercises/barbell-row-start.webp`<br>`/assets/exercises/barbell-row-peak.webp`                                 | `/assets/exercises/barbell-row-start.webp`                 | `/assets/exercises/barbell-row-peak.webp`                 | VERIFIED |
| Straight-arm pulldown       | Pull · gym · Cable machine          | `/assets/exercises/straight-arm-pulldown-start.webp`<br>`/assets/exercises/straight-arm-pulldown-peak.webp`             | `/assets/exercises/straight-arm-pulldown-start.webp`       | `/assets/exercises/straight-arm-pulldown-peak.webp`       | VERIFIED |
| Machine reverse fly         | Pull · gym · Reverse fly machine    | `/assets/exercises/machine-reverse-fly-start.webp`<br>`/assets/exercises/machine-reverse-fly-peak.webp`                 | `/assets/exercises/machine-reverse-fly-start.webp`         | `/assets/exercises/machine-reverse-fly-peak.webp`         | VERIFIED |
| Chest-supported machine row | Pull · gym · Seated row machine     | `/assets/exercises/chest-supported-machine-row-start.webp`<br>`/assets/exercises/chest-supported-machine-row-peak.webp` | `/assets/exercises/chest-supported-machine-row-start.webp` | `/assets/exercises/chest-supported-machine-row-peak.webp` | VERIFIED |
| Barbell curl                | Pull · gym · Barbell                | `/assets/exercises/barbell-curl-start.webp`<br>`/assets/exercises/barbell-curl-peak.webp`                               | `/assets/exercises/barbell-curl-start.webp`                | `/assets/exercises/barbell-curl-peak.webp`                | VERIFIED |
| EZ-bar curl                 | Pull · gym · EZ-bar                 | `/assets/exercises/ez-bar-curl-start.webp`<br>`/assets/exercises/ez-bar-curl-peak.webp`                                 | `/assets/exercises/ez-bar-curl-start.webp`                 | `/assets/exercises/ez-bar-curl-peak.webp`                 | VERIFIED |
| Cable curl                  | Pull · gym · Cable machine          | `/assets/exercises/cable-curl-start.webp`<br>`/assets/exercises/cable-curl-peak.webp`                                   | `/assets/exercises/cable-curl-start.webp`                  | `/assets/exercises/cable-curl-peak.webp`                  | VERIFIED |
| Leg extension               | Legs · gym · Leg extension machine  | `/assets/exercises/leg-extension-start.webp`<br>`/assets/exercises/leg-extension-peak.webp`                             | `/assets/exercises/leg-extension-start.webp`               | `/assets/exercises/leg-extension-peak.webp`               | VERIFIED |
| Hack squat                  | Legs · gym · Hack squat machine     | `/assets/exercises/hack-squat-start.webp`<br>`/assets/exercises/hack-squat-peak.webp`                                   | `/assets/exercises/hack-squat-start.webp`                  | `/assets/exercises/hack-squat-peak.webp`                  | VERIFIED |
| Smith machine squat         | Legs · gym · Smith machine          | `/assets/exercises/smith-machine-squat-start.webp`<br>`/assets/exercises/smith-machine-squat-peak.webp`                 | `/assets/exercises/smith-machine-squat-start.webp`         | `/assets/exercises/smith-machine-squat-peak.webp`         | VERIFIED |
| Lying leg curl              | Legs · gym · Leg curl machine       | `/assets/exercises/leg-curl-start.webp`<br>`/assets/exercises/leg-curl-peak.webp`                                       | `/assets/exercises/leg-curl-start.webp`                    | `/assets/exercises/leg-curl-peak.webp`                    | VERIFIED |
| Kettlebell swing            | Legs · gym · Kettlebell             | `/assets/exercises/kettlebell-swing-start.webp`<br>`/assets/exercises/kettlebell-swing-peak.webp`                       | `/assets/exercises/kettlebell-swing-start.webp`            | `/assets/exercises/kettlebell-swing-peak.webp`            | VERIFIED |
