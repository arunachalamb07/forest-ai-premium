const defaults = { temp: 32, humidity: 48, smoke: 12, wind: 14, dry: 35 };
const ids = { temp: "tempInput", humidity: "humidityInput", smoke: "smokeInput", wind: "windInput", dry: "dryInput" };
const $ = id => document.getElementById(id);
let alertHistory = [];
let previousLevel = "low";

function normalizedTemp(v) { return Math.max(0, Math.min(100, ((v - 10) / 50) * 100)); }
function normalizedWind(v) { return Math.max(0, Math.min(100, (v / 80) * 100)); }
function calculateRisk(v) {
  const score = .30 * normalizedTemp(v.temp) + .25 * v.dry + .25 * normalizedWind(v.wind) + .20 * (100 - v.humidity);
  return Math.round(Math.max(0, Math.min(100, score)));
}
function getValues() {
  return Object.fromEntries(Object.entries(ids).map(([key, id]) => [key, Number($(id).value)]));
}
function addAlert(title, detail, level) {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  alertHistory.unshift({ title, detail, level, time });
  alertHistory = alertHistory.slice(0, 7);
  renderAlerts();
}
function renderAlerts() {
  const el = $("alertList");
  $("eventCount").textContent = `${String(alertHistory.length).padStart(2, "0")} EVENTS`;
  if (!alertHistory.length) {
    el.innerHTML = '<div class="empty-event"><span>✓</span><div><b>No active alerts</b><small>Simulation is running normally.</small></div></div>';
    return;
  }
  el.innerHTML = alertHistory.map(a => `<div class="alert-item"><span class="alert-symbol">${a.level === "high" ? "🚨" : "⚠"}</span><div><b>${a.title}</b><small>${a.detail} · ${a.time}</small></div></div>`).join("");
}
function setRiskUI(score, level, smokeAlarm) {
  const colors = { low: "#48b77a", medium: "#e3a34c", high: "#d95b52" };
  const labels = { low: "LOW RISK", medium: "MODERATE RISK", high: "HIGH RISK" };
  $("riskValue").textContent = score;
  $("gauge").style.background = `conic-gradient(${colors[level]} 0deg ${score * 3.6}deg, #edf2ee ${score * 3.6}deg 360deg)`;
  $("gaugeCaption").textContent = labels[level];
  $("gaugeCaption").style.color = colors[level];
  $("gauge").setAttribute("aria-label", `${labels[level]}, score ${score} out of 100`);
  const status = $("riskStatus");
  status.style.background = level === "high" ? "#fff0ed" : level === "medium" ? "#fff6e8" : "#eaf6ee";
  status.style.color = colors[level];
  status.innerHTML = `<span>●</span> ${smokeAlarm ? "SMOKE SIGNAL ELEVATED" : level === "high" ? "HIGH DEMO RISK" : level === "medium" ? "ELEVATED CONDITIONS" : "CONDITIONS STABLE"}`;
  $("riskTitle").textContent = level === "high" ? "Conditions need closer attention." : level === "medium" ? "Environmental signals are shifting." : "A calm forest is a protected forest.";
  $("riskMessage").textContent = smokeAlarm
    ? "The simulated smoke index is elevated. Treat this as a signal for safe investigation, not confirmation of a wildfire."
    : level === "high"
      ? "The demonstration risk score is high. A real deployment requires validated sensors, local calibration and human verification."
      : level === "medium"
        ? "Some simulated environmental indicators are elevated. Increase monitoring and verify local conditions."
        : "Current simulated readings indicate a low demonstration risk score. Continue routine monitoring.";
}
function update() {
  const v = getValues();
  $("tempVal").textContent = v.temp.toFixed(1);
  $("humidityVal").textContent = v.humidity;
  $("smokeVal").textContent = v.smoke;
  $("windVal").textContent = v.wind;
  $("tempOut").textContent = `${v.temp} °C`;
  $("humidityOut").textContent = `${v.humidity} %`;
  $("smokeOut").textContent = `${v.smoke} %`;
  $("windOut").textContent = `${v.wind} km/h`;
  $("dryOut").textContent = `${v.dry} %`;

  const score = calculateRisk(v);
  const smokeAlarm = v.smoke >= 65;
  let level = score <= 30 ? "low" : score <= 60 ? "medium" : "high";
  if (smokeAlarm) level = "high";
  setRiskUI(score, level, smokeAlarm);
  $("lastUpdated").textContent = `Updated ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`;

  if (level === "high" && previousLevel !== "high") {
    addAlert("High-risk condition detected", smokeAlarm ? "High simulated smoke index" : `Demonstration risk score: ${score}/100`, "high");
  } else if (level === "medium" && previousLevel !== "medium" && previousLevel !== "high") {
    addAlert("Elevated conditions", `Demonstration risk score: ${score}/100`, "medium");
  }
  previousLevel = level;
}
function setValues(values) {
  Object.entries(values).forEach(([key, value]) => { if (ids[key]) $(ids[key]).value = value; });
  update();
}
Object.values(ids).forEach(id => $(id).addEventListener("input", update));
$("resetBtn").addEventListener("click", () => {
  previousLevel = "low";
  setValues(defaults);
  addAlert("Scenario reset", "Default demonstration values restored", "medium");
});
$("testHigh").addEventListener("click", () => setValues({ temp: 52, humidity: 16, smoke: 78, wind: 58, dry: 88 }));
$("testSafe").addEventListener("click", () => setValues({ temp: 23, humidity: 72, smoke: 5, wind: 8, dry: 12 }));
$("clearAlerts").addEventListener("click", () => { alertHistory = []; renderAlerts(); });
$("themeBtn").addEventListener("click", () => document.body.classList.toggle("dark"));

document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));
update();
