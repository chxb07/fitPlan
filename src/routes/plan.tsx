import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { FitPlanUiIcon } from "@/components/fitplan/illustration-icon";
import { UiGlyph } from "@/components/fitplan/ui-glyph";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PreferencesModal } from "@/components/fitplan/preferences-modal";
import { Session } from "@/components/fitplan/session";
import { downloadPlan } from "@/lib/fitplan/pdf";
import { equipmentLabel, generatePlan } from "@/lib/fitplan/workouts";
import type { Exercise, Prescription } from "@/lib/fitplan/workouts";
import { setPlan, setRemember, toggleCompleted, useProgress } from "@/lib/fitplan/state";
import { formatLocalizedNumber, getAppLanguage, restoreSavedLanguage } from "@/lib/i18n";
import {
  localizeExercise,
  localizeDigits,
  translateFitPlanValue,
  translateWorkoutDay,
  translateWorkoutSplit,
} from "@/lib/fitplan/localization";

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title: "Your Weekly Workout Plan" },
      {
        name: "description",
        content:
          "Your personalized weekly workout schedule. Track your exercises, time your workouts, and download your FitPlan PDF.",
      },
      { property: "og:title", content: "Your Weekly Workout Plan" },
      {
        property: "og:description",
        content:
          "Know what’s next. Follow your personal schedule, track each exercise, and own your progress.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function ExerciseIllustration({
  exercise,
  onOpen,
  large = false,
}: {
  exercise: Exercise;
  onOpen?: () => void;
  large?: boolean;
}): ReactElement {
  const { t } = useTranslation();
  const [unavailablePaths, setUnavailablePaths] = useState<ReadonlyArray<string>>([]);
  const images = exercise.images?.filter((image) => !unavailablePaths.includes(image.path)) ?? [];
  const content =
    images.length === 0 ? (
      <span className="exercise-image-placeholder">
        <span className="exercise-placeholder-kicker">{t("exercise.visualGuide")}</span>
        <strong>{exercise.name}</strong>
        <span className="exercise-placeholder-status">{t("exercise.noImage")}</span>
      </span>
    ) : (
      <span className={`exercise-image-pair ${images.length === 1 ? "single" : ""}`}>
        {images.map((image) => (
          <span className="exercise-image-frame" key={image.path}>
            <span className="exercise-image-label">
              {image.position === "Peak"
                ? t("exercise.peak")
                : image.position === "Hold"
                  ? t("exercise.holdPosition")
                  : t("exercise.start")}
            </span>
            <img
              src={image.path}
              alt={t(
                image.position === "Peak"
                  ? "exercise.peakImageAlt"
                  : image.position === "Hold"
                    ? "exercise.holdImageAlt"
                    : "exercise.startImageAlt",
                { name: exercise.name },
              )}
              onError={() => {
                setUnavailablePaths((paths) =>
                  paths.includes(image.path) ? paths : [...paths, image.path],
                );
              }}
            />
          </span>
        ))}
      </span>
    );
  if (onOpen === undefined) {
    return <div className={large ? "exercise-visual-large" : "exercise-visual"}>{content}</div>;
  }
  return (
    <button
      type="button"
      className={large ? "exercise-visual-large" : "exercise-visual"}
      aria-label={t("exercise.openGuide", { name: exercise.name })}
      onClick={onOpen}
    >
      {content}
    </button>
  );
}

function Dashboard() {
  const { t } = useTranslation();
  const language = getAppLanguage();
  const { plan, completed, remember, storageError } = useProgress();
  const [selectedDay, setSelectedDay] = useState(0);
  const [detail, setDetail] = useState<Prescription | null>(null);
  const [restTrigger, setRestTrigger] = useState(0);
  const [restSeconds, setRestSeconds] = useState(75);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState("");
  const [regenerateOpen, setRegenerateOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  useEffect(() => {
    restoreSavedLanguage();
  }, []);
  if (plan === null) {
    return (
      <main className="page-width empty-plan">
        <FitPlanUiIcon name="calendar" className="fitplan-illustration--empty" />
        <span className="eyebrow text-primary">{t("plan.emptyEyebrow")}</span>
        <h1>{t("plan.emptyTitle")}</h1>
        <p>{t("plan.emptyText")}</p>
        <Button asChild className="main-cta">
          <Link to="/build">
            {t("nav.cta")} <UiGlyph name="arrow-up-right" className="landing-direction-icon" />
          </Link>
        </Button>
      </main>
    );
  }
  const day = plan.days[selectedDay];
  if (day === undefined) {
    return null;
  }
  const dayCompleted = day.exercises.filter((item) =>
    completed.includes(`${day.name}-${item.exercise.id}`),
  ).length;
  const totalExercises = plan.days.reduce((sum, item) => sum + item.exercises.length, 0);
  const p = plan.preferences;
  const detailedExercise = detail?.exercise ?? null;
  const localizedDetail = detailedExercise === null
    ? null
    : localizeExercise(detailedExercise, language);
  const detailReps = detail === null
    ? ""
    : detail.reps.includes("sec")
      ? t("common.holdCount", {
        count: formatLocalizedNumber(Number(detail.reps.replace(" sec", "")), language),
      })
      : t("exercise.repsCount", { count: localizeDigits(detail.reps, language) });
  const exportPdf = async (): Promise<void> => {
    setDownloading(true);
    setNotice("");
    try {
      await downloadPlan(plan, language);
      setNotice(t("plan.downloadReady"));
    } catch {
      setNotice(t("plan.downloadError"));
    }
    setDownloading(false);
  };
  return (
    <main className="page-width workspace reveal">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow text-primary">{t("plan.titleEyebrow")}</span>
          <h1>{t("plan.title")}</h1>
          <p>{t("plan.subtitle")}</p>
        </div>
        <div className="dashboard-actions">
          <Button
            variant="outline"
            size="icon"
            title={t("plan.regenerate")}
            aria-label={t("plan.regenerate")}
            onClick={() => {
              setRegenerateOpen(true);
            }}
          >
            <UiGlyph name="rotate" />
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setPreferencesOpen(true);
            }}
          >
            {t("plan.edit")}
          </Button>
          <Button
            disabled={downloading}
            onClick={() => {
              void exportPdf();
            }}
          >
            <FitPlanUiIcon name="download" className="fitplan-illustration--action" />
            {downloading ? t("plan.preparing") : t("plan.download")}
          </Button>
        </div>
      </div>
      <div className="plan-summary">
        <span>
          <FitPlanUiIcon name="target" className="fitplan-illustration--summary" />
          {translateFitPlanValue(p.goal)}
        </span>
        <span>
          {translateFitPlanValue(p.level)}
        </span>
        <span>
          <FitPlanUiIcon name="calendar" className="fitplan-illustration--summary" />
          {t("plan.frequency", { count: formatLocalizedNumber(p.frequency, language) })}
        </span>
        <span>
          {translateFitPlanValue(p.location === "Gym" ? "Gym" : p.equipment)}
        </span>
        <span>
          <FitPlanUiIcon name="barChart" className="fitplan-illustration--summary" />
          {t("plan.completed", {
            completed: formatLocalizedNumber(completed.length, language),
            total: formatLocalizedNumber(totalExercises, language),
          })}
        </span>
      </div>
      <div className="calendar" role="group" aria-label={t("plan.schedule")}>
        {plan.days.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            className={`calendar-day ${selectedDay === index ? "active" : ""}`}
            aria-pressed={selectedDay === index}
            aria-label={
              `${translateWorkoutDay(item.name, language)}: ${translateWorkoutSplit(item.split)}`
            }
            onClick={() => {
              setSelectedDay(index);
              setRestTrigger(0);
            }}
          >
            <span className={item.exercises.length === 0 ? undefined : "calendar-day-number"}>
              {translateWorkoutDay(item.name, language)}
            </span>
            {item.exercises.length === 0 ? (
              <span className="calendar-rest-label">{t("plan.recoveryTitle")}</span>
            ) : null}
            {item.exercises.length > 0 ? (
              <>
                <strong>{translateWorkoutSplit(item.split)}</strong>
                <small>
                  {`${formatLocalizedNumber(item.duration, language)} ${t("common.minutes")}`}
                </small>
              </>
            ) : null}
          </Button>
        ))}
      </div>
      <div className="dashboard-grid">
        <section>
          <div className="workout-heading">
            <div>
              <span className="eyebrow text-primary">{translateWorkoutDay(day.name, language)}</span>
              {day.exercises.length > 0 ? <h2>{translateWorkoutSplit(day.split)}</h2> : null}
            </div>
            {day.duration > 0 ? (
              <span>
                <FitPlanUiIcon
                  name="clock"
                  className="fitplan-illustration--duration"
                />
                {t("plan.duration", { count: formatLocalizedNumber(day.duration, language) })}
              </span>
            ) : null}
          </div>
          {day.exercises.length === 0 ? (
            <div className="rest-day">
              <FitPlanUiIcon name="rest" className="rest-day-icon" />
              <h2>{t("plan.recoveryTitle")}</h2>
              <p>{t("plan.recoveryText")}</p>
            </div>
          ) : (
            <div className="exercise-list">
              {day.exercises.map((item, index) => {
                const id = `${day.name}-${item.exercise.id}`;
                const done = completed.includes(id);
                const exercise = localizeExercise(item.exercise, language);
                const repDisplay = item.reps.includes("sec")
                  ? t("common.holdCount", {
                    count: formatLocalizedNumber(Number(item.reps.replace(" sec", "")), language),
                  })
                  : t("exercise.repsCount", { count: localizeDigits(item.reps, language) });
                return (
                  <article className={`exercise-card ${done ? "done" : ""}`} key={id}>
                    <span className="exercise-number">{String(index + 1).padStart(2, "0")}</span>
                    <ExerciseIllustration
                      exercise={exercise}
                      onOpen={() => {
                        setDetail(item);
                      }}
                    />
                    <div className="exercise-main">
                      <h3 className="exercise-name">{exercise.name}</h3>
                      <p className="exercise-muscles">
                        {exercise.muscles}
                      </p>
                      <div className="exercise-prescription">
                        <span>
                          <strong>
                            {t("exercise.setCount", {
                              count: formatLocalizedNumber(item.sets, language),
                            })}
                          </strong>
                        </span>
                        <span>
                          <strong>{repDisplay}</strong>
                        </span>
                        <span>
                          <strong>
                            {t("exercise.restCount", {
                              count: formatLocalizedNumber(item.rest, language),
                            })}
                          </strong>
                        </span>
                      </div>
                    </div>
                    <div className="exercise-tools">
                      <Button
                        variant="ghost"
                        size="icon"
                        title={t("exercise.details")}
                        aria-label={t("exercise.detailsFor", { name: exercise.name })}
                        onClick={() => {
                          setDetail(item);
                        }}
                      >
                        <UiGlyph name="info" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="completion-button"
                        title={
                          done
                            ? t("exercise.markUndone", { name: exercise.name })
                            : t("exercise.markDone", { name: exercise.name })
                        }
                        aria-label={
                          done
                            ? t("exercise.markUndone", { name: exercise.name })
                            : t("exercise.markDone", { name: exercise.name })
                        }
                        aria-pressed={done}
                        onClick={() => {
                          toggleCompleted(id);
                          if (!done) {
                            setRestSeconds(item.rest);
                            setRestTrigger((value) => value + 1);
                          }
                        }}
                      >
                        <UiGlyph name={done ? "check" : "circle-check"} />
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          <p className="notice">{t("plan.warmup")}</p>
        </section>
        <div>
          {day.exercises.length > 0 ? (
            <Session
              key={`${String(selectedDay)}-${String(plan.variation)}`}
              completed={dayCompleted}
              total={day.exercises.length}
              rest={restSeconds}
              restTrigger={restTrigger}
            />
          ) : null}
          <label className="save-option">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => {
                setRemember(event.target.checked);
              }}
            />
            <span>{t("plan.saveProgress")}</span>
          </label>
          {storageError ? (
            <p role="status" className="notice">
              {t("plan.storageError")}
            </p>
          ) : null}
        </div>
      </div>
      {notice.length > 0 ? (
        <p role="status" className="notice">
          {notice}
        </p>
      ) : null}
      <Dialog
        open={detail !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDetail(null);
          }
        }}
      >
        <DialogContent className="detail-content exercise-detail-content">
          <div className="exercise-detail-header">
            <span className="eyebrow text-primary">{t("exercise.modalEyebrow")}</span>
            <DialogTitle>
              {localizedDetail === null ? t("exercise.details") : localizedDetail.name}
            </DialogTitle>
          </div>
          <div className="exercise-detail-scroll">
            <DialogDescription>
              {t("exercise.description")}
            </DialogDescription>
            {localizedDetail === null ? null : <ExerciseIllustration exercise={localizedDetail} large />}
            <dl className="exercise-detail-meta">
              <div>
                <dt>{t("exercise.targetMuscles")}</dt>
                <dd className="exercise-target-muscles">
                  {localizedDetail?.muscles}
                </dd>
              </div>
              <div>
                <dt>{t("exercise.equipment")}</dt>
                <dd>
                  {detailedExercise === null
                    ? null
                    : translateFitPlanValue(equipmentLabel(detailedExercise))}
                </dd>
              </div>
            </dl>
            <dl className="exercise-detail-meta exercise-detail-prescription">
              <div>
                <dt>{t("common.sets")}</dt>
                <dd>{detail === null ? null : formatLocalizedNumber(detail.sets, language)}</dd>
              </div>
              <div>
                <dt>{t("common.reps")}</dt>
                <dd>{detailReps}</dd>
              </div>
              <div>
                <dt>{t("common.rest")}</dt>
                <dd>{detail === null ? null : t("exercise.restCount", {
                  count: formatLocalizedNumber(detail.rest, language),
                })}</dd>
              </div>
            </dl>
            <h4>{t("exercise.instructions")}</h4>
            <p>{localizedDetail?.instructions}</p>
            <h4>{t("exercise.tipTitle")}</h4>
            <p>{t("exercise.tipText")}</p>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={regenerateOpen} onOpenChange={setRegenerateOpen}>
        <DialogContent className="detail-content">
          <DialogTitle>{t("plan.freshTitle")}</DialogTitle>
          <DialogDescription>{t("plan.freshText")}</DialogDescription>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setRegenerateOpen(false);
              }}
            >
              {t("plan.keepPlan")}
            </Button>
            <Button
              onClick={() => {
                setPlan(generatePlan(p, plan.variation + 1));
                setRestTrigger(0);
                setRegenerateOpen(false);
                setNotice(t("plan.regenerated"));
              }}
            >
              {t("plan.regenerateConfirm")} <UiGlyph name="rotate" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <PreferencesModal
        open={preferencesOpen}
        onOpenChange={setPreferencesOpen}
        savedPreferences={p}
        variation={plan.variation}
        onSaved={(message) => {
          setRestTrigger(0);
          setNotice(message);
        }}
      />
    </main>
  );
}
