const panels = [...document.querySelectorAll("[data-panel]")];
const stateButtons = [...document.querySelectorAll(".state-nav [data-show]")];
const stateNumbers = { vacio: "01", cargando: "02", respuesta: "03", error: "04", persona: "05" };
let loadingTimer;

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

document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-show], [data-flow]");
  if (!control) return;

  if (control.dataset.flow) {
    startFlow(control.dataset.flow);
  } else {
    showState(control.dataset.show);
  }
});
