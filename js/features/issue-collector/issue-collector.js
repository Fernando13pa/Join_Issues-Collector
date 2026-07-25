const REQUEST_DAILY_LIMIT = 10;

/**
 * Returns a stable local date key used for the visual daily counter.
 * The authoritative request limit must still be enforced by n8n.
 * @returns {string}
 */
function getCollectorDateKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Reads today's authoritative request total from Firebase.
 * n8n increments this value after processing an incoming email.
 * @returns {Promise<number>}
 */
async function getRequestCounter() {
  const dateKey = getCollectorDateKey();
  const url = `${API_CONFIG.BASE_URL}/emailQuota/${dateKey}/_total.json`;
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Firebase responded with ${response.status}`);
    const value = Number(await response.json());
    return Number.isFinite(value) ? Math.max(0, value) : 0;
  } catch (error) {
    console.error("Could not read the request quota from Firebase.", error);
    return 0;
  }
}

/**
 * Updates counters shown on stakeholder pages.
 * @param {number} count
 */
function renderRequestCounter(count) {
  const output = document.getElementById("request-count");
  if (output) output.textContent = String(count);
}

/**
 * Sends the stakeholder CTA to the limit page once the daily limit is reached.
 * @param {number} count
 */
function redirectCtaIfLimitReached(count) {
  if (document.body.dataset.collectorPage !== "stakeholder") return;
  const cta = document.querySelector(".stakeholder-cta");
  if (cta && count >= REQUEST_DAILY_LIMIT) {
    cta.href = "stakeholder-limit.html";
  }
}

/**
 * Removes the intro overlay after its animation has completed.
 */
function initCollectorIntro() {
  const intro = document.getElementById("collector-intro");
  if (!intro) return;
  intro.addEventListener("animationend", (event) => {
    if (event.animationName === "collector-intro-out") intro.remove();
  });
}

/**
 * Reads the collector inbox address from the page configuration.
 * @returns {string}
 */
function getCollectorInboxAddress() {
  return document.querySelector('meta[name="collector-inbox-address"]')?.content.trim() || "";
}

/**
 * Builds a mailto: URL from the form fields, so the request is sent as a
 * real email through the visitor's own email client (Gmail Trigger then
 * picks it up exactly like any other stakeholder email).
 * @param {HTMLFormElement} form
 * @returns {string}
 */
function buildMailtoUrl(form) {
  const data = new FormData(form);
  const to = String(data.get("to") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const message = String(data.get("message") || "").trim();
  const params = new URLSearchParams({ subject, body: message });
  return `mailto:${to}?${params.toString()}`;
}

/**
 * Displays feedback below the desktop send button.
 * @param {HTMLElement} status
 * @param {string} message
 * @param {boolean} success
 */
function setEmailStatus(status, message, success = false) {
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("success", success);
}

/**
 * Opens the visitor's own email client with a prefilled request, so the
 * message is sent as a real email (picked up by the Gmail Trigger flow).
 * @param {SubmitEvent} event
 */
function submitEmailRequest(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const status = document.getElementById("email-status");
  if (!form.checkValidity()) {
    form.reportValidity();
    setEmailStatus(status, "Please complete all required fields.");
    return;
  }

  const inboxAddress = getCollectorInboxAddress();
  if (!inboxAddress) {
    setEmailStatus(status, "The collector inbox address has not been configured yet.");
    return;
  }

  setEmailStatus(status, "Opening your email app…");
  window.location.href = buildMailtoUrl(form);

  form.reset();
  setTimeout(() => {
    window.location.href = ROUTES.WELCOME;
  }, 1200);
}

/**
 * Initializes the stakeholder email form.
 */
function initEmailRequestForm() {
  const form = document.getElementById("email-request-form");
  if (form) form.addEventListener("submit", submitEmailRequest);
}

document.addEventListener("DOMContentLoaded", async () => {
  initCollectorIntro();
  initEmailRequestForm();
  const requestCount = await getRequestCounter();
  renderRequestCounter(requestCount);
  redirectCtaIfLimitReached(requestCount);
});
