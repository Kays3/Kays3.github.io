const fieldProgress = document.getElementById("field-progress");
if (fieldProgress) fieldProgress.hidden = false;
document.querySelectorAll(".field-activity").forEach(activity => {
  const exercise = activity.querySelector("fieldset");
  const explanation = activity.querySelector("details p").textContent;
  const feedback = exercise.querySelector(".field-feedback");
  exercise.addEventListener("change", event => {
    const correct = event.target.value === exercise.dataset.answer;
    if (correct && fieldProgress) {
      activity.dataset.solved = "true";
      fieldProgress.querySelector("span").textContent = document.querySelectorAll(".field-activity[data-solved]").length;
    }
    feedback.textContent = correct ? exercise.dataset.right + " " + explanation : exercise.dataset.retry;
  });
});
