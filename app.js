const stages = [
  { className: "intro", status: "Струшуй — ми знайдемо\nвечірку для тебе", substatus: "", count: 0, duration: 2100 },
  { className: "scanning", status: "Шукаємо туси поруч...", substatus: "радіус: 100 м", count: 0, duration: 2800 },
  { className: "scanning", status: "Знаходимо туси...", substatus: "радіус: 100 м", count: 3, duration: 2100 },
  { className: "scanning", status: "Знаходимо туси...", substatus: "радіус: 100 м", count: 4, duration: 2100 },
  { className: "result", status: "5 тус знайдено!", substatus: "показуємо найкращі", count: 5, duration: 2400 },
  { className: "final", status: "", substatus: "", count: 0, duration: 0 },
];

const signals = [
  { x: 21, y: 19, color: "#ff7a09", shape: "circle" },
  { x: 82, y: 27, color: "#2c91ee", shape: "pill" },
  { x: 15, y: 69, color: "#7142f1", shape: "tall", tilt: "14deg" },
  { x: 86, y: 60, color: "#ffd109", shape: "slant", tilt: "-12deg" },
  { x: 31, y: 82, color: "#9bd8ff", shape: "square" },
];
const parties = [
  { name: "Алкобаєрс", distance: "28 м", people: "23", x: 50, y: 16, color: "#ff7e80" },
  { name: "House Party", distance: "45 м", people: "15", x: 15, y: 48, color: "#61c5ff" },
  { name: "Techno Night", distance: "67 м", people: "34", x: 85, y: 48, color: "#b58aff" },
  { name: "Вечірка у Маші", distance: "82 м", people: "12", x: 30, y: 80, color: "#ffa943" },
  { name: "Студенти UA", distance: "91 м", people: "18", x: 70, y: 80, color: "#d8ff54" },
];

const prototype = document.querySelector("#prototype");
const radar = document.querySelector("#radar");
const signalsLayer = document.querySelector("#signals");
const cardsLayer = document.querySelector("#party-cards");
const status = document.querySelector("#status");
const substatus = document.querySelector("#substatus");
let current = 0;
let timer;

signals.forEach((signal, index) => {
  const element = document.createElement("i");
  element.className = `signal ${signal.shape}`;
  element.style.setProperty("--x", signal.x);
  element.style.setProperty("--y", signal.y);
  element.style.setProperty("--color", signal.color);
  element.style.setProperty("--tilt", signal.tilt || "0deg");
  element.dataset.index = index;
  signalsLayer.append(element);
});

parties.forEach((party, index) => {
  const card = document.createElement("article");
  card.className = "party-card";
  card.style.setProperty("--x", party.x);
  card.style.setProperty("--y", party.y);
  card.style.setProperty("--card-color", party.color);
  card.style.setProperty("--delay", `${index * 110 + 80}ms`);
  card.innerHTML = `<span class="portrait"></span><strong>${party.name}</strong><em>${party.distance}</em><small>♟ ${party.people}</small>`;
  cardsLayer.append(card);
});

function renderStage(index) {
  clearTimeout(timer);
  current = index;
  const stage = stages[index];
  prototype.className = `phone ${stage.className}`;
  radar.className = "radar";
  if (stage.className === "scanning") radar.classList.add("scanning");
  status.textContent = stage.status;
  substatus.textContent = stage.substatus;
  document.querySelectorAll(".signal").forEach((signal) => signal.classList.toggle("visible", Number(signal.dataset.index) < stage.count));
  if (stage.duration) timer = setTimeout(() => renderStage((index + 1) % stages.length), stage.duration);
}

document.querySelector("#restart").addEventListener("click", () => renderStage(0));
document.querySelector("#map-button").addEventListener("click", () => renderStage(0));
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") renderStage(Math.min(current + 1, stages.length - 1));
  if (event.key === "ArrowLeft") renderStage(Math.max(current - 1, 0));
});
renderStage(0);
