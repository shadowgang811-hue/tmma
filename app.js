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
    const note = document.querySelector("[data-role-note]");
    note.textContent = button.dataset.role + " selected. The registration form for this account type is the next build stage.";
  });
});

const loginForm = document.querySelector("[data-login-form]");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("[data-login-note]");
    note.textContent = "The login screen is ready as a design. Secure account authentication has not been connected yet.";
  });
}

document.querySelector("[data-year]").textContent = new Date().getFullYear();


// Installable app support. The browser controls the native install prompt.
let deferredInstallPrompt = null;
const installButton = document.querySelector("[data-install]");
const installHelp = document.querySelector("[data-install-help]");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton?.classList.add("is-available");
});

installButton?.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    installHelp.textContent = choice.outcome === "accepted"
      ? "TMMA is being added to your device."
      : "You can install TMMA whenever you're ready.";
    deferredInstallPrompt = null;
    installButton.classList.remove("is-available");
    return;
  }

  installHelp.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
    ? "To install: tap the Share button in Safari, then choose 'Add to Home Screen'."
    : "To install: open your browser menu and choose 'Install TMMA' or 'Add to Home screen'.";
});

window.addEventListener("appinstalled", () => {
  installHelp.textContent = "TMMA has been installed on this device.";
  installButton?.classList.remove("is-available");
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("TMMA offline support could not be registered:", error);
    });
  });
}
