// The standalone privacy page also uses these controls, without the analytics bundle.
(() => {
  const header = document.querySelector(".siteHeaderInner");
  const theme = header?.querySelector(".themeSetting select");
  const language = header?.querySelector(".languageSetting select");
  if (!theme) return;

  function savePreference(name, value) {
    try {
      const key = "slides_thief_user_preferences";
      const current = JSON.parse(localStorage.getItem(key) || "{}");
      localStorage.setItem(key, JSON.stringify({ ...current, [name]: value }));
    } catch {
      // Private browsing may disallow storage. Keep controls usable on this page.
    }
  }

  theme.value = document.documentElement.dataset.theme || "auto";
  theme.addEventListener("change", () => {
    document.documentElement.dataset.theme = theme.value;
    savePreference("theme", theme.value);
  });

  // Use the same localized URLs as the server-rendered language menu.
  language?.addEventListener("change", () => {
    const link = Array.from(header.querySelectorAll(".readingLanguages a")).find(a => a.lang === language.value);
    if (!link) return;
    savePreference("explicitLocale", link.lang);
    location.assign(link.href);
  });

  // Back/forward navigation can restore the selection that triggered navigation.
  window.addEventListener("pageshow", () => {
    if (language) language.value = document.documentElement.lang;
  });
  header.dataset.ready = "true";
})();
