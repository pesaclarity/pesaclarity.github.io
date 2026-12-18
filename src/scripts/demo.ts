/*
 * Turns the home page demo (components/Demo.astro) into a stepper.
 *
 * Without this script the five steps stay a list of static frames. With it
 * one step shows at a time and moves only when the visitor asks: a tab, Back
 * or Next, or the arrow, Home and End keys on the tabs. Nothing plays on its
 * own and scrolling is never taken over. Motion is CSS only, and none plays
 * under prefers-reduced-motion.
 */

function setUp(root: HTMLElement) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-demo-tab]")];
  const steps = [...root.querySelectorAll<HTMLElement>("[data-demo-step]")];
  const tablist = root.querySelector<HTMLElement>('[role="tablist"]');
  const list = root.querySelector<HTMLElement>(".demo-steps");
  const nav = root.querySelector<HTMLElement>(".demo-nav");
  const prev = root.querySelector<HTMLButtonElement>("[data-demo-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-demo-next]");
  const status = root.querySelector<HTMLElement>("[data-demo-status]");
  if (!tabs.length || tabs.length !== steps.length || !tablist || !list) return;

  root.dataset.enhanced = "";
  tablist.hidden = false;
  if (nav) nav.hidden = false;
  list.setAttribute("role", "presentation");
  // A list item can't be a tab panel, so the item steps aside and the panel
  // inside it takes the role.
  steps.forEach((step, i) => {
    step.setAttribute("role", "none");
    const panel = step.querySelector<HTMLElement>("[data-demo-panel]") ?? step;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tabs[i].id);
    panel.tabIndex = 0;
  });

  let current = 0;

  function show(index: number, focusTab: boolean, announce: boolean) {
    current = Math.max(0, Math.min(steps.length - 1, index));
    tabs.forEach((tab, i) => {
      const on = i === current;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      tab.toggleAttribute("data-done", i < current);
    });
    steps.forEach((step, i) => {
      const on = i === current;
      step.hidden = !on;
      step.classList.toggle("entering", on && announce);
    });
    if (prev) prev.disabled = current === 0;
    if (next) next.disabled = current === steps.length - 1;
    if (focusTab) tabs[current].focus();
    if (announce && status) {
      const safe = steps[current].dataset.safe;
      const name = tabs[current].textContent?.trim().replace(/^\d+\s*/, "");
      status.textContent = [
        `Step ${current + 1} of ${steps.length}: ${name}.`,
        safe ? `Safe to spend today, KES ${safe}.` : "",
      ]
        .filter(Boolean)
        .join(" ");
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(i, false, true));
    tab.addEventListener("keydown", (e) => {
      const keys: Record<string, number> = {
        ArrowRight: current + 1,
        ArrowLeft: current - 1,
        Home: 0,
        End: steps.length - 1,
      };
      if (!(e.key in keys)) return;
      e.preventDefault();
      show(keys[e.key], true, true);
    });
  });
  prev?.addEventListener("click", () => show(current - 1, false, true));
  next?.addEventListener("click", () => show(current + 1, false, true));

  show(0, false, false);
}

document
  .querySelectorAll<HTMLElement>("[data-demo]")
  .forEach((root) => setUp(root));
