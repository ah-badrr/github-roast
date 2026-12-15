const form = document.querySelector("#roast-form");
const modeTabs = [...document.querySelectorAll(".mode-tab")];
const githubPanel = document.querySelector("#github-panel");
const cvPanel = document.querySelector("#cv-panel");
const cvText = document.querySelector("#cv-text");
const cvFile = document.querySelector("#cv-file");
const fileName = document.querySelector("#file-name");
const charCount = document.querySelector("#char-count");
const submitButton = document.querySelector("#submit-button");
const submitLabel = document.querySelector("#submit-label");
const errorMessage = document.querySelector("#error-message");
const emptyState = document.querySelector("#empty-state");
const loadingState = document.querySelector("#loading-state");
const loadingMessage = document.querySelector("#loading-message");
const resultContent = document.querySelector("#result-content");

let activeMode = "github";
const loadingMessages = [
  "Mengukur jumlah TODO yang tak pernah disentuh.",
  "Membaca README yang isinya cuma judul.",
  "Mencari kata 'passionate' untuk ke-47 kalinya.",
  "Menyeduh kopi untuk reviewer yang sudah lelah.",
];

modeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeMode = tab.dataset.mode;
    const githubSelected = activeMode === "github";
    githubPanel.classList.toggle("hidden", !githubSelected);
    cvPanel.classList.toggle("hidden", githubSelected);
    modeTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("bg-acid", selected);
      item.classList.toggle("text-ink", selected);
      item.classList.toggle("text-zinc-400", !selected);
      item.setAttribute("aria-selected", String(selected));
    });
    hideError();
  });
});

document.querySelectorAll('input[name="spice"]').forEach((input) => {
  input.addEventListener("change", () => {
    document.querySelectorAll(".spice-choice").forEach((choice) => {
      const selected = choice.querySelector("input").checked;
      choice.classList.toggle("border-lime-400/70", selected);
      choice.classList.toggle("bg-lime-400/5", selected);
    });
  });
});
document.querySelector('input[name="spice"]:checked').dispatchEvent(new Event("change"));

cvText.addEventListener("input", () => {
  charCount.textContent = `${cvText.value.length} / 4000`;
});
cvFile.addEventListener("change", () => {
  const file = cvFile.files[0];
  fileName.textContent = file ? `📎 ${file.name}` : "";
  fileName.classList.toggle("hidden", !file);
});

function hideError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  submitLabel.textContent = isLoading ? "Tahan mental..." : "Roast profilku";
  emptyState.classList.toggle("hidden", isLoading || resultContent.childElementCount > 0);
  loadingState.classList.toggle("hidden", !isLoading);
  resultContent.classList.toggle("hidden", isLoading || resultContent.childElementCount === 0);
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function renderResult(result) {
  resultContent.replaceChildren();
  const heading = document.createElement("div");
  heading.className = "mb-6 flex items-start justify-between gap-4 border-b border-line pb-5";
  const titleWrap = document.createElement("div");
  titleWrap.append(
    makeElement("p", "text-xs font-semibold uppercase tracking-[0.18em] text-lime-300", "HASIL ROAST"),
    makeElement("h2", "mt-2 font-display text-2xl font-bold", result.julukan),
  );
  const score = document.createElement("div");
  score.className = "shrink-0 rounded-xl border border-lime-400/20 bg-lime-400/5 px-3 py-2 text-center";
  score.append(
    makeElement("span", "block font-display text-2xl font-bold text-acid", `${result.skor_kelayakan}`),
    makeElement("span", "block text-[10px] uppercase tracking-wider text-zinc-500", "skor / 100"),
  );
  heading.append(titleWrap, score);

  const mainRoast = document.createElement("div");
  mainRoast.className = "mb-5 rounded-xl border border-orange-400/10 bg-orange-400/[0.04] p-4";
  mainRoast.append(
    makeElement("h3", "mb-2 text-sm font-semibold text-orange-200", "🔥 Roast utama"),
    makeElement("p", "text-sm leading-6 text-zinc-300", result.roasting_utama),
  );

  const columns = document.createElement("div");
  columns.className = "grid gap-5 sm:grid-cols-2";
  const sins = document.createElement("div");
  sins.append(makeElement("h3", "mb-3 text-sm font-semibold text-zinc-100", "🚩 Poin dosa"));
  const sinList = document.createElement("ul");
  sinList.className = "space-y-2";
  result.poin_dosa.forEach((item) => {
    sinList.append(makeElement("li", "flex gap-2 text-sm leading-5 text-zinc-400", `• ${item}`));
  });
  sins.append(sinList);

  const advice = document.createElement("div");
  advice.append(makeElement("h3", "mb-3 text-sm font-semibold text-zinc-100", "🛠️ Saran tobat"));
  const adviceList = document.createElement("ul");
  adviceList.className = "space-y-2";
  result.saran_tobat.forEach((item) => {
    adviceList.append(makeElement("li", "flex gap-2 text-sm leading-5 text-zinc-400", `→ ${item}`));
  });
  advice.append(adviceList);
  columns.append(sins, advice);

  const rejection = document.createElement("div");
  rejection.className = "mt-5 rounded-xl border border-line bg-black/20 p-4";
  rejection.append(
    makeElement("h3", "mb-2 text-sm font-semibold text-zinc-200", "💌 Email dari HRD (katanya)"),
    makeElement("p", "text-sm leading-6 text-zinc-400", result.fake_rejection),
  );
  resultContent.append(heading, mainRoast, columns, rejection);
  setLoading(false);
}

function apiErrorMessage(detail) {
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join(", ");
  return "Request gagal. Periksa input lalu coba lagi.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideError();
  resultContent.replaceChildren();
  const spiceLevel = Number(document.querySelector('input[name="spice"]:checked').value);
  const payload = {
    mode: activeMode,
    input_data: activeMode === "github"
      ? document.querySelector("#github-username").value.trim()
      : cvText.value,
    persona: document.querySelector("#persona").value,
    spice_level: spiceLevel,
  };

  let requestOptions;
  if (activeMode === "cv" && cvFile.files[0]) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => formData.append(key, value));
    formData.append("file", cvFile.files[0]);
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
