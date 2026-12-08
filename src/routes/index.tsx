import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { FitPlanUiIcon } from "@/components/fitplan/illustration-icon";
import { UiGlyph } from "@/components/fitplan/ui-glyph";
import heroIllustration from "@/assets/fitplan-hero-3d.jpg";
import { restoreSavedLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FitPlan - Build Your Routine" },
      { name: "description", content: "Create a free personalized weekly workout plan around your goals, experience, and schedule. No sign-up needed." },
      { property: "og:title", content: "FitPlan" },
      { property: "og:description", content: "Your goals, your schedule, your weekly workout plan. Build your FitPlan for free." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useTranslation();
  useEffect(() => {
    restoreSavedLanguage();
  }, []);
  return (
    <main className="landing-page">
      <section className="landing-hero">
        <img
          src={heroIllustration}
          alt={t("home.photoLabel")}
          className="landing-hero-image"
          width={1024}
          height={576}
          fetchPriority="high"
        />
        <div className="landing-hero-shade" />
        <div className="page-width landing-hero-inner">
          <div className="landing-copy">
            <span className="eyebrow landing-eyebrow">
              <span className="status-dot" />
              {t("home.eyebrow")}
            </span>
            <h1>
              <span>{t("home.headlineOne")}</span>
              <em>{t("home.headlineTwo")}</em>
            </h1>
            <p>{t("home.description")}</p>

            <div className="landing-actions">
              <Button asChild size="lg" className="landing-primary">
                <Link to="/build">
                  {t("home.cta")} <UiGlyph name="arrow-up-right" className="landing-direction-icon" />
                </Link>
              </Button>
              <Button asChild variant="ghost" className="landing-secondary">
                <Link to="/plan">
                  {t("home.viewPlan")} <UiGlyph name="arrow-right" className="landing-direction-icon" />
                </Link>
              </Button>
            </div>
            <div className="landing-assurances">
              <span><UiGlyph name="check" /> {t("home.assuranceOne")}</span>
              <span><UiGlyph name="check" /> {t("home.assuranceTwo")}</span>
              <span><UiGlyph name="check" /> {t("home.assuranceThree")}</span>
            </div>
          </div>
          <aside className="landing-photo-note">
            <span className="landing-photo-icon">
              <FitPlanUiIcon
                name="target"
                className="fitplan-illustration--photo-note"
              />
            </span>
            <span>
              <strong>{t("home.photoLabel")}</strong>
              <small>{t("home.photoNote")}</small>
            </span>
          </aside>
        </div>
      </section>
    </main>
  );
}
