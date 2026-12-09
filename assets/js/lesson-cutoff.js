// Fixed synthetic scores. A score equal to the chosen cutoff is positive.
const withCondition = [3, 5, 6, 7, 8, 9];
const withoutCondition = [1, 2, 3, 4, 5, 7];
const cutoff = document.getElementById("lesson-cutoff");
function updateCounts() {
  const value = Number(cutoff.value);
  document.getElementById("cutoff-value").textContent = value;
  document.getElementById("cutoff-fp").textContent = withoutCondition.filter(score => score >= value).length;
  document.getElementById("cutoff-fn").textContent = withCondition.filter(score => score < value).length;
}
cutoff.disabled = false;
cutoff.addEventListener("input", updateCounts);
updateCounts();
