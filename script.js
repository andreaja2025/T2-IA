const panels = [...document.querySelectorAll("[data-panel]")];
const stateButtons = [...document.querySelectorAll(".state-nav [data-show]")];
const stateNumbers = { vacio: "01", cargando: "02", respuesta: "03", error: "04", persona: "05" };
const hero = document.querySelector(".hero");
const companion = document.querySelector("#scroll-companion");
const companionMessage = document.querySelector("#companion-message");
const companionSections = [...document.querySelectorAll("[data-companion-message]")];
let loadingTimer;
let companionTimer;
let scrollFramePending = false;
let currentCompanionMessage = "";

function showState(state) {
  window.clearTimeout(loadingTimer);
  document.body.dataset.state = state;
  document.querySelector("#state-index").textContent = stateNumbers[state];
  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== state;
  });
  stateButtons.forEach((button) => {
    if (button.dataset.show === state) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

function startFlow(destination) {
  showState("cargando");
  loadingTimer = window.setTimeout(() => showState(destination), 1800);
}

function updateCompanion() {
  const shouldFollow = window.scrollY > 80;
  companion.hidden = !shouldFollow;

  if (!shouldFollow) {
    companion.classList.remove("is-speaking");
    window.clearTimeout(companionTimer);
    currentCompanionMessage = "";
    return;
  }

  const readingLine = window.innerHeight * 0.55;
  const activeSection = companionSections.reduce((closest, section) => {
    const bounds = section.getBoundingClientRect();
    const distance = readingLine < bounds.top
      ? bounds.top - readingLine
      : readingLine > bounds.bottom
        ? readingLine - bounds.bottom
        : 0;
    return !closest || distance < closest.distance
      ? { section, distance }
      : closest;
  }, null);

  const message = activeSection.section.dataset.companionMessage;
  if (message === currentCompanionMessage) return;

  currentCompanionMessage = message;
  companionMessage.textContent = message;
  companion.classList.remove("is-speaking");
  window.clearTimeout(companionTimer);
  window.requestAnimationFrame(() => {
    if (!companion.hidden && currentCompanionMessage === message) {
      companion.classList.add("is-speaking");
    }
  });
  companionTimer = window.setTimeout(() => {
    companion.classList.remove("is-speaking");
  }, 2300);
}

window.addEventListener("scroll", () => {
  if (scrollFramePending) return;
  scrollFramePending = true;
  window.requestAnimationFrame(() => {
    scrollFramePending = false;
    updateCompanion();
  });
}, { passive: true });

window.addEventListener("resize", updateCompanion);
updateCompanion();

document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-show], [data-flow]");
  if (!control) return;

  if (control.dataset.flow) {
    startFlow(control.dataset.flow);
  } else {
    showState(control.dataset.show);
  }
});
