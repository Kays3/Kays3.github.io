(() => {
  const exercise = document.querySelector(".cutoff-exercise");
  const affected = exercise.dataset.affected.split(",").map(Number);
  const unaffected = exercise.dataset.unaffected.split(",").map(Number);
  const slider = document.getElementById("lesson-cutoff");
  const minus = document.getElementById("cutoff-minus");
  const plus = document.getElementById("cutoff-plus");
  const summary = document.getElementById("cutoff-summary");
  const rates = Array.from({ length: Number(slider.max) + 1 }, (_, cutoff) => {
    const fp = unaffected.filter(score => score >= cutoff).length;
    const fn = affected.filter(score => score < cutoff).length;
    const sensitivity = 1 - fn / affected.length;
    const specificity = 1 - fp / unaffected.length;
    return { fp, fn, sensitivity, specificity, x: 30 + 200 * (1 - specificity), y: 160 - 150 * sensitivity };
  });
  const plot = exercise.querySelector(".roc-plot");
  const point = document.getElementById("roc-point");
  document.getElementById("roc-line").setAttribute("points", rates.map(rate => rate.x + "," + rate.y).join(" "));
  const percent = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 });
  function updateCounts() {
    const cutoff = Number(slider.value);
    const { fp, fn, sensitivity, specificity, x, y } = rates[cutoff];
    point.setAttribute("cx", x);
    point.setAttribute("cy", y);
    document.getElementById("roc-sensitivity").textContent = percent.format(sensitivity);
    document.getElementById("roc-specificity").textContent = percent.format(specificity);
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
  plot.hidden = false;
  exercise.querySelector(".roc-rates").hidden = false;
  exercise.querySelector(".cutoff-control").hidden = false;
  document.getElementById("cutoff-reference").open = false;
})();
