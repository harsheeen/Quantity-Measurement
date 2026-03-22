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