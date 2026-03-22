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

    // load history
    await loadHistory();

  } catch (err) {
    console.error("Init error:", err);
    alert("Server unavailable");
  }
});


// --- helper functions (minimal for now) ---

function attachEventListeners() {
  // will be fully implemented in UC15+
}

async function loadUnits(type) {
  // temporary placeholder
  console.log("Load units for:", type);
}

async function loadHistory() {
  // temporary placeholder
  console.log("Load history");
}

function toggleOperators(show) {
  const el = document.querySelector("#operator-selector");
  if (el) el.style.display = show ? "flex" : "none";
}