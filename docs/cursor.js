(() => {
  const effectsEnabled = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  let lastSparkle = -Infinity;

  window.addEventListener("pointermove", (event) => {
    if (!effectsEnabled.matches || event.pointerType !== "mouse" || event.timeStamp - lastSparkle < 32) {
      return;
    }
    lastSparkle = event.timeStamp;

    const sparkle = document.createElement("span");
    sparkle.className = "cursor-sparkle";
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.style.left = (event.clientX + 6) + "px";
    sparkle.style.top = (event.clientY + 8) + "px";
    sparkle.style.setProperty("--drift", (Math.random() * 18 - 9) + "px");
    sparkle.style.setProperty("--size", (5 + Math.random() * 6) + "px");
    sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
    sparkle.addEventListener("animationcancel", () => sparkle.remove(), { once: true });
    document.body.append(sparkle);
  }, { passive: true });
})();
