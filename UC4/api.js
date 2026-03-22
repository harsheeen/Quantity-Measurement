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