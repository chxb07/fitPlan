import type { jsPDF } from "jspdf";
import i18n, { formatLocalizedNumber } from "@/lib/i18n";
import type { AppLanguage } from "@/lib/i18n";
import {
  localizeDigits,
  localizeExercise,
  translateFitPlanValue,
  translateWorkoutDay,
  translateWorkoutSplit,
} from "./localization";
import { equipmentLabel } from "./workouts";
import type { Plan } from "./workouts";

async function illustrationAsPng(imagePath: string): Promise<string | null> {
  try {
    const response = await fetch(imagePath);
    if (!response.ok) {
      return null;
    }
    const objectUrl = URL.createObjectURL(await response.blob());
    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();
        element.addEventListener(
          "load",
          () => {
            resolve(element);
          },
          { once: true },
        );
        element.addEventListener(
          "error",
          () => {
            reject(new Error("Exercise illustration could not be loaded"));
          },
          { once: true },
        );
        element.src = objectUrl;
      });
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (context === null) {
        return null;
      }
      context.drawImage(image, 0, 0);
      return canvas.toDataURL("image/png");
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return null;
  }
}

async function registerArabicFonts(doc: jsPDF): Promise<void> {
  const fontFiles = [
    { path: "/assets/fonts/IBMPlexSansArabic-Regular.ttf", name: "IBMPlexSansArabic-Regular.ttf" },
    { path: "/assets/fonts/IBMPlexSansArabic-Bold.ttf", name: "IBMPlexSansArabic-Bold.ttf" },
  ];
  const fontData = await Promise.all(
    fontFiles.map(async (font) => {
      const response = await fetch(font.path);
      if (!response.ok) {
        throw new Error(`Arabic PDF font could not be loaded: ${font.path}`);
      }
      const bytes = new Uint8Array(await response.arrayBuffer());
      const binary = Array.from(bytes, (byte) => String.fromCodePoint(byte)).join("");
      return { name: font.name, data: btoa(binary) };
    }),
  );
  const regular = fontData[0];
  const bold = fontData[1];
  if (regular === undefined || bold === undefined) {
    throw new Error("Arabic PDF font files are incomplete");
  }
  doc.addFileToVFS(regular.name, regular.data);
  doc.addFont(regular.name, "IBMPlexSansArabic", "normal");
  doc.addFileToVFS(bold.name, bold.data);
  doc.addFont(bold.name, "IBMPlexSansArabic", "bold");
}

export async function downloadPlan(plan: Plan, language: AppLanguage): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ compress: true });
  const rightToLeft = language === "ar";
  const textX = rightToLeft ? 190 : 20;
  const font = rightToLeft ? "IBMPlexSansArabic" : "helvetica";
  const t = i18n.getFixedT(language);
  if (rightToLeft) {
    await registerArabicFonts(doc);
    doc.setR2L(true);
  }
  let y = 22;
  const setFont = (bold = false): void => {
    doc.setFont(font, bold ? "bold" : "normal");
  };
  const writeText = (text: string | Array<string>, x: number, yPosition: number): void => {
    if (rightToLeft) {
      doc.text(text, x, yPosition, { align: "right" });
    } else {
      doc.text(text, x, yPosition, { align: "left" });
    }
  };
  const line = (text: string, size = 11, bold = false): void => {
    setFont(bold);
    doc.setFontSize(size);
    const raw: unknown = doc.splitTextToSize(
      text.replaceAll("–", "-").replaceAll("—", "-").replaceAll("·", "/"),
      170,
    );
    const lines = Array.isArray(raw) ? raw.map(String) : [String(raw)];
    if (y + lines.length * 6 > 277) {
      doc.addPage();
      y = 22;
    }
    writeText(lines, textX, y);
    y += lines.length * 6 + 3;
  };
  const pageBreakIfNeeded = (height: number): void => {
    if (y + height > 270) {
      doc.addPage();
      y = 22;
    }
  };

  doc.setFillColor(37, 99, 235);
  doc.roundedRect(20, y - 10, 170, 35, 3, 3, "F");
  doc.setTextColor(255, 255, 255);
  line("FitPlan", 19, true);
  line(t("pdf.title"), 13, true);
  line(t("pdf.subtitle"), 9);
  doc.setTextColor(23, 36, 59);
  y += 3;
  line(
    `${translateFitPlanValue(plan.preferences.goal)} / ${translateFitPlanValue(plan.preferences.level)} / ${t("pdf.trainingDays", {
      count: formatLocalizedNumber(plan.preferences.frequency, language),
    })}`,
    10,
  );
  line(
    `${translateFitPlanValue(plan.preferences.location)} / ${translateFitPlanValue(
      plan.preferences.location === "Gym"
        ? "Gym"
        : plan.preferences.equipment,
    )}`,
    10,
  );
  y += 3;

  const imagePaths = new Set(
    plan.days.flatMap((day) =>
      day.exercises.flatMap((item) => item.exercise.images?.map((image) => image.path) ?? []),
    ),
  );
  const imageEntries = await Promise.all(
    [...imagePaths].map(async (path) => ({
      path,
      data: await illustrationAsPng(path),
    })),
  );
  const imagesByPath = new Map<string, string | null>();
  for (const entry of imageEntries) {
    imagesByPath.set(entry.path, entry.data);
  }

  for (const day of plan.days) {
    pageBreakIfNeeded(18);
    const dayTitle =
      day.exercises.length === 0
        ? t("pdf.restDay")
        : `${translateWorkoutDay(day.name, language)} · ${translateWorkoutSplit(day.split)}`;
    doc.setFillColor(37, 99, 235);
    doc.roundedRect(20, y - 5, 170, 12, 2, 2, "F");
    doc.setTextColor(255, 255, 255);
    setFont(true);
    doc.setFontSize(11);
    writeText(dayTitle, textX, y + 3);
    doc.setTextColor(23, 36, 59);
    y += 14;
    if (day.exercises.length === 0) {
      line(t("pdf.recovery"), 10);
      continue;
    }
    line(
      t("pdf.duration", {
        count: formatLocalizedNumber(day.duration, language),
      }),
      9,
    );
    for (const item of day.exercises) {
      const images =
        item.exercise.images?.flatMap((image) => {
          const data = imagesByPath.get(image.path);
          return data === null || data === undefined ? [] : [{ data }];
        }) ?? [];
      const localizedExercise = localizeExercise(item.exercise, language);
      const reps = item.reps.includes("sec")
        ? t("common.holdCount", {
            count: formatLocalizedNumber(Number(item.reps.replace(" sec", "")), language),
          })
        : t("exercise.repsCount", { count: localizeDigits(item.reps, language) });
      const text = `${localizedExercise.name} · ${t("exercise.setCount", {
        count: formatLocalizedNumber(item.sets, language),
      })} · ${reps} · ${translateFitPlanValue(equipmentLabel(item.exercise))} · ${t("exercise.restCount", {
        count: formatLocalizedNumber(item.rest, language),
      })}`;
      const imageWidth = images.length * 18;
      const textWidth = 170 - imageWidth - (images.length > 0 ? 5 : 0);
      const raw: unknown = doc.splitTextToSize(
        text.replaceAll("–", "-").replaceAll("·", "/"),
        textWidth,
      );
      const lines = Array.isArray(raw) ? raw.map(String) : [String(raw)];
      const rowHeight = Math.max(19, lines.length * 6 + 8);
      pageBreakIfNeeded(rowHeight);
      for (const [imageIndex, image] of images.entries()) {
        const imageX = rightToLeft ? 190 - (imageIndex + 1) * 18 : 20 + imageIndex * 18;
        doc.addImage(image.data, "PNG", imageX, y, 15, 15);
      }
      const exerciseTextX = rightToLeft ? textX - imageWidth - 5 : 20 + imageWidth + 5;
      setFont();
      doc.setFontSize(9);
      writeText(lines, exerciseTextX, y + 5);
      doc.setDrawColor(226, 234, 245);
      doc.line(20, y + rowHeight - 2, 190, y + rowHeight - 2);
      y += rowHeight;
    }
    y += 4;
  }

  y += 4;
  line(t("pdf.safety"), 8);
  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    setFont();
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    const footer = `${t("pdf.footer")} · ${formatLocalizedNumber(page, language)} / ${formatLocalizedNumber(pages, language)}`;
    writeText(footer, textX, 290);
  }
  doc.save("FitPlan-weekly-workout.pdf");
}
