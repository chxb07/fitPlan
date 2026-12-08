import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { clearSavedPlan, setPlan, setRemember, toggleCompleted } from "@/lib/fitplan/state";
import { defaults, generatePlan } from "@/lib/fitplan/workouts";
import i18n, { selectAppLanguage } from "@/lib/i18n";
import { Route as BuildRoute } from "@/routes/build";
import { Route as IndexRoute } from "@/routes/index";
import { Route as PlanRoute } from "@/routes/plan";

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length(): number {
      return store.size;
    },
    clear(): void {
      store.clear();
    },
    getItem(key: string): string | null {
      return store.get(key) ?? null;
    },
    key(index: number): string | null {
      return [...store.keys()][index] ?? null;
    },
    removeItem(key: string): void {
      store.delete(key);
    },
    setItem(key: string, value: string): void {
      store.set(key, value);
    },
  };
}

const memoryStorage = createMemoryStorage();
Object.defineProperty(globalThis, "localStorage", {
  writable: true,
  configurable: true,
  value: memoryStorage,
});
Object.defineProperty(window, "localStorage", {
  writable: true,
  configurable: true,
  value: memoryStorage,
});

function createTestRouter(initialPath: string) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: IndexRoute.options.component,
  });
  const planRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/plan",
    component: PlanRoute.options.component,
  });
  const buildRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/build",
    component: BuildRoute.options.component,
  });
  const testTree = rootRoute.addChildren([indexRoute, planRoute, buildRoute]);
  return createRouter({
    routeTree: testTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });
}

function renderAppAt(initialPath: string): ReturnType<typeof createTestRouter> {
  const queryClient = new QueryClient();
  const router = createTestRouter(initialPath);
  render(
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </I18nextProvider>,
  );
  return router;
}

describe("FitPlan hero and edit preferences modal", () => {
  beforeEach(async () => {
    localStorage.clear();
    clearSavedPlan();
    await selectAppLanguage("en");
  });

  afterEach(() => {
    cleanup();
  });

  it("renders the 3D hero image and centered hero copy across languages", async () => {
    renderAppAt("/");

    const heroImage = await screen.findByRole("img", { name: "A plan built around real life" });
    expect(heroImage.getAttribute("src")).toContain("fitplan-hero-3d");
    expect(screen.getByText("Make every")).toBeInTheDocument();
    expect(screen.getByText("session count.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Build my plan/u })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View my plan/u })).toBeInTheDocument();
    expect(screen.getByText("Free to use")).toBeInTheDocument();
    expect(screen.getByText("No account needed")).toBeInTheDocument();
    expect(screen.getByText("Download when ready")).toBeInTheDocument();

    await act(async () => {
      await selectAppLanguage("ar");
    });
    expect(document.documentElement.dir).toBe("rtl");
    expect(await screen.findByText("اجعل كل حصة")).toBeInTheDocument();
    expect(screen.getByText("تصنع فرقًا.")).toBeInTheDocument();

    await act(async () => {
      await selectAppLanguage("fr");
    });
    expect(document.documentElement.dir).toBe("ltr");
    expect(await screen.findByText("Chaque séance")).toBeInTheDocument();
    expect(screen.getByText("vous fait avancer")).toBeInTheDocument();
  });

  it("opens Edit preferences as a modal on /plan without navigating away", async () => {
    const initialPlan = generatePlan({ ...defaults, gender: "Male", frequency: 4 });
    setPlan(initialPlan);
    setRemember(true);
    const firstDay = initialPlan.days[0];
    const firstExercise = firstDay?.exercises[0];
    if (firstDay === undefined || firstExercise === undefined) {
      throw new Error("Expected initial workout day and exercise");
    }
    toggleCompleted(`${firstDay.name}-${firstExercise.exercise.id}`);

    const router = renderAppAt("/plan");
    const editButton = await screen.findByRole("button", { name: "Edit preferences" });
    fireEvent.click(editButton);

    expect(router.state.location.pathname).toBe("/plan");
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Edit your preferences" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Male" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Gym" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "4 days per week" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "Female" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(router.state.location.pathname).toBe("/plan");
    const afterCancelRaw = localStorage.getItem("fitplan-plan");
    expect(afterCancelRaw).not.toBeNull();
    if (afterCancelRaw !== null) {
      expect(afterCancelRaw).toContain('"gender":"Male"');
    }

    fireEvent.click(screen.getByRole("button", { name: "Edit preferences" }));
    fireEvent.click(await screen.findByRole("button", { name: "Female" }));
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(router.state.location.pathname).toBe("/plan");
    expect(localStorage.getItem("fitplan-plan")).toContain('"gender":"Female"');
    const totalCount = initialPlan.days.reduce((sum, day) => sum + day.exercises.length, 0);
    expect(screen.getByText(`1 / ${String(totalCount)} exercises complete`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Edit preferences" }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.click(screen.getByRole("button", { name: "Male" }));
    fireEvent.keyDown(dialog, { key: "Escape", code: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(localStorage.getItem("fitplan-plan")).toContain('"gender":"Female"');
  });

  it("asks for explicit confirmation before regenerating the plan on structural preference changes", async () => {
    setPlan(generatePlan({ ...defaults, frequency: 4, goal: "Muscle Building" }));
    const router = renderAppAt("/plan");

    fireEvent.click(await screen.findByRole("button", { name: "Edit preferences" }));
    fireEvent.click(await screen.findByRole("button", { name: "5 days per week" }));
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

    expect(await screen.findByRole("heading", { name: "Update your workout plan?" })).toBeInTheDocument();
    expect(localStorage.getItem("fitplan-plan")).toContain('"frequency":4');

    fireEvent.click(screen.getByRole("button", { name: "Back to preferences" }));
    expect(await screen.findByRole("heading", { name: "Edit your preferences" })).toBeInTheDocument();
    expect(localStorage.getItem("fitplan-plan")).toContain('"frequency":4');

    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    fireEvent.click(await screen.findByRole("button", { name: "Update plan" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(router.state.location.pathname).toBe("/plan");
    expect(localStorage.getItem("fitplan-plan")).toContain('"frequency":5');
    expect(screen.getByText("5 days per week")).toBeInTheDocument();
  });
});
