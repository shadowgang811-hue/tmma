const views = [...document.querySelectorAll("[data-view]")];

function showView(name) {
  views.forEach((view) => view.classList.toggle("is-active", view.dataset.view === name));
  document.querySelectorAll("[data-role]").forEach((button) => button.classList.remove("is-selected"));
  const note = document.querySelector("[data-role-note]");
  if (note) note.textContent = "Select an option to continue. Registration comes in the next setup stage.";
}

document.querySelectorAll("[data-show]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.show));
});

document.querySelectorAll("[data-home]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showView("home");
  });
});

document.querySelectorAll("[data-role]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-role]").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    if (button.dataset.role === "Store") {
      showView("store-create");
      return;
    }
    const note = document.querySelector("[data-role-note]");
    note.textContent = button.dataset.role + " selected. This account setup will be built after the Store foundation.";
  });
});

const storeForm = document.querySelector("[data-store-form]");
if (storeForm) {
  storeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(storeForm);
    const password = data.get("password");
    const confirmation = data.get("confirmPassword");
    const note = document.querySelector("[data-store-note]");
    if (password !== confirmation) {
      note.textContent = "The passwords do not match. Please check and try again.";
      document.querySelector("#chair-confirm").focus();
      return;
    }
    const storeName = String(data.get("storeName")).trim();
    const market = String(data.get("market")).trim();
    const location = String(data.get("location")).trim();
    const chairName = String(data.get("chairName")).trim();
    document.querySelector("[data-dashboard-store]").textContent = storeName;
    document.querySelector("[data-dashboard-location]").textContent = market + " · " + location;
    document.querySelector("[data-dashboard-chair]").textContent = chairName;
    document.querySelector("[data-chair-initials]").textContent = chairName.split(/\\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    document.querySelector("[data-committee-count]").textContent = "0";
    document.querySelector("[data-trader-count]").textContent = "0";
    showView("chair-dashboard");
  });
}

document.querySelectorAll("[data-dashboard-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.dashboardAction === "committee" ? "committee member" : "trader";
    const message = action === "committee member"
      ? "Committee member onboarding will be connected to verified member accounts."
      : "Trader onboarding will be connected to verified member accounts.";
    const note = document.querySelector(".dashboard-preview-note");
    note.textContent = message + " This dashboard is currently a design preview.";
  });
});

const instructionForm = document.querySelector("[data-instruction-form]");
if (instructionForm) {
  instructionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const field = instructionForm.elements.instruction;
    const value = field.value.trim();
    if (!value) return;
    const feed = document.querySelector("[data-instruction-feed]");
    const item = document.createElement("p");
    item.className = "instruction-preview";
    item.textContent = value;
    feed.replaceChildren(item);
    field.value = "";
    document.querySelector(".dashboard-preview-note").textContent = "Instruction preview only. It has not been delivered to committee members.";
  });
}

const loginForm = document.querySelector("[data-login-form]");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("[data-login-note]");
    note.textContent = "The login screen is ready as a design. Secure account authentication has not been connected yet.";
  });
}

document.querySelector("[data-year]").textContent = new Date().getFullYear();



if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("MTMM offline support could not be registered:", error);
    });
  });
}
