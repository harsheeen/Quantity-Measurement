function populateDropdown(selectEl, units) {
  // safety check
  if (!selectEl) {
    console.warn("Dropdown element not found");
    return;
  }

  // clear existing options
  selectEl.innerHTML = "";

  // add default option
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = "-- Select Unit --";
  defaultOpt.disabled = true;
  defaultOpt.selected = true;

  selectEl.appendChild(defaultOpt);

  // add units
  units.forEach(u => {
    const opt = document.createElement("option");
    opt.value = u.symbol;
    opt.textContent = `${u.label} (${u.symbol})`;
    selectEl.appendChild(opt);
  });
}

function setActive(parentEl, clickedEl, childSelector) {
  // safety check
  if (!parentEl) return;

  // remove active from all children
  parentEl.querySelectorAll(childSelector).forEach(el => {
    el.classList.remove("active");
  });

  // add active to clicked
  clickedEl.classList.add("active");
}

function showResult(value, unitSymbol) {
  const valueEl = document.querySelector("#result-value");
  const unitEl = document.querySelector("#result-unit");

  // safety check
  if (!valueEl || !unitEl) return;

  // handle null
  if (value === null || value === undefined) {
    valueEl.textContent = "—";
    unitEl.textContent = "";
    return;
  }

  // update UI
  valueEl.textContent = value;
  unitEl.textContent = unitSymbol;

  // highlight animation
  valueEl.classList.add("highlight");

  setTimeout(() => {
    valueEl.classList.remove("highlight");
  }, 1500);
}

function toggleOperators(show) {
  const el = document.querySelector("#operator-selector");

  // safety check
  if (!el) {
    console.warn("Operator selector not found");
    return;
  }

  el.style.display = show ? "flex" : "none";
}

function renderHistory(records) {
  const list = document.querySelector("#history-list");

  // safety check
  if (!list) return;

  // clear existing
  list.innerHTML = "";

  // empty case
  if (!records || !records.length) {
    list.innerHTML = "<li>No history yet.</li>";
    return;
  }

  // build list
  records.forEach(r => {
    const li = document.createElement("li");

    li.textContent = `${r.expression} = ${r.result} (${new Date(r.timestamp).toLocaleString()})`;

    list.appendChild(li);
  });
}