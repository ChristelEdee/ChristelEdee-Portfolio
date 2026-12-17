(() => {
  const list = document.querySelector(".skills");
  const orbit = document.querySelector(".skill-orbit");
  let selectedIndex = 0;
  let rotation = 0;

  const buttons = Array.from(list.children, (item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "orbit-skill";
    button.setAttribute("aria-label", item.textContent);
    button.title = item.textContent;

    const symbol = document.createElement("span");
    symbol.textContent = item.dataset.symbol;
    const name = document.createElement("span");
    name.className = "orbit-skill-name";
    name.textContent = item.textContent;
    button.append(symbol, name);
    button.addEventListener("click", () => selectSkill(index));
    return button;
  });
  const angleStep = 360 / buttons.length;

  function renderOrbit() {
    buttons.forEach((button, index) => {
      button.style.setProperty("--angle", (index * angleStep + rotation) + "deg");
      button.setAttribute("aria-pressed", String(index === selectedIndex));
    });
  }

  function selectSkill(index) {
    const targetRotation = -index * angleStep;
    // Take the shortest route without resetting the accumulated angle.
    const turn = ((targetRotation - rotation + 180) % 360 + 360) % 360 - 180;
    rotation += turn;
    selectedIndex = index;
    renderOrbit();
  }

  orbit.append(...buttons);
  renderOrbit();
  list.hidden = true;
  orbit.hidden = false;
})();
