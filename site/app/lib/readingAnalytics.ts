import { startAnalytics } from "./analyticsSession";

/** The catalog renders the public path and labels. No location, fragment or title is copied. */
export function mountReadingAnalytics() {
  const panel = document.querySelector<HTMLDetailsElement>("details[data-analytics-path]");
  const path = panel?.dataset.analyticsPath;
  const status = panel?.querySelector<HTMLElement>("summary span");
  const accept = panel?.querySelector<HTMLButtonElement>("[data-accept]");
  const reject = panel?.querySelector<HTMLButtonElement>("[data-reject]");
  if (!panel || !status || !accept || !reject || !path || !/^[a-z0-9/-]+\/$/.test(path)) return;

  const session = startAnalytics((mode) => {
    status.textContent = panel.dataset[mode] ?? "";
    panel.hidden = false;
    panel.open = mode === "cookieless";
  }, path);
  const choose = (granted: boolean) => {
    session.choose(granted);
    panel.open = false;
    panel.querySelector("summary")?.focus({ preventScroll: true });
  };
  accept.onclick = () => choose(true);
  reject.onclick = () => choose(false);
  return () => {
    accept.onclick = reject.onclick = null;
    session.dispose();
  };
}
