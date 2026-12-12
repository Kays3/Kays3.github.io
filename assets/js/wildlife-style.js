(() => {
  const controls = document.querySelector(".wildlife-controls");
  const modes = Array.from(controls.querySelectorAll("input[type=radio]"));
  const key = "wildlife-display-style";
  try {
    const selected = modes.find(input => input.value === localStorage.getItem(key));
    if (selected) selected.checked = true;
  } catch {}
  controls.addEventListener("change", event => {
    try { localStorage.setItem(key, event.target.value); } catch {}
  });
})();
