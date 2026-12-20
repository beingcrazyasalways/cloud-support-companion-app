const DRAFT_KEY = "cloud-support-companion-draft";
const QUEUE_KEY = "cloud-support-companion-queue";
const fields = ["service", "impact", "errorText", "firstSeen", "customerNote"];
const $ = (id) => document.getElementById(id);

function readForm() {
  return Object.fromEntries(fields.map((f) => [f, $(f).value.trim()]));
}
function writeForm(data) {
  fields.forEach((f) => { if (data && data[f] != null) $(f).value = data[f]; });
}
function saveDraft() {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(readForm()));
}
function loadQueue() {
  try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]"); } catch { return []; }
}
function renderQueue() {
  const queue = loadQueue();
  $("queueList").innerHTML = queue.length ? queue.map((q) => `<li>${q.queuedAt} — ${q.summary.split("\n")[0]}</li>`).join("") : "<li>No queued summaries.</li>";
}
function renderResult() {
  const data = readForm();
  const result = window.CloudTriage.classifyIncident(data.errorText, data.impact);
  $("result").textContent = `${result.severity} · ${result.category} · Next check: ${result.nextCheck}`;
  $("summary").value = window.CloudTriage.buildSummary(data);
}
function updateNet() {
  $("netState").textContent = navigator.onLine ? "Online. Drafts still stay local until you copy or queue them." : "Offline. Drafts and queued summaries are safe on this device.";
}

fields.forEach((f) => $(f).addEventListener("input", () => { saveDraft(); renderResult(); }));
$("incidentForm").addEventListener("submit", (event) => { event.preventDefault(); saveDraft(); renderResult(); });
$("queueBtn").addEventListener("click", () => {
  renderResult();
  const queue = loadQueue();
  queue.push({ queuedAt: new Date().toISOString(), summary: $("summary").value });
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  renderQueue();
});
$("clearBtn").addEventListener("click", () => {
  localStorage.removeItem(DRAFT_KEY);
  writeForm({ service: "", impact: "single user", errorText: "", firstSeen: "", customerNote: "" });
  renderResult();
});
$("copyBtn").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("summary").value);
  $("copyBtn").textContent = "Copied";
  setTimeout(() => { $("copyBtn").textContent = "Copy summary"; }, 1600);
});
window.addEventListener("online", updateNet);
window.addEventListener("offline", updateNet);

const saved = localStorage.getItem(DRAFT_KEY);
if (saved) {
  try { writeForm(JSON.parse(saved)); $("restoreNote").hidden = false; } catch {}
}
renderQueue();
renderResult();
updateNet();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js").catch(() => {});
