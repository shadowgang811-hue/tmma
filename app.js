const views = [...document.querySelectorAll("[data-view]")];

function showView(name) {
  views.forEach((view) => view.classList.toggle("is-active", view.dataset.view === name));
  const storeSetupActive = name === "store-create";
  const chairDashboardActive = name === "chair-dashboard";
  document.body.classList.toggle("store-setup-body", storeSetupActive);
  document.querySelector(".app-shell")?.classList.toggle("store-setup-mode", storeSetupActive);
  document.body.classList.toggle("chair-dashboard-body", chairDashboardActive);
  document.querySelector(".app-shell")?.classList.toggle("chair-dashboard-mode", chairDashboardActive);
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
      setStoreWizardStep(1);
      showView("store-create");
      return;
    }
    const note = document.querySelector("[data-role-note]");
    note.textContent = button.dataset.role + " selected. This account setup will be built after the Store foundation.";
  });
});

const storeForm = document.querySelector("[data-store-form]");
let storeWizardStep = 1;
let storePhotoData = "";
let chairPhotoData = "";

async function prepareImage(file, maxDimension) {
  if (!file || !file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  if (typeof createImageBitmap !== "function") {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read that image."));
      reader.readAsDataURL(file);
    });
  }
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.82);
}

function bindPhotoUpload(inputSelector, previewSelector, nameSelector, maxDimension, onReady) {
  const input = document.querySelector(inputSelector);
  const preview = document.querySelector(previewSelector);
  if (!input || !preview) return;
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const imageData = await prepareImage(file, maxDimension);
      preview.querySelector("img").src = imageData;
      preview.hidden = false;
      const name = document.querySelector(nameSelector);
      if (name) name.textContent = file.name;
      onReady(imageData);
    } catch (error) {
      input.value = "";
      const note = document.querySelector("[data-store-note]");
      if (note) note.textContent = error.message || "That image could not be uploaded. Please try another.";
    }
  });
}

bindPhotoUpload("#store-photo", "[data-store-photo-preview]", "[data-store-photo-name]", 1600, (image) => {
  storePhotoData = image;
  document.querySelector(".store-setup-photo").style.backgroundImage = `url("${image}")`;
});
bindPhotoUpload("#chair-photo", "[data-chair-photo-preview]", "[data-chair-photo-name]", 640, (image) => {
  chairPhotoData = image;
});
function setStoreWizardStep(step) {
  storeWizardStep = step;
  document.querySelectorAll("[data-wizard-step]").forEach((section) => {
    const active = Number(section.dataset.wizardStep) === step;
    section.hidden = !active;
    section.classList.toggle("is-current", active);
    section.querySelectorAll("input").forEach((input) => { input.required = active; });
  });
  const progress = document.querySelector("[data-wizard-progress]");
  if (progress) progress.textContent = step === 1 ? "01" : "02";
}
setStoreWizardStep(1);
const storeNext = document.querySelector("[data-store-next]");
if (storeNext) storeNext.addEventListener("click", () => {
  const name = document.querySelector("#store-name");
  const location = document.querySelector("#store-location");
  if (!name || !location) return;
  if (!name.reportValidity()) return;
  if (!location.reportValidity()) return;
  setStoreWizardStep(2);
  document.querySelector("#chair-name")?.focus();
});
const storeBack = document.querySelector("[data-store-back]");
if (storeBack) storeBack.addEventListener("click", () => setStoreWizardStep(1));
if (storeForm) {
  storeForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(storeForm);
    const password = data.get("password");
    const note = document.querySelector("[data-store-note]");
    if (password.length < 8) {
      note.textContent = "Please use a password with at least 8 characters.";
      document.querySelector("#chair-password").focus();
      return;
    }
    const storeName = String(data.get("storeName")).trim();
    const location = String(data.get("location")).trim();
    const chairName = String(data.get("chairName")).trim();
    const chairGender = String(data.get("chairGender"));
    document.querySelector("[data-chair-title]").textContent = chairGender === "female" ? "MRS CHAIRPERSON" : "MR CHAIRMAN";
    document.querySelector("[data-dashboard-store]").textContent = storeName;
    document.querySelector("[data-dashboard-location]").textContent = location;
    document.querySelector("[data-dashboard-chair]").textContent = chairName;
    document.querySelector("[data-chair-initials]").textContent = chairName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    const cover = document.querySelector(".dashboard-store-cover");
    if (storePhotoData && cover) cover.style.backgroundImage = `linear-gradient(90deg,rgba(8,20,14,.82),rgba(8,20,14,.42)),url("${storePhotoData}")`;
    const chairPhoto = document.querySelector("[data-dashboard-chair-photo]");
    const chairInitials = document.querySelector("[data-chair-initials]");
    if (chairPhotoData && chairPhoto) {
      chairPhoto.src = chairPhotoData;
      chairPhoto.hidden = false;
      chairInitials.hidden = true;
    } else if (chairPhoto) {
      chairPhoto.hidden = true;
      chairInitials.hidden = false;
    }
    document.querySelector("[data-committee-count]").textContent = "0";
    document.querySelector("[data-trader-count]").textContent = "0";
    showView("chair-dashboard");
  });
}

let onboardingRole = "trader";
document.querySelectorAll("[data-dashboard-action]").forEach((button) => {
  button.addEventListener("click", () => {
    onboardingRole = button.dataset.dashboardAction;
    document.querySelector("[data-onboard-title]").textContent = onboardingRole === "committee" ? "Add committee member" : "Onboard trader";
    document.querySelector("[data-onboard-panel]").hidden = false;
    document.querySelector("#member-name").focus();
  });
});
const onboardingForm = document.querySelector("[data-onboard-form]");
if (onboardingForm) {
  onboardingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = onboardingForm.elements.memberName.value.trim();
    const phone = onboardingForm.elements.memberPhone.value.trim();
    if (!name || !phone) return;
    const card = document.createElement("div");
    card.className = "member-row";
    const identity = document.createElement("div");
    const person = document.createElement("strong");
    person.textContent = name;
    const contact = document.createElement("small");
    contact.textContent = phone + (onboardingRole === "committee" ? " · Committee" : " · Trader");
    identity.append(person, contact);
    const status = document.createElement("span");
    status.className = "member-status";
    status.textContent = onboardingRole === "trader" ? "Awaiting check-in" : "Added to preview";
    card.append(identity, status);
    document.querySelector("[data-member-list]").append(card);
    if (onboardingRole === "committee") {
      const count = document.querySelector("[data-committee-count]");
      count.textContent = String(Number(count.textContent) + 1);
    } else {
      const count = document.querySelector("[data-trader-count]");
      count.textContent = String(Number(count.textContent) + 1);
      const empty = document.querySelector("[data-presence-empty]");
      if (empty) empty.hidden = true;
    }
    onboardingForm.reset();
    document.querySelector("[data-onboard-panel]").hidden = true;
    document.querySelector(".dashboard-preview-note").textContent = "Member added to this temporary preview only. No account invitation has been sent.";
  });
}
const cancelOnboarding = document.querySelector("[data-onboard-cancel]");
if (cancelOnboarding) cancelOnboarding.addEventListener("click", () => {
  document.querySelector("[data-onboard-panel]").hidden = true;
  onboardingForm.reset();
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
