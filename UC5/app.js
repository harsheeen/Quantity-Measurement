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
    // attach events (empty for now)
    attachEventListeners();

    // ✅ UC3 TEST: fetch units and log
    const units = await getUnits("Length");
    console.log("Units:", units);

    // load default units (placeholder for now)
    await loadUnits("Length");

    // set default UI state
    const firstType = document.querySelector(".type-card");
    const firstAction = document.querySelector(".action-btn");

    if (firstType) firstType.classList.add("active");
    if (firstAction) firstAction.classList.add("active");

    // hide operators initially
    toggleOperators(false);

    // load history (placeholder)
    await loadHistory();
    await saveHistory({
  type: "Length",
  action: "Conversion",
  expression: "1 m → km",
  result: "0.001",
  timestamp: new Date().toISOString()
});

  } catch (err) {
    console.error("Init error:", err);
    alert("Server unavailable");
  }
  
});


// --- helper functions (minimal for now) ---

function attachEventListeners() {
  // will be implemented later (UC15+)
}

async function loadUnits(type) {
  console.log("Load units for:", type);
}

async function loadHistory() {
  console.log("Load history");
}

function toggleOperators(show) {
  const el = document.querySelector("#operator-selector");
  if (el) {
    el.style.display = show ? "flex" : "none";
  }
}
