const form = document.querySelector("#roast-form");
const modeTabs = [...document.querySelectorAll(".mode-tab")];
const githubPanel = document.querySelector("#github-panel");
const cvPanel = document.querySelector("#cv-panel");
const githubInput = document.querySelector("#github-username");
const githubPreview = document.querySelector("#github-preview");
const cvText = document.querySelector("#cv-text");
const cvFile = document.querySelector("#cv-file");
const filePreview = document.querySelector("#file-preview");
const fileName = document.querySelector("#file-name");
const fileSize = document.querySelector("#file-size");
const dropZone = document.querySelector("#drop-zone");
const charCount = document.querySelector("#char-count");
const spiceCaption = document.querySelector("#spice-caption");
const moodLabel = document.querySelector("#mood-label");
const submitButton = document.querySelector("#submit-button");
const submitLabel = document.querySelector("#submit-label");
const submitIcon = document.querySelector("#submit-icon");
const errorMessage = document.querySelector("#error-message");
const emptyState = document.querySelector("#empty-state");
const loadingState = document.querySelector("#loading-state");
const loadingMessage = document.querySelector("#loading-message");
const resultContent = document.querySelector("#result-content");
const resultStatus = document.querySelector("#result-status");

let activeMode = "github";
let selectedFile = null;
const loadingMessages = [
  "Mengukur kepadatan TODO yang tak tersentuh.",
  "Membaca README tanpa menghakimi. Dulu.",
  "Menghitung berapa kali kata 'passionate' muncul.",
  "Menyeduh kopi untuk reviewer yang kurang tidur.",
];
const spiceDescriptions = {
  1: "Nyindir halus",
  2: "Pedas sarkas",
  3: "Nuclear tanpa ampun",
};

function setStatus(label, tone = "idle") {
  const colors = {
    idle: "bg-zinc-600",
    loading: "bg-acid animate-pulse",
    done: "bg-acid",
    error: "bg-red-400",
  };
  resultStatus.replaceChildren();
  const dot = document.createElement("span");
  dot.className = `h-1.5 w-1.5 rounded-full ${colors[tone]}`;
  resultStatus.append(dot, document.createTextNode(label));
  resultStatus.className = `inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] ${
    tone === "done" ? "border-acid/20 text-acid" : tone === "error" ? "border-red-400/20 text-red-300" : "border-white/[0.08] text-zinc-500"
  }`;
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
  setStatus("Ada kendala", "error");
}

function updateGithubPreview() {
  const username = githubInput.value.trim();
  const valid = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(username);
  githubPreview.href = valid ? `https://github.com/${encodeURIComponent(username)}` : "#";
  githubPreview.classList.toggle("hidden", !valid);
}

function updatePersonaSelection() {
  document.querySelectorAll(".persona-choice").forEach((choice) => {
    const selected = choice.querySelector("input").checked;
    choice.querySelector(".persona-check").classList.toggle("hidden", !selected);
  });
  const persona = document.querySelector('input[name="persona"]:checked').value;
  const moodByPersona = {
    "HRD Startup Capek": "Kritis, tapi membantu",
    "Senior Dev Kurang Tidur": "Minta lihat README",
    "Dosen Pembimbing Killer": "Bawa tinta merah",
  };
  moodLabel.textContent = moodByPersona[persona];
}

function updateSpiceSelection() {
  document.querySelectorAll(".spice-choice").forEach((choice) => {
    const selected = choice.querySelector("input").checked;
    if (selected) {
      choice.classList.add("border-acid/60", "bg-acid/[0.055]", "text-[#efffc1]");
    } else {
      choice.classList.remove("border-acid/60", "bg-acid/[0.055]", "text-[#efffc1]");
    }
  });
  const level = document.querySelector('input[name="spice"]:checked').value;
  spiceCaption.textContent = spiceDescriptions[level];
}

function setMode(mode) {
  activeMode = mode;
  const githubSelected = mode === "github";
  githubPanel.classList.toggle("hidden", !githubSelected);
  cvPanel.classList.toggle("hidden", githubSelected);
  modeTabs.forEach((tab) => {
    const selected = tab.dataset.mode === mode;
    tab.setAttribute("aria-selected", String(selected));
  });
  hideError();
}

modeTabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
githubInput.addEventListener("input", updateGithubPreview);
document.querySelectorAll(".sample-user").forEach((button) => {
  button.addEventListener("click", () => {
    githubInput.value = button.dataset.username;
    updateGithubPreview();
    githubInput.focus();
  });
});

document.querySelectorAll('input[name="persona"]').forEach((input) => {
  input.addEventListener("change", updatePersonaSelection);
});
document.querySelectorAll('input[name="spice"]').forEach((input) => {
  input.addEventListener("change", updateSpiceSelection);
});

cvText.addEventListener("input", () => {
  charCount.textContent = `${cvText.value.length.toLocaleString("id-ID")} / 4000`;
});

function setFile(file) {
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    removeFile();
    showError("File harus berformat PDF.");
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    removeFile();
    showError("Ukuran PDF maksimal 8 MB.");
    return;
  }
  selectedFile = file;
  fileName.textContent = file.name;
  fileSize.textContent = `${(file.size / 1024 / 1024).toFixed(2)} MB · siap diunggah`;
  filePreview.classList.remove("hidden");
  filePreview.classList.add("flex");
  dropZone.classList.add("hidden");
  hideError();
}

function removeFile() {
  selectedFile = null;
  cvFile.value = "";
  filePreview.classList.add("hidden");
  filePreview.classList.remove("flex");
  dropZone.classList.remove("hidden");
}

document.querySelector("#choose-pdf").addEventListener("click", () => cvFile.click());
dropZone.addEventListener("click", () => cvFile.click());
dropZone.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    cvFile.click();
  }
});
cvFile.addEventListener("change", () => setFile(cvFile.files[0]));
document.querySelector("#remove-file").addEventListener("click", removeFile);
["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("border-acid/50", "bg-acid/[0.05]", "text-acid");
  });
});
["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("border-acid/50", "bg-acid/[0.05]", "text-acid");
  });
});
dropZone.addEventListener("drop", (event) => setFile(event.dataTransfer.files[0]));

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  submitLabel.textContent = isLoading ? "Sedang dipanggang..." : "Mulai roast";
  submitIcon.textContent = isLoading ? "…" : "✳";
  emptyState.classList.toggle("hidden", isLoading || resultContent.childElementCount > 0);
  loadingState.classList.toggle("hidden", !isLoading);
  resultContent.classList.toggle("hidden", isLoading || resultContent.childElementCount === 0);
  if (isLoading) setStatus("Menganalisis", "loading");
  else if (resultContent.childElementCount > 0) setStatus("Selesai", "done");
  else if (errorMessage.classList.contains("hidden")) setStatus("Menunggu bahan", "idle");
}

function renderList(title, icon, items, accent) {
  const section = document.createElement("div");
  section.className = "rounded-xl border border-white/[0.07] bg-black/[0.16] p-4";
  section.append(makeElement("h3", `mb-3 flex items-center gap-2 text-xs font-semibold ${accent}`, `${icon} ${title}`));
  const list = document.createElement("ul");
  list.className = "space-y-2.5";
  items.forEach((item, index) => {
    const row = document.createElement("li");
    row.className = "flex gap-2.5 text-xs leading-5 text-zinc-400";
    row.append(makeElement("span", "mt-px shrink-0 font-mono text-[10px] text-zinc-700", String(index + 1).padStart(2, "0")), document.createTextNode(item));
    list.append(row);
  });
  section.append(list);
  return section;
}

function resultAsText(result) {
  return [
    `RoastMyStack — ${result.julukan}`,
    `Skor kelayakan: ${result.skor_kelayakan}/100`,
    "",
    result.roasting_utama,
    "",
    "Poin dosa:",
    ...result.poin_dosa.map((item) => `- ${item}`),
    "",
    "Saran tobat:",
    ...result.saran_tobat.map((item) => `- ${item}`),
    "",
    `Email HRD: ${result.fake_rejection}`,
  ].join("\n");
}

function renderResult(result) {
  resultContent.replaceChildren();
  const top = document.createElement("div");
  top.className = "mb-5 flex items-center justify-between gap-4";
  const identity = document.createElement("div");
  identity.append(
    makeElement("p", "text-[10px] font-bold uppercase tracking-[.2em] text-acid", "Hasil review"),
    makeElement("h3", "mt-1 font-display text-2xl font-bold tracking-tight text-white", result.julukan),
  );
  const scoreRing = document.createElement("div");
  scoreRing.className = "score-ring flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full p-[5px]";
  scoreRing.style.setProperty("--score-angle", `${result.skor_kelayakan * 3.6}deg`);
  const scoreInner = document.createElement("div");
  scoreInner.className = "flex h-full w-full flex-col items-center justify-center rounded-full bg-[#10120f]";
  scoreInner.append(
    makeElement("span", "font-display text-xl font-bold leading-none text-acid", String(result.skor_kelayakan)),
    makeElement("span", "mt-1 text-[8px] uppercase tracking-wider text-zinc-600", "/100"),
  );
  scoreRing.append(scoreInner);
  top.append(identity, scoreRing);

  const roastCard = document.createElement("div");
  roastCard.className = "mb-4 rounded-xl border border-ember/15 bg-ember/[0.045] p-4";
  roastCard.append(
    makeElement("h3", "mb-2 flex items-center gap-2 text-xs font-semibold text-orange-200", "🔥 Roast utama"),
    makeElement("p", "text-sm leading-6 text-zinc-300", result.roasting_utama),
  );

  const lists = document.createElement("div");
  lists.className = "grid gap-3 sm:grid-cols-2";
  lists.append(
    renderList("Poin dosa", "🚩", result.poin_dosa, "text-zinc-200"),
    renderList("Saran tobat", "↗", result.saran_tobat, "text-acid"),
  );

  const rejection = document.createElement("div");
  rejection.className = "mt-3 rounded-xl border border-white/[0.07] bg-black/[0.16] p-4";
  rejection.append(
    makeElement("h3", "mb-2 flex items-center gap-2 text-xs font-semibold text-zinc-200", "💌 Email dari HRD (katanya)"),
    makeElement("p", "text-xs leading-5 text-zinc-500", result.fake_rejection),
  );

  const actions = document.createElement("div");
  actions.className = "mt-4 flex items-center justify-between gap-3";
  actions.append(makeElement("p", "text-[10px] text-zinc-700", "Hasil AI · jadikan bahan evaluasi"));
  const copyButton = makeElement("button", "rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-acid/30 hover:text-acid", "Salin hasil ↗");
  copyButton.type = "button";
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(resultAsText(result));
      copyButton.textContent = "Tersalin ✓";
      window.setTimeout(() => { copyButton.textContent = "Salin hasil ↗"; }, 1800);
    } catch {
      showError("Clipboard tidak tersedia di browser ini.");
    }
  });
  actions.append(copyButton);

  resultContent.append(top, roastCard, lists, rejection, actions);
  setLoading(false);
  resultContent.classList.remove("hidden");
}

function apiErrorMessage(detail) {
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join(", ");
  return "Request gagal. Periksa input lalu coba lagi.";
}

document.querySelector("#reset-form").addEventListener("click", () => {
  form.reset();
  setMode("github");
  removeFile();
  charCount.textContent = "0 / 4000";
  resultContent.replaceChildren();
  hideError();
  updateGithubPreview();
  updatePersonaSelection();
  updateSpiceSelection();
  setLoading(false);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideError();
  resultContent.replaceChildren();
  const payload = {
    mode: activeMode,
    input_data: activeMode === "github" ? githubInput.value.trim() : cvText.value,
    persona: document.querySelector('input[name="persona"]:checked').value,
    spice_level: Number(document.querySelector('input[name="spice"]:checked').value),
  };

  let requestOptions;
  if (activeMode === "cv" && selectedFile) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => formData.append(key, value));
    formData.append("file", selectedFile);
    requestOptions = { method: "POST", body: formData };
  } else {
    requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    };
  }

  setLoading(true);
  let messageIndex = 0;
  const messageTimer = window.setInterval(() => {
    messageIndex = (messageIndex + 1) % loadingMessages.length;
    loadingMessage.textContent = loadingMessages[messageIndex];
  }, 2400);
  try {
    const response = await fetch("/api/roast", requestOptions);
    const body = await response.json();
    if (!response.ok) throw new Error(apiErrorMessage(body.detail));
    renderResult(body);
  } catch (error) {
    setLoading(false);
    showError(error instanceof Error ? error.message : "Terjadi kesalahan. Coba lagi.");
  } finally {
    window.clearInterval(messageTimer);
  }
});

updateGithubPreview();
updatePersonaSelection();
updateSpiceSelection();
