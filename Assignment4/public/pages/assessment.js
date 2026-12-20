const form = document.getElementById("assess-form");
const submitButton = document.getElementById("submit-btn");
const status = document.getElementById("assess-msg");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  status.textContent = "";
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const answers = {};
  const multipleChoiceFields = new Set(["activities", "subjects", "skills", "values"]);
  for (const key of new Set(formData.keys())) {
    const values = formData.getAll(key)
      .map((value) => String(value).trim())
      .filter(Boolean);
    if (multipleChoiceFields.has(key)) answers[key] = values;
    else if (values.length === 1) answers[key] = values[0];
    else if (values.length > 1) answers[key] = values;
  }
  for (const key of multipleChoiceFields) answers[key] ??= [];

  if ((answers.activities || []).length > 4) {
    status.textContent = "Please select no more than 4 activities.";
    return;
  }
  if ((answers.values || []).length > 3) {
    status.textContent = "Please select no more than 3 career factors.";
    return;
  }

  submitButton.disabled = true;
  status.textContent = "Getting your career recommendations...";

  try {
    const response = await fetch("/api/assessment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers })
    });
    const responseText = await response.text();
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      throw new Error("The server did not return JSON. Open the site through http://localhost:3000 and try again.");
    }
    if (!response.ok) throw new Error(data.error || "Could not analyse your answers.");
    if (!data.assessmentId) throw new Error("The saved assessment ID was missing.");

    window.location.href = `pages/careerresult.html?id=${encodeURIComponent(data.assessmentId)}`;
  } catch (error) {
    status.textContent = error.message || "Could not analyse your answers. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});
