(() => {
  const lamp = document.querySelector(".theme-lamp");
  const fixture = lamp.querySelector(".lamp-fixture");
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let swing;
  let reveal;
  let dark = root.dataset.theme === "dark";

  function swingLamp() {
    if (reducedMotion.matches || typeof fixture.animate !== "function") return;
    swing?.cancel();
    swing = fixture.animate([
      { transform: "translateY(0) rotate(0)" },
      { transform: "translateY(4px) rotate(-12deg)", offset: .28 },
      { transform: "translateY(0) rotate(8deg)", offset: .58 },
      { transform: "rotate(-4deg)", offset: .8 },
      { transform: "rotate(0)" },
    ], { duration: 510, easing: "ease-out" });
  }

  lamp.addEventListener("click", () => {
    dark = !dark;
    const nextDark = dark;
    const applyTheme = () => {
      root.dataset.theme = nextDark ? "dark" : "light";
      lamp.setAttribute("aria-pressed", String(nextDark));
    };

    reveal?.skipTransition();
    if (reducedMotion.matches || typeof document.startViewTransition !== "function") {
      applyTheme();
      swingLamp();
      return;
    }

    const bounds = lamp.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--theme-origin", x + "px " + y + "px");
    root.style.setProperty("--theme-radius", Math.ceil(radius) + "px");
    reveal = document.startViewTransition(applyTheme);
    const currentReveal = reveal;
    currentReveal.ready.then(swingLamp, () => {});
    currentReveal.finished.then(() => {
      if (reveal === currentReveal) reveal = undefined;
    });
  });

  lamp.setAttribute("aria-pressed", String(dark));
  lamp.hidden = false;
})();
