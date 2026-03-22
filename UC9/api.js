// api.js

const BASE_URL = "http://localhost:3000";


// UC3 - Fetch Units by Type
async function getUnits(type) {
  try {
    const res = await fetch(`${BASE_URL}/units?type=${type}`);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return await res.json();

  } catch (err) {
    console.error("getUnits error:", err);
    return [];
  }
}


// UC4 - Fetch Conversion Record
async function getConversion(from, to) {
  try {
    // same unit shortcut
    if (from === to) {
      return { from, to, factor: 1, formula: null };
    }

    const res = await fetch(
      `${BASE_URL}/conversions?from=${from}&to=${to}`
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();

    if (!data.length) {
      throw new Error("No conversion found");
    }

    return data[0];

  } catch (err) {
    console.error("getConversion error:", err);
    throw err;
  }
}


// UC5 - Save to History
async function saveHistory(record) {
  try {
    const res = await fetch(`${BASE_URL}/history`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(record)
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return await res.json();

  } catch (err) {
    console.error("saveHistory error:", err);
    // do NOT throw (non-critical)
  }
}


// UC6 - Load History
async function getHistory() {
  try {
    const res = await fetch(
      `${BASE_URL}/history?_sort=timestamp&_order=desc`
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return await res.json();

  } catch (err) {
    console.error("getHistory error:", err);
    return [];
  }
}