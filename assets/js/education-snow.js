(function () {
  const banner = document.querySelector(".winter-bird-banner");
  if (!banner) return;

  const layer = banner.querySelector(".snow-layer");
  const button = banner.querySelector(".snow-toggle");
  const storageKey = "kays3-education-snow";
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = false;

  function setSnow(on) {
    enabled = on;
    if (on && !layer.childElementCount) {
      for (let i = 0; i < 14; i++) {
        const flake = document.createElement("span");
        flake.textContent = "❄";
        flake.style.left = (i * 7 + 1) + "%";
        flake.style.animationDelay = -(i * 1.7) + "s";
        flake.style.animationDuration = (6 + i % 4) + "s";
        layer.appendChild(flake);
      }
    }
    layer.hidden = !on;
    button.textContent = on ? button.dataset.off : button.dataset.on;
  }

  let saved = false;
  try { saved = localStorage.getItem(storageKey) === "on"; } catch (e) {}
  setSnow(saved && !motion.matches);
  button.hidden = false;
  button.addEventListener("click", function () {
    setSnow(!enabled);
    try { localStorage.setItem(storageKey, enabled ? "on" : "off"); } catch (e) {}
  });
  motion.addEventListener("change", function () {
    if (motion.matches) setSnow(false);
  });
})();
