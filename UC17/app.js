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


// ================= INIT =================
document.addEventListener("DOMContentLoaded", async () => {
  try {
    attachEventListeners();

    await loadUnits("Length");

    const firstType = document.querySelector(".type-card");
    const firstAction = document.querySelector(".action-btn");

    if (firstType) firstType.classList.add("active");
    if (firstAction) firstAction.classList.add("active");

    toggleOperators(false);

    await loadHistory();

  } catch (err) {
    console.error("Init error:", err);
    alert("Server unavailable");
  }
});


// ================= UC17 =================
async function calculate() {
  try {
    // basic validation
    if (
      state.fromVal === null ||
      state.fromVal === "" ||
      state.fromUnit === "" ||
      state.toUnit === ""
    ) return;

    // extra validation for comparison/arithmetic
    if (
      state.action !== "Conversion" &&
      (state.toVal === null || state.toVal === "")
    ) return;

    let result;

    // ===== Conversion =====
    if (state.action === "Conversion") {
      const conv = await getConversion(state.fromUnit, state.toUnit);
      result = applyConversion(parseFloat(state.fromVal), conv);
      showResult(result, state.toUnit);
    }

    // ===== Comparison =====
    else if (state.action === "Comparison") {
      const conv = await getConversion(state.fromUnit, state.toUnit);
      const base1 = applyConversion(parseFloat(state.fromVal), conv);
      const base2 = parseFloat(state.toVal);

      result = compareValues(
        state.fromVal,
        state.fromUnit,
        state.toVal,
        state.toUnit,
        base1,
        base2
      );

      showResult(result, "");
    }

    // ===== Arithmetic =====
    else if (state.action === "Arithmetic") {
      const conv = await getConversion(state.toUnit, state.fromUnit);
      const v2norm = applyConversion(parseFloat(state.toVal), conv);

      result = performArithmetic(
        parseFloat(state.fromVal),
        v2norm,
        state.operator
      );

      showResult(result, state.fromUnit);
    }

    // ===== Save History =====
    const record = {
      type: state.type,
      action: state.action,
      expression:
        state.action === "Conversion"
          ? `${state.fromVal} ${state.fromUnit} → ${state.toUnit}`
          : `${state.fromVal} ${state.fromUnit} ${state.operator} ${state.toVal} ${state.toUnit}`,
      result: result,
      timestamp: new Date().toISOString()
    };

    await saveHistory(record);

    const records = await getHistory();
    renderHistory(records);

  } catch (e) {
    showResult("Error: " + e.message, "");
  }
}


// ================= UC15 + UC16 + UC17 EVENTS =================
function attachEventListeners() {
  const typeSelector = document.querySelector("#type-selector");
  const actionSelector = document.querySelector("#action-selector");

  const fromInput = document.querySelector("#from-input");
  const toInput = document.querySelector("#to-input");
  const fromSelect = document.querySelector("#from-unit");
  const toSelect = document.querySelector("#to-unit");

  // ===== UC15: Type Click =====
  document.querySelectorAll(".type-card").forEach(card => {
    card.addEventListener("click", async () => {
      state.type = card.dataset.type;

      setActive(typeSelector, card, ".type-card");

      fromInput.value = "";
      toInput.value = "";
      showResult(0, "");

      const units = await getUnits(state.type);
      populateDropdown(fromSelect, units);
      populateDropdown(toSelect, units);

      state.fromUnit = "";
      state.toUnit = "";
    });
  });

  // ===== UC16: Action Click =====
  document.querySelectorAll(".action-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.action = btn.dataset.action;

      setActive(actionSelector, btn, ".action-btn");

      toggleOperators(state.action === "Arithmetic");

      showResult(0, "");
    });
  });

  // ===== UC17: Inputs =====
  fromInput.addEventListener("input", () => {
    state.fromVal = fromInput.value;
    calculate();
  });

  toInput.addEventListener("input", () => {
    state.toVal = toInput.value;
    calculate();
  });

  fromSelect.addEventListener("change", () => {
    state.fromUnit = fromSelect.value;
    calculate();
  });

  toSelect.addEventListener("change", () => {
    state.toUnit = toSelect.value;
    calculate();
  });
}


// ================= UC2 =================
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
  renderHistory(records);
}


// ================= UI =================
function toggleOperators(show) {
  const el = document.querySelector("#operator-selector");
  if (el) {
    el.style.display = show ? "flex" : "none";
  }
}