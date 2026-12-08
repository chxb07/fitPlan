import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { FitPlanUiIcon } from "@/components/fitplan/illustration-icon";
import { UiGlyph } from "@/components/fitplan/ui-glyph";
import { preferenceSteps } from "@/lib/fitplan/preferences";
import { defaults, generatePlan } from "@/lib/fitplan/workouts";
import type { Preferences } from "@/lib/fitplan/workouts";
import { setPlan, useProgress } from "@/lib/fitplan/state";
import { restoreSavedLanguage } from "@/lib/i18n";
export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Build Your Workout Plan" },
      {
        name: "description",
        content:
          "Choose your training location, frequency, fitness goal, and equipment to build your personal FitPlan workout schedule.",
      },
      { property: "og:title", content: "Build Your Workout Plan" },
      {
        property: "og:description",
        content: "Your next routine starts here. Create a personalized plan in six simple steps.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Build,
});
function Build() {
  const { t } = useTranslation();
  const progress = useProgress();
  const [preferences, setPreferences] = useState<Preferences>(
    progress.plan?.preferences ?? defaults,
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [generating, setGenerating] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    restoreSavedLanguage();
  }, []);
  useEffect(() => {
    if (progress.plan !== null) {
      setPreferences(progress.plan.preferences);
    }
  }, [progress.plan]);
  useEffect(() => {
    const timeout = generating
      ? setTimeout(() => {
        setPlan(generatePlan(preferences));
        void navigate({ to: "/plan" });
      }, 1400)
      : null;
    return () => {
      if (timeout !== null) {
        clearTimeout(timeout);
      }
    };
  }, [generating, preferences, navigate]);
  const activeSteps = preferences.location === "Gym" ? preferenceSteps.slice(0, 5) : preferenceSteps;
  const step = activeSteps[stepIndex];
  if (generating) {
    return (
      <main className="page-width generation" aria-live="polite">
        <div className="generation-icon">
          <FitPlanUiIcon name="target" className="fitplan-illustration--generation" />
        </div>
        <span className="eyebrow text-primary">{t("build.generationEyebrow")}</span>
        <h1>{t("build.generationTitle")}</h1>
        <p>{t("build.generationText")}</p>
      </main>
    );
  }
  if (step === undefined) {
    return null;
  }
  const lastStep = stepIndex === activeSteps.length - 1;
  return (
    <main className="page-width workspace">
      <div className="wizard">
        <div
          className="wizard-progress"
          aria-label={t("build.eyebrow", { step: String(stepIndex + 1) })}
        >
          {activeSteps.map((item, index) => (
            <div
              className={`wizard-step ${index === stepIndex ? "current" : index < stepIndex ? "finished" : ""}`}
              key={item.shortKey}
              aria-current={index === stepIndex ? "step" : undefined}
            >
              <span>{index < stepIndex ? <UiGlyph name="check" /> : index + 1}</span>
              {t(item.shortKey)}
            </div>
          ))}
        </div>
        <div key={stepIndex} className="reveal">
          <div className="wizard-heading">
            <div className="eyebrow text-primary">
              {t("build.eyebrow", { step: String(stepIndex + 1) })}
            </div>
            <h1>{t(step.titleKey)}</h1>
            <p>{t(step.subtitleKey)}</p>
          </div>
          <div className="choice-grid" role="group" aria-label={t(step.titleKey)}>
            {step.choices.map((choice) => (
              <Button
                variant="ghost"
                className={`choice-card ${choice.selected(preferences) ? "selected" : ""}`}
                key={choice.key}
                aria-pressed={choice.selected(preferences)}
                onClick={() => {
                  setPreferences(choice.apply(preferences));
                }}
              >
                <span
                  className={`choice-icon ${choice.illustration === undefined ? "choice-icon--empty" : ""}`}
                >
                  {choice.illustration === undefined ? null : (
                    <FitPlanUiIcon
                      name={choice.illustration}
                      className="fitplan-illustration--choice"
                    />
                  )}
                </span>
                <span>
                  <span className="choice-title">
                    {t(choice.labelKey, choice.count === null ? {} : { count: choice.count })}
                  </span>
                  <span className="choice-description">
                    {t(choice.descriptionKey, choice.count === null ? {} : { count: choice.count })}
                  </span>
                </span>
                {choice.selected(preferences) ? (
                  <UiGlyph name="circle-check" className="choice-check" />
                ) : null}
              </Button>
            ))}
          </div>
        </div>
        {preferences.location === "Gym" && lastStep ? (
          <p className="notice">
            {t("build.gymNotice")}
          </p>
        ) : null}
        <div className="wizard-bottom">
          <Button
            variant="ghost"
            disabled={stepIndex === 0}
            onClick={() => {
              setStepIndex((index) => Math.max(0, index - 1));
            }}
          >
            <UiGlyph name="arrow-left" /> {t("common.back")}
          </Button>
          <Button
            className="main-cta"
            onClick={() => {
              if (lastStep) {
                setGenerating(true);
              } else {
                setStepIndex((index) => index + 1);
              }
            }}
          >
            {lastStep ? t("build.generate") : t("build.next")}
            <UiGlyph name={lastStep ? "arrow-up-right" : "arrow-right"} />
          </Button>
        </div>
        <p className="wizard-note">{t("build.privacy")}</p>
      </div>
    </main>
  );
}
