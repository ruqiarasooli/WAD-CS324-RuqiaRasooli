const input = document.getElementById("career-name");
const addBtn = document.getElementById("add-btn");
const compareBtn = document.getElementById("compare-btn");
const chips = document.getElementById("chips");
const tbody = document.querySelector(".compare-tool tbody");
const theadRow = document.querySelector(".compare-tool thead tr");
const emptyMsg = document.querySelector(".empty-msg");

const rows = [
  ["responsibilities", "Main responsibilities"],
  ["skills", "Important skills"],
  ["degree", "Relevant degree or background"],
  ["tools", "Common tools and technologies"],
  ["entryRoles", "Possible entry level roles"],
  ["growth", "Future career growth"],
  ["suitsPeople", "Suits people who like"],
];

let careers = [];

function showMessage(text) {
  emptyMsg.textContent = text;
  emptyMsg.style.display = "block";
}

function renderChips() {
  chips.innerHTML = "";
  careers.forEach((name, i) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = name + " ";
    const x = document.createElement("button");
    x.type = "button";
    x.textContent = "x";
    x.addEventListener("click", () => {
      careers.splice(i, 1);
      renderChips();
    });
    chip.appendChild(x);
    chips.appendChild(chip);
  });
}

function addCareer() {
  const name = input.value.trim();
  if (!name) return;
  if (careers.length >= 4) {
    showMessage("You can compare up to 4 careers.");
    return;
  }
  if (careers.some((c) => c.toLowerCase() === name.toLowerCase())) {
    showMessage("That career is already added.");
    return;
  }
  careers.push(name);
  input.value = "";
  emptyMsg.style.display = "none";
  renderChips();
}

function draw(list) {
  theadRow.innerHTML = "<th>What to compare</th>";
  list.forEach((c) => {
    const th = document.createElement("th");
    th.textContent = c.name;
    theadRow.appendChild(th);
  });

  tbody.innerHTML = "";
  rows.forEach(([key, label]) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = label;
    tr.appendChild(th);
    list.forEach((c) => {
      const td = document.createElement("td");
      td.textContent = c[key] || "";
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

function drawCards(list) {
  const cards = document.getElementById("cards");
  cards.innerHTML = "";
  list.forEach((c) => {
    const article = document.createElement("article");
    article.className = "card";
    const h3 = document.createElement("h3");
    h3.textContent = "Think of " + c.name + " if..";
    const ul = document.createElement("ul");
    (c.thinkIf || []).forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
    article.appendChild(h3);
    article.appendChild(ul);
    cards.appendChild(article);
  });
}
async function compare() {
  if (careers.length < 2) {
    showMessage("Add at least two careers to see comparison");
    return;
  }
  showMessage("Comparing careers with AI, please wait...");
  compareBtn.disabled = true;
  try {
    const res = await fetch("/api/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ careers }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    emptyMsg.style.display = "none";
    draw(data.careers);
    drawCards(data.careers);
  } catch (err) {
    showMessage("Could not compare careers. Please try again.");
  }
  compareBtn.disabled = false;
}

addBtn.addEventListener("click", addCareer);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addCareer();
  }
});
compareBtn.addEventListener("click", compare);