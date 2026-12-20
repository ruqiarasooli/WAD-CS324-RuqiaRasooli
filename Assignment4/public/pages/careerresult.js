document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("career-results");
  const summary = document.getElementById("assessment-summary");
  const status = document.getElementById("results-status");
  const assessmentId = new URLSearchParams(window.location.search).get("id");
  if (!container || !summary || !status) return;

  if (!assessmentId) {
    status.textContent = "No saved assessment was found. Please complete the assessment first.";
    return;
  }

  try {
    const response = await fetch(`/api/results/${encodeURIComponent(assessmentId)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load your results.");

    summary.textContent = data.result.summary;
    data.result.careers.forEach((career, index) => {
      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h2");
      title.textContent = `${career.title} ${career.match}% match`;
      card.appendChild(title);

      const reason = document.createElement("p");
      reason.textContent = career.why;
      card.appendChild(reason);
      addList(card, "Skills to build", career.skills);
      addList(card, "Starter roadmap", career.nextSteps);

      const linkArea = document.createElement("div");
      linkArea.className = "road";
      const link = document.createElement("a");
      link.href = `pages/roadmap.html?id=${encodeURIComponent(assessmentId)}&career=${index}`;
      link.textContent = "View this career's roadmap";
      linkArea.appendChild(link);
      card.appendChild(linkArea);
      container.appendChild(card);
    });
  } catch (error) {
    status.textContent = error.message || "Could not load your results. Please try again.";
  }
});

function addList(card, headingText, items) {
  const heading = document.createElement("h3");
  heading.textContent = headingText;
  card.appendChild(heading);

  const list = document.createElement("ul");
  items.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    list.appendChild(item);
  });
  card.appendChild(list);
}
