## Linting

The `lint` script runs ESLint, then Oxlint with the strict rule set in `tools/oxlint/strict.ts`, which `oxlint.config.ts` loads. Run it after changing code and fix each finding in the code: do not disable a rule, add an ignore, or add a cast to make it pass. The set is stricter than a usual React setup: no `as` casts, `any` or `console`; named imports, not `import * as`; return types on exports; braces on every `if`; explicit conditions (`value !== null`, not `value`). Some rules read types, so fix type errors first. `oxlint.config.ts` turns off the rules the starter files and `src/components/ui/` break as shipped: add nothing to those lists. Both tools skip companion apps (`expo/`, `mobile/`, `desktop/`) and agent tooling folders. The script reports ESLint errors only; formatting is a warning, which `bunx eslint .` shows and `bunx eslint --fix .` applies. Oxlint runs only after ESLint passes. The rules belong to this project, so change one only when the user asks for a different standard. Only Oxlint loads `tools/oxlint/`, `@cloudflare/oxlint-config`, `@oxlint/plugins` and `oxlint-tsgolint`, so keep them even when a tool reports them unused.

## FitPlan architecture

- Keep workout prescriptions and the deterministic weekly generator in `src/lib/fitplan/workouts.ts` so all screens and PDF exports use the same local rules.
- Use separate TanStack content routes for the landing page, preference wizard, and workout dashboard; shared navigation belongs in the root shell.
- Persist only optional local progress through the validated browser storage helper; keep PDF generation dynamically imported in browser event handlers.
- Keep the theme toggle in shared navigation, with session-only React state applied to the document class; this shares the theme across pages without persisting additional browser data.
