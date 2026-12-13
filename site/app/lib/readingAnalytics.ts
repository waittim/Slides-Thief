import { startAnalytics } from "./analyticsSession";

/** The catalog renders the public path and labels. No location, fragment or title is copied. */
export function mountReadingAnalytics() {
  const panel = document.querySelector<HTMLDetailsElement>("details[data-analytics-path]");
  const settings = document.querySelector<HTMLButtonElement>("[data-analytics-settings]");
  const path = panel?.dataset.analyticsPath;
  const status = panel?.querySelector<HTMLElement>("summary span");
  const accept = panel?.querySelector<HTMLButtonElement>("[data-accept]");
  const reject = panel?.querySelector<HTMLButtonElement>("[data-reject]");
  if (!panel || !settings || !status || !accept || !reject || !path || !/^[a-z0-9/-]+\/$/.test(path)) return;

  // A pending choice may stay collapsed in the bar. Other modes use the article footer.
  const setOpen = (open: boolean) => {
    panel.hidden = !open && !settings.hidden;
    panel.open = open;
    settings.setAttribute("aria-expanded", String(open));
  };
  const session = startAnalytics((mode) => {
    status.textContent = panel.dataset[mode] ?? "";
    settings.hidden = mode === "cookieless";
    setOpen(mode === "cookieless");
  }, path);
  const choose = (granted: boolean) => {
    const fromFooter = !settings.hidden;
    session.choose(granted);
    setOpen(false);
    if (fromFooter) settings.focus({ preventScroll: true });
  };
  settings.onclick = () => {
    setOpen(!panel.open);
    if (panel.open) panel.querySelector("summary")?.focus({ preventScroll: true });
  };
  panel.ontoggle = () => {
    if (!settings.hidden && !panel.hidden && !panel.open) {
      setOpen(false);
      settings.focus({ preventScroll: true });
    }
  };
  accept.onclick = () => choose(true);
  reject.onclick = () => choose(false);
  return () => {
    settings.onclick = accept.onclick = reject.onclick = null;
    panel.ontoggle = null;
    session.dispose();
  };
}
