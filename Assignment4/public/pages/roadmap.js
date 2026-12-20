document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const assessmentId = params.get("id");
  const careerIndex = Number(params.get("career"));
  const title = document.getElementById("roadmap-title");
  const reason = document.getElementById("roadmap-reason");
  const status = document.getElementById("roadmap-status");
  const steps = document.getElementById("roadmap-steps");
  if (!title || !reason || !status || !steps) return;

  if (!assessmentId || !Number.isInteger(careerIndex) || careerIndex < 0) {
    status.textContent = "This roadmap link is missing its assessment details.";
    return;
  }

  try {
    const response = await fetch(`/api/results/${encodeURIComponent(assessmentId)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load this roadmap.");
    const career = data.result.careers[careerIndex];
    if (!career) throw new Error("This career roadmap was not found.");

    title.textContent = `${career.title} Roadmap`;
    reason.textContent = career.why;
    career.nextSteps.forEach((text, index) => {
      const step = document.createElement("article");
      step.className = "road";
      const label = document.createElement("p");
      label.className = "months";
      label.textContent = `Step ${index + 1}`;
      const description = document.createElement("p");
      description.textContent = text;
      step.append(label, description);
      steps.appendChild(step);
    });

    const backLink = document.createElement("a");
    backLink.href = `pages/careerresult.html?id=${encodeURIComponent(assessmentId)}`;
    backLink.textContent = "← Back to Results";
    steps.appendChild(backLink);
  } catch (error) {
    status.textContent = error.message || "Could not load this roadmap. Please try again.";
  }
});
