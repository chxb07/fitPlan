import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import type { ReactElement } from "react";
import { FitPlanUiIcon } from "@/components/fitplan/illustration-icon";
import { UiGlyph } from "@/components/fitplan/ui-glyph";
import i18n, { isAppLanguage, selectAppLanguage } from "@/lib/i18n";
import { initTheme, saveTheme } from "@/lib/theme";
import type { Theme } from "@/lib/theme";

export function Header(): ReactElement {
  const [dark, setDark] = useState<Theme>(() => (initTheme() === 'dark' ? 'dark' : 'light'));
  const [languageNotice, setLanguageNotice] = useState("");
  const { t } = useTranslation();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark === 'dark');
  }, [dark]);

  const handleThemeToggle = (): void => {
    setDark((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      saveTheme(next);
      return next;
    });
  };

  const handleLanguageChange = (value: string): void => {
    if (isAppLanguage(value)) {
      void selectAppLanguage(value).then((saved) => {
        setLanguageNotice(i18n.t(saved ? "nav.languageSaved" : "nav.languageSaveError"));
        return saved;
      });
    }
  };

  const currentLanguage = i18n.resolvedLanguage ?? i18n.language;
  const language = isAppLanguage(currentLanguage) ? currentLanguage : "en";

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <Link to="/" className="brand" aria-label="FitPlan home">
          <img
            className="brand-symbol"
            src="/assets/fitplan-brand-mark.png"
            alt=""
            aria-hidden="true"
            width={512}
            height={512}
          />
          <span>
            Fit<span className="text-primary">Plan</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            to="/"
            className="nav-item"
            activeProps={{ className: "nav-item nav-active" }}
            activeOptions={{ exact: true }}
          >
            <FitPlanUiIcon name="homeOverview" className="fitplan-illustration--navigation" />
            {t("nav.overview")}
          </Link>
          <Link
            to="/build"
            className="nav-item"
            activeProps={{ className: "nav-item nav-active" }}
          >
            <FitPlanUiIcon name="pencil" className="fitplan-illustration--navigation" />
            {t("nav.build")}
          </Link>
          <Link
            to="/plan"
            className="nav-item"
            activeProps={{ className: "nav-item nav-active" }}
          >
            <FitPlanUiIcon name="calendar" className="fitplan-illustration--navigation" />
            {t("nav.plan")}
          </Link>
        </nav>
        <div className="header-actions">
          <label className="sr-only" htmlFor="fitplan-language">
            {t("common.language")}
          </label>
          <span className="language-control">
            <select
              id="fitplan-language"
              className="language-select"
              value={language}
              onChange={(event) => {
                handleLanguageChange(event.currentTarget.value);
              }}
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
            </select>
          </span>
          <Button
            variant="outline"
            size="icon"
            className="theme-toggle"
            aria-label={dark === 'dark' ? t("nav.light") : t("nav.dark")}
            title={dark === 'dark' ? t("nav.light") : t("nav.dark")}
            aria-pressed={dark === 'dark'}
            onClick={handleThemeToggle}
          >
            <UiGlyph name={dark === 'dark' ? "sun" : "moon"} />
          </Button>
          <Button asChild className="header-cta">
            <Link to="/build">
              {t("nav.cta")} <UiGlyph name="arrow-up-right" />
            </Link>
          </Button>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {languageNotice}
        </span>
      </div>
      <nav className="mobile-nav page-width" aria-label="Main navigation">
        <Link
          to="/"
          className="nav-item"
          activeProps={{ className: "nav-item nav-active" }}
          activeOptions={{ exact: true }}
        >
          <FitPlanUiIcon name="homeOverview" className="fitplan-illustration--navigation" />
          {t("nav.overview")}
        </Link>
        <Link
          to="/build"
          className="nav-item"
          activeProps={{ className: "nav-item nav-active" }}
        >
          <FitPlanUiIcon name="pencil" className="fitplan-illustration--navigation" />
          {t("nav.build")}
        </Link>
        <Link
          to="/plan"
          className="nav-item"
          activeProps={{ className: "nav-item nav-active" }}
        >
          <FitPlanUiIcon name="calendar" className="fitplan-illustration--navigation" />
          {t("nav.plan")}
        </Link>
      </nav>
    </header>
  );
}

export function Footer(): ReactElement {
  const { t } = useTranslation();
  return (
    <footer className="site-footer page-width">
      <Link to="/" className="brand footer-brand">
        <img
          className="brand-symbol"
          src="/assets/fitplan-brand-mark.png"
          alt=""
          aria-hidden="true"
          width={512}
          height={512}
        />
        <span>
          Fit<span className="text-primary">Plan</span>
        </span>
      </Link>
      <span>{t("footer.tagline")}</span>
      <span>
        {t("footer.credits")}{" "}
        <a href="https://repdb.co" rel="nofollow">
          RepDB (repdb.co)
        </a>
      </span>
      <span>© 2026 FitPlan</span>
    </footer>
  );
}
