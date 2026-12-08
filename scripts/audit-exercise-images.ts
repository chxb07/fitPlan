/// <reference types="node" />

import { readFileSync, writeFileSync } from "node:fs";
import { basename, relative, resolve, sep } from "node:path";
import { format, resolveConfig } from "prettier";
import { equipmentLabel, library } from "../src/lib/fitplan/workouts.ts";
import type { Exercise, ExerciseImage } from "../src/lib/fitplan/workouts.ts";

type AuditStatus = "VERIFIED" | "MISSING" | "BROKEN" | "INCORRECT MATCH" | "PARTIAL";
type ImageResult = ExerciseImage & { valid: boolean };
type ReportRow = {
  exercise: Exercise;
  imageResults: Array<ImageResult>;
  hasValidSourceMapping: boolean;
  hasValidPositions: boolean;
  hasSingleHold: boolean;
  status: AuditStatus;
};

const projectRoot = resolve(import.meta.dirname, "..");
const assetDirectory = resolve(projectRoot, "public", "assets", "exercises");
const reportPath = resolve(projectRoot, "EXERCISE_IMAGE_AUDIT.md");
const imageOwners = new Map<string, Array<string>>();
const brokenPaths: Array<string> = [];

function isValidLocalImage(imagePath: string): boolean {
  if (!imagePath.startsWith("/assets/exercises/") || !imagePath.toLowerCase().endsWith(".webp")) {
    brokenPaths.push(`${imagePath} (outside the local exercise assets directory)`);
    return false;
  }
  const filePath = resolve(projectRoot, "public", imagePath.slice(1));
  const relativePath = relative(assetDirectory, filePath);
  if (relativePath.startsWith(`..${sep}`) || relativePath === ".." || !relativePath) {
    brokenPaths.push(`${imagePath} (invalid path)`);
    return false;
  }
  try {
    const bytes = readFileSync(filePath);
    const validWebp =
      bytes.length >= 12 &&
      bytes.toString("ascii", 0, 4) === "RIFF" &&
      bytes.toString("ascii", 8, 12) === "WEBP" &&
      bytes.readUInt32LE(4) + 8 === bytes.length;
    if (!validWebp) {
      brokenPaths.push(`${imagePath} (invalid or truncated WebP file)`);
    }
    return validWebp;
  } catch {
    brokenPaths.push(`${imagePath} (file not found or unreadable)`);
    return false;
  }
}

function createRow(exercise: Exercise): ReportRow {
  const images = exercise.images ?? [];
  const imageResults = images.map((image): ImageResult => {
    const owners = imageOwners.get(image.path) ?? [];
    owners.push(exercise.name);
    imageOwners.set(image.path, owners);
    return { ...image, valid: isValidLocalImage(image.path) };
  });
  const positions: Array<ExerciseImage["position"]> = imageResults.map((image) => image.position);
  const hasValidSourceMapping =
    exercise.repDbId !== null &&
    imageResults.every(
      (image) =>
        basename(image.path) ===
        `${exercise.repDbId}-${image.position === "Hold" ? "main" : image.position.toLowerCase()}.webp`,
    );
  const hasCompletePair =
    imageResults.length === 2 && positions.includes("Start") && positions.includes("Peak");
  const hasSingleHold = imageResults.length === 1 && positions[0] === "Hold";
  const hasValidPositions = hasCompletePair || hasSingleHold;
  const status: AuditStatus = images.length === 0 ? "MISSING" : "VERIFIED";
  return {
    exercise,
    imageResults,
    hasValidSourceMapping,
    hasValidPositions,
    hasSingleHold,
    status,
  };
}

const rows = library.map((exercise) => createRow(exercise));

const duplicatePaths = [...imageOwners.entries()].filter(([, owners]) => owners.length > 1);
const duplicateNames = new Set(duplicatePaths.flatMap(([, owners]) => owners));
const sourceMappingNames = new Set(
  rows
    .filter((row) => row.imageResults.length > 0 && !row.hasValidSourceMapping)
    .map((row) => row.exercise.name),
);
for (const row of rows) {
  if (row.imageResults.some((image) => !image.valid)) {
    row.status = "BROKEN";
  } else if (duplicateNames.has(row.exercise.name) || sourceMappingNames.has(row.exercise.name)) {
    row.status = "INCORRECT MATCH";
  } else if (row.imageResults.length > 0 && !row.hasValidPositions) {
    row.status = "PARTIAL";
  }
}

function countStatus(status: AuditStatus): number {
  return rows.filter((row) => row.status === status).length;
}

const validCount = countStatus("VERIFIED");
const missingRows = rows.filter((row) => row.status === "MISSING");
const brokenCount = countStatus("BROKEN");
const incorrectCount = countStatus("INCORRECT MATCH");
const partialCount = countStatus("PARTIAL");
const pairedCount = rows.filter(
  (row) => row.hasValidPositions && row.imageResults.length === 2,
).length;
const singleCount = rows.filter((row) => row.hasSingleHold).length;

function markdownPath(imagePath: string): string {
  return `\`${imagePath}\``;
}

function imageCell(row: ReportRow): string {
  return row.imageResults.length === 0
    ? "—"
    : row.imageResults.map((image) => markdownPath(image.path)).join("<br>");
}

const tableRows = rows.map((row): string => {
  const startImage = row.imageResults.find((image) => image.position === "Start");
  const peakImage = row.imageResults.find((image) => image.position === "Peak");
  const holdImage = row.imageResults.find((image) => image.position === "Hold");
  const startCell =
    startImage === undefined
      ? holdImage === undefined
        ? "—"
        : "Single hold image"
      : markdownPath(startImage.path);
  const peakCell = peakImage === undefined ? "—" : markdownPath(peakImage.path);
  const category = `${row.exercise.group} · ${row.exercise.gear} · ${equipmentLabel(row.exercise)}`;
  return `| ${row.exercise.name} | ${category} | ${imageCell(row)} | ${startCell} | ${peakCell} | ${row.status} |`;
});

const missingList =
  missingRows.length === 0
    ? "None."
    : missingRows
        .map((row) => `- ${row.exercise.name} (${row.exercise.group} · ${row.exercise.gear})`)
        .join("\n");
const brokenList =
  brokenPaths.length === 0 ? "None." : brokenPaths.map((path) => `- \`${path}\``).join("\n");
const duplicateList =
  duplicatePaths.length === 0
    ? "None."
    : duplicatePaths.map(([path, owners]) => `- \`${path}\` → ${owners.join(", ")}`).join("\n");
const sourceMappingList =
  sourceMappingNames.size === 0
    ? "None."
    : [...sourceMappingNames].map((name) => `- ${name}`).join("\n");

const report = `# Exercise Image Coverage Audit

## Summary

- Unique exercises in the central FitPlan library: **${library.length}**
- Exercises with valid, complete illustrations: **${validCount}**
- Exercises missing an illustration: **${missingRows.length}**
- Exercises with broken image paths or invalid WebP files: **${brokenCount}**
- Exercises with suspicious duplicate image mappings: **${incorrectCount}**
- Exercises whose asset filenames do not match their RepDB IDs: **${sourceMappingNames.size}**
- Exercises with incomplete Start/Peak image pairs: **${partialCount}**
- Exercises with both Start and Peak illustrations: **${pairedCount}**
- Exercises with one Hold illustration: **${singleCount}**
- Broken image paths/files detected: **${brokenPaths.length}**
- Duplicate image paths detected: **${duplicatePaths.length}**

## Exercises still needing illustrations

${missingList}

## Broken paths and files

${brokenList}

## Suspicious duplicate mappings

${duplicateList}

## RepDB ID and asset filename mismatches

${sourceMappingList}

## Verification notes

- The audit iterates the complete exported \`library\`, which is the source catalog used by all workout splits and variations.
- Each assigned path must be under \`public/assets/exercises/\`, exist locally, and contain a complete RIFF/WebP file.
- Each paired illustration must have exactly one Start and one Peak position. A single Hold illustration is accepted as a one-image exercise.
- Duplicate paths across exercises are flagged as suspicious rather than silently accepted.
- Each mapped asset filename must match its exercise's RepDB ID and position. The script also validates file integrity, image positions, and duplicate reuse; it cannot infer exercise semantics from pixels.

Run \`npm run audit:exercise-images\` to regenerate this report and print the summary. Known missing illustrations are reported without being replaced by unrelated images.

## Complete exercise table

| Exercise | Category | Image Path | Start Image | Peak Image | Status |
| --- | --- | --- | --- | --- | --- |
${tableRows.join("\n")}
`;

const prettierOptions = await resolveConfig(reportPath);
const formattedReport = await format(report, {
  ...prettierOptions,
  filepath: reportPath,
});
writeFileSync(reportPath, formattedReport, "utf8");
process.stdout.write(
  [
    `Exercise image audit: ${library.length} unique exercises`,
    `VERIFIED: ${validCount}; MISSING: ${missingRows.length}; BROKEN: ${brokenCount}; INCORRECT MATCH: ${incorrectCount}; PARTIAL: ${partialCount}`,
    `Start + Peak: ${pairedCount}; single Hold image: ${singleCount}`,
    `Broken paths/files: ${brokenPaths.length}; duplicate paths: ${duplicatePaths.length}`,
    `RepDB ID/filename mismatches: ${sourceMappingNames.size}`,
    `Exercises needing illustrations: ${missingRows.map((row) => row.exercise.name).join(", ") || "none"}`,
    `Report written to ${relative(projectRoot, reportPath)}`,
  ].join("\n") + "\n",
);

if (missingRows.length > 0 || brokenCount > 0 || incorrectCount > 0 || partialCount > 0) {
  process.exitCode = 1;
}
