(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const current = new URL(location.href);
  const arrival = current.searchParams.get("language-swap");
  if (arrival !== null) {
    const match = /^(light|dark),(\d{1,3}),(\d{1,3})$/.exec(arrival);
    if (match) {
      const [, theme, x, y] = match;
      root.dataset.theme = theme;
      root.style.setProperty("--language-origin", Math.min(100, Number(x)) + "% " + Math.min(100, Number(y)) + "%");
      if (!reducedMotion.matches) root.classList.add("language-arriving");
    }
    current.searchParams.delete("language-swap");
    try { history.replaceState(history.state, "", current); } catch {
      // Local file previews can restrict history updates.
    }
  }

  window.addEventListener("pageshow", event => {
    root.classList.remove("language-leaving");
    if (event.persisted) root.classList.remove("language-arriving");
  });

  document.addEventListener("click", event => {
    const link = event.target.closest(".language-switch");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (root.classList.contains("language-leaving")) return;
    const bounds = link.getBoundingClientRect();
    const percent = (point, length) => Math.max(0, Math.min(100, Math.round(point / length * 100)));
    const x = percent(bounds.left + bounds.width / 2, innerWidth);
    const y = percent(bounds.top + bounds.height / 2, innerHeight);
    const destination = new URL(link.href);
    destination.searchParams.set("language-swap", [root.dataset.theme === "dark" ? "dark" : "light", x, y].join(","));
    if (reducedMotion.matches) {
      location.assign(destination);
      return;
    }

    root.classList.remove("language-arriving");
    root.classList.add("language-leaving");
    window.setTimeout(() => location.assign(destination), 150);
  });
})();
