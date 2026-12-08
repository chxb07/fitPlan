import { useEffect, useId, useRef, useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { useTranslation } from "react-i18next";
import { FitPlanUiIcon } from "@/components/fitplan/illustration-icon";
import { UiGlyph } from "@/components/fitplan/ui-glyph";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { preferenceSteps } from "@/lib/fitplan/preferences";
import { replacePlanKeepingMatchingProgress, updatePreferences } from "@/lib/fitplan/state";
import {
  generatePlan,
  preferencesRequirePlanRegeneration,
  preferencesSchema,
} from "@/lib/fitplan/workouts";
import type { Preferences } from "@/lib/fitplan/workouts";

interface PreferencesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  savedPreferences: Preferences;
  variation: number;
  onSaved: (message: string) => void;
}

function hasPreferenceChanges(current: Preferences, next: Preferences): boolean {
  return (
    current.gender !== next.gender ||
    current.location !== next.location ||
    current.frequency !== next.frequency ||
    current.goal !== next.goal ||
    current.level !== next.level ||
    current.equipment !== next.equipment
  );
}

export function PreferencesModal({
  open,
  onOpenChange,
  savedPreferences,
  variation,
  onSaved,
}: PreferencesModalProps): ReactElement {
  const { t } = useTranslation();
  const baseId = useId();
  const confirmButtonRef = useRef<HTMLButtonElement | null>(null);
  const [draft, setDraft] = useState<Preferences>(savedPreferences);
  const [confirmingRegeneration, setConfirmingRegeneration] = useState(false);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (open) {
      setDraft(savedPreferences);
      setConfirmingRegeneration(false);
      setValidationError("");
    }
  }, [open, savedPreferences]);

  useEffect(() => {
    if (confirmingRegeneration && confirmButtonRef.current !== null) {
      confirmButtonRef.current.focus();
    }
  }, [confirmingRegeneration]);

  const activeSteps = draft.location === "Gym" ? preferenceSteps.slice(0, 5) : preferenceSteps;
  const requiresRegeneration = preferencesRequirePlanRegeneration(savedPreferences, draft);

  const handleSaveSubmit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const parsed = preferencesSchema.safeParse(draft);
    if (!parsed.success) {
      setValidationError(t("preferencesModal.validationError"));
      return;
    }
    if (!hasPreferenceChanges(savedPreferences, parsed.data)) {
      onOpenChange(false);
      return;
    }
    if (preferencesRequirePlanRegeneration(savedPreferences, parsed.data)) {
      setConfirmingRegeneration(true);
      return;
    }
    updatePreferences(parsed.data);
    onSaved(t("preferencesModal.savedNotice"));
    onOpenChange(false);
  };

  const handleConfirmRegeneration = (): void => {
    const parsed = preferencesSchema.safeParse(draft);
    if (!parsed.success) {
      setValidationError(t("preferencesModal.validationError"));
      setConfirmingRegeneration(false);
      return;
    }
    replacePlanKeepingMatchingProgress(generatePlan(parsed.data, variation));
    onSaved(t("preferencesModal.updatedNotice"));
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`detail-content preferences-modal-content ${confirmingRegeneration ? "preferences-modal-confirm" : ""}`}
      >
        {confirmingRegeneration ? (
          <div className="preferences-modal-confirm-body">
            <div className="preferences-modal-header">
              <span className="eyebrow text-primary">{t("preferencesModal.eyebrow")}</span>
              <DialogTitle>{t("preferencesModal.confirmTitle")}</DialogTitle>
              <DialogDescription>{t("preferencesModal.confirmText")}</DialogDescription>
            </div>
            <DialogFooter className="preferences-modal-footer">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setConfirmingRegeneration(false);
                }}
              >
                {t("preferencesModal.confirmBack")}
              </Button>
              <Button
                ref={confirmButtonRef}
                type="button"
                className="main-cta"
                onClick={handleConfirmRegeneration}
              >
                {t("preferencesModal.confirmReplace")} <UiGlyph name="rotate" />
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <form className="preferences-modal-form" onSubmit={handleSaveSubmit}>
            <div className="preferences-modal-header">
              <span className="eyebrow text-primary">{t("preferencesModal.eyebrow")}</span>
              <DialogTitle>{t("preferencesModal.title")}</DialogTitle>
              <DialogDescription>{t("preferencesModal.description")}</DialogDescription>
            </div>

            <div className="preferences-modal-scroll">
              {activeSteps.map((step) => {
                const headingId = `${baseId}-${step.field}`;
                return (
                  <section className="preferences-modal-section" key={step.field}>
                    <h3 id={headingId} className="preferences-modal-section-title">
                      {t(step.shortKey)}
                    </h3>
                    <div
                      className="preferences-modal-grid"
                      role="group"
                      aria-labelledby={headingId}
                    >
                      {step.choices.map((choice) => {
                        const selected = choice.selected(draft);
                        return (
                          <Button
                            key={choice.key}
                            type="button"
                            variant="ghost"
                            aria-pressed={selected}
                            className={`preferences-modal-choice ${selected ? "selected" : ""}`}
                            onClick={() => {
                              setValidationError("");
                              setDraft(choice.apply(draft));
                            }}
                          >
                            {choice.illustration === undefined ? null : (
                              <span className="preferences-modal-choice-icon">
                                <FitPlanUiIcon
                                  name={choice.illustration}
                                  className="fitplan-illustration--modal-choice"
                                />
                              </span>
                            )}
                            <span className="preferences-modal-choice-label">
                              {t(
                                choice.labelKey,
                                choice.count === null ? {} : { count: choice.count },
                              )}
                            </span>
                            {selected ? (
                              <UiGlyph name="circle-check" className="preferences-modal-check" />
                            ) : null}
                          </Button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {draft.location === "Gym" ? (
                <p className="notice preferences-modal-notice">{t("build.gymNotice")}</p>
              ) : null}

              {requiresRegeneration ? (
                <p className="notice preferences-modal-notice" role="status">
                  {t("preferencesModal.regenNotice")}
                </p>
              ) : null}

              {validationError.length > 0 ? (
                <p className="notice preferences-modal-error" role="alert">
                  {validationError}
                </p>
              ) : null}
            </div>

            <DialogFooter className="preferences-modal-footer">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onOpenChange(false);
                }}
              >
                {t("preferencesModal.cancel")}
              </Button>
              <Button type="submit" className="main-cta">
                {t("preferencesModal.save")}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
