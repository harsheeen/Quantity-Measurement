function applyConversion(value, convObj) {
  // validate input
  if (isNaN(value)) {
    throw new Error("Invalid number");
  }

  // same unit case
  if (!convObj || (convObj.factor === 1 && convObj.formula === null)) {
    return value;
  }

  // factor-based conversion
  if (convObj.factor !== null) {
    return parseFloat((value * convObj.factor).toFixed(6));
  }

  // formula-based conversion
  try {
    const expr = convObj.formula.replace("x", value);
    return parseFloat(eval(expr).toFixed(6));
  } catch (err) {
    throw new Error("Bad formula");
  }
}