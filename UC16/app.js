// app.js

// global state
const state = {
  type: "Length",
  action: "Conversion",
  fromVal: null,
  fromUnit: "",
  toVal: null,
  toUnit: "",
  operator: "+"
};


// main entry point
document.addEventListener("DOMContentLoaded", async () => {
  try {
    attachEventListeners();

    // load default units
    await loadUnits("Length");

    // set default UI state
    const firstType = document.querySelector(".type-card");
    const firstAction = document.querySelector(".action-btn");

    if (firstType) firstType.classList.add("active");
    if (firstAction) firstAction.classList.add("active");

    // hide operators initially
    toggleOperators(false);

    // load history (UC6)
    await loadHistory();

  } catch (err) {
    console.error("Init error:", err);
    alert("Server unavailable");
  }
});


// ================= UC15 =================
function attachEventListeners() {
  const typeSelector = document.querySelector("#type-selector");
  const fromInput = document.querySelector("#from-input");
  const toInput = document.querySelector("#to-input");
  const fromSelect = document.querySelector("#from-unit");
  const toSelect = document.querySelector("#to-unit");

  document.querySelectorAll(".type-card").forEach(card => {
    card.addEventListener("click", async () => {

      // update state
      state.type = card.dataset.type;

      // set active UI
      setActive(typeSelector, card, ".type-card");

      // reset inputs + result
      fromInput.value = "";
      toInput.value = "";
      showResult(0, "");

      // reload units
      const units = await getUnits(state.type);
      populateDropdown(fromSelect, units);
      populateDropdown(toSelect, units);

      // reset unit selections
      state.fromUnit = "";
      state.toUnit = "";
    });
  });
  const actionSelector = document.querySelector("#action-selector");

document.querySelectorAll(".action-btn").forEach(btn => {
  btn.addEventListener("click", () => {

    // 1. update state
    state.action = btn.dataset.action;

    // 2. set active UI
    setActive(actionSelector, btn, ".action-btn");

    // 3. toggle operators (only for Arithmetic)
    toggleOperators(state.action === "Arithmetic");

    // 4. reset result
    showResult(0, "");
  });
});
}


// ================= UC2 helper =================
async function loadUnits(type) {
  const units = await getUnits(type);

  const fromSelect = document.querySelector("#from-unit");
  const toSelect = document.querySelector("#to-unit");

  populateDropdown(fromSelect, units);
  populateDropdown(toSelect, units);
}


// ================= UC6 =================
async function loadHistory() {
  const records = await getHistory();
  console.log("History:", records);
}


// ================= UI helper =================
function toggleOperators(show) {
  const el = document.querySelector("#operator-selector");
  if (el) {
    el.style.display = show ? "flex" : "none";
  }
}