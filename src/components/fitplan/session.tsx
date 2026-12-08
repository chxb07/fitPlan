import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { FitPlanUiIcon } from "@/components/fitplan/illustration-icon";
import { UiGlyph } from "@/components/fitplan/ui-glyph";
import { formatTime } from "@/lib/fitplan/workouts";
import { localizeDigits } from "@/lib/fitplan/localization";
import { getAppLanguage } from "@/lib/i18n";
interface SessionProps {
  completed: number;
  total: number;
  rest: number;
  restTrigger: number;
}
export function Session({ completed, total, rest, restTrigger }: SessionProps): ReactElement {
  const { t } = useTranslation();
  const language = getAppLanguage();
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    const interval = running
      ? setInterval(() => {
          setElapsed((value) => value + 1);
        }, 1000)
      : null;
    return () => {
      if (interval !== null) {
        clearInterval(interval);
      }
    };
  }, [running]);
  useEffect(() => {
    if (restTrigger > 0) {
      setRemaining(rest);
    }
  }, [restTrigger, rest]);
  useEffect(() => {
    const timeout =
      remaining === 0
        ? null
        : setTimeout(() => {
            setRemaining((value) => Math.max(0, value - 1));
          }, 1000);
    return () => {
      if (timeout !== null) {
        clearTimeout(timeout);
      }
    };
  }, [remaining]);
  return (
    <aside className="session-panel">
      <span className="eyebrow text-primary">{t("session.eyebrow")}</span>
      <h3>{t("session.title")}</h3>
      <div className="session-clock" aria-label={t("session.timer")}>
        {localizeDigits(formatTime(elapsed), language)}
      </div>
      <div className="session-status" aria-live="polite">
        {running
          ? t("session.working")
          : started
            ? t("session.paused")
            : t("session.ready")}
      </div>
      <Button
        className="session-start"
        onClick={() => {
          setRunning(!running);
          setStarted(true);
        }}
      >
        <UiGlyph name={running ? "pause" : "play"} />
        {running ? t("session.pause") : started ? t("session.resume") : t("session.start")}
      </Button>
      {started ? (
        <div className="session-controls">
          <Button
            variant="ghost"
            size="icon"
            title={t("session.reset")}
            aria-label={t("session.reset")}
            onClick={() => {
              setElapsed(0);
              setRunning(false);
              setStarted(false);
              setRemaining(0);
            }}
          >
            <UiGlyph name="rotate" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setRunning(false);
              setStarted(false);
              setRemaining(0);
            }}
          >
            {t("session.end")}
          </Button>
        </div>
      ) : null}
      <div className="rest-timer">
        <div>
          <span className="tiny-label">{t("session.restTimer")}</span>
          <strong aria-label={t("session.restTimer")}>
            {localizeDigits(formatTime(remaining), language)}
          </strong>
        </div>
        <Button
          variant="outline"
          size="icon"
          title={
            remaining > 0
              ? t("session.skipRest")
              : t("session.startRest", { count: localizeDigits(String(rest), language) })
          }
          aria-label={
            remaining > 0
              ? t("session.skipRest")
              : t("session.startRest", { count: localizeDigits(String(rest), language) })
          }
          onClick={() => {
            setRemaining(remaining > 0 ? 0 : rest);
          }}
        >
          {remaining > 0 ? (
            <UiGlyph name="close" />
          ) : (
            <FitPlanUiIcon
              name="clock"
              className="fitplan-illustration--timer-control"
            />
          )}
        </Button>
      </div>
      <div className="progress-section">
        <div className="progress-label">
          <span>{t("session.progress")}</span>
          <span>
            {localizeDigits(String(completed), language)} / {localizeDigits(String(total), language)}
          </span>
        </div>
        <progress max={Math.max(1, total)} value={completed} aria-label={t("session.completed")} />
      </div>
    </aside>
  );
}
