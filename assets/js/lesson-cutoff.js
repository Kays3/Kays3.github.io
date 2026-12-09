(() => {
  const exercise = document.querySelector(".cutoff-exercise");
  const affected = exercise.dataset.affected.split(",").map(Number);
  const unaffected = exercise.dataset.unaffected.split(",").map(Number);
  const slider = document.getElementById("lesson-cutoff");
  const minus = document.getElementById("cutoff-minus");
  const plus = document.getElementById("cutoff-plus");
  const summary = document.getElementById("cutoff-summary");
  function updateCounts() {
    const cutoff = Number(slider.value);
    const fp = unaffected.filter(score => score >= cutoff).length;
    const fn = affected.filter(score => score < cutoff).length;
    document.getElementById("cutoff-value").textContent = cutoff;
    document.getElementById("cutoff-fp").textContent = fp;
    document.getElementById("cutoff-fn").textContent = fn;
    document.getElementById("cutoff-tp").textContent = affected.length - fn;
    document.getElementById("cutoff-tn").textContent = unaffected.length - fp;
    summary.textContent = summary.dataset.fp + ": " + fp + " · " + summary.dataset.fn + ": " + fn;
    minus.disabled = cutoff === Number(slider.min);
    plus.disabled = cutoff === Number(slider.max);
  }
  minus.onclick = () => { slider.stepDown(); updateCounts(); };
  plus.onclick = () => { slider.stepUp(); updateCounts(); };
  slider.addEventListener("input", updateCounts);
  updateCounts();
  exercise.querySelector(".cutoff-control").hidden = false;
  document.getElementById("cutoff-reference").open = false;
})();
