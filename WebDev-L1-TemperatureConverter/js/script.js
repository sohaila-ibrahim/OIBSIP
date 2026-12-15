/** @format */

const ABSOLUTE_ZERO_C = -273.15;

const tempInput = document.getElementById("temp");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const errorBox = document.getElementById("error");
const resultsBox = document.getElementById("results");
const statusBox = document.getElementById("status");
const unitRadios = document.querySelectorAll('input[name="unit"]');

const outputs = {
  C: { card: document.getElementById("cardC"), value: document.getElementById("outC"), symbol: "°C" },
  F: { card: document.getElementById("cardF"), value: document.getElementById("outF"), symbol: "°F" },
  K: { card: document.getElementById("cardK"), value: document.getElementById("outK"), symbol: "K" },
};

function getSelectedUnit() {
  return document.querySelector('input[name="unit"]:checked').value;
}

// Rounds to 2 decimals and avoids showing "-0.00"
function formatValue(number) {
  const rounded = Math.round(number * 100) / 100;
  return (rounded === 0 ? 0 : rounded).toFixed(2);
}

function describeTemperature(celsius) {
  if (celsius <= 0) return "❄️ Freezing";
  if (celsius <= 15) return "🧥 Cold";
  if (celsius <= 25) return "🌤️ Mild";
  if (celsius <= 35) return "☀️ Warm";
  return "🔥 Hot";
}

function showError(message) {
  resultsBox.hidden = true;
  errorBox.textContent = message;
  errorBox.hidden = false;
  tempInput.classList.add("invalid");
  tempInput.setAttribute("aria-invalid", "true");
}

function clearError() {
  errorBox.hidden = true;
  errorBox.textContent = "";
  tempInput.classList.remove("invalid");
  tempInput.removeAttribute("aria-invalid");
}

// Real-time validation: runs while the user is typing
tempInput.addEventListener("input", function () {
  const raw = tempInput.value.trim();
  resultsBox.hidden = true;

  // Allows only digits, one dot and an optional leading minus
  if (raw !== "" && !/^-?\d*\.?\d*$/.test(raw)) {
    showError("Numbers only, please (e.g. 25 or -10.5).");
  } else {
    clearError();
  }
});

function convert() {
  clearError();

  const raw = tempInput.value.trim();

  if (raw === "") {
    showError("Please enter a temperature value.");
    return;
  }

  const value = Number(raw);

  if (!Number.isFinite(value)) {
    showError("Please enter a valid number (e.g. 25 or -10.5).");
    return;
  }

  const unit = getSelectedUnit();

  // Convert the input to Celsius first
  let celsius;
  if (unit === "C") {
    celsius = value;
  } else if (unit === "F") {
    celsius = ((value - 32) * 5) / 9;
  } else {
    celsius = value - 273.15;
  }

  // Absolute zero check (tiny tolerance avoids floating-point false alarms)
  if (celsius < ABSOLUTE_ZERO_C - 1e-9) {
    showError("Below absolute zero! The lowest possible temperature is -273.15 °C (-459.67 °F or 0 K).");
    return;
  }

  const values = {
    C: celsius,
    F: (celsius * 9) / 5 + 32,
    K: celsius + 273.15,
  };

  Object.keys(outputs).forEach(function (key) {
    outputs[key].value.textContent = formatValue(values[key]) + " " + outputs[key].symbol;
    outputs[key].card.classList.toggle("source", key === unit);
  });

  statusBox.textContent = describeTemperature(celsius);
  resultsBox.hidden = false;
}

function resetAll() {
  tempInput.value = "";
  document.getElementById("unitC").checked = true;
  clearError();
  resultsBox.hidden = true;
  tempInput.focus();
}

convertBtn.addEventListener("click", convert);
resetBtn.addEventListener("click", resetAll);

tempInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") convert();
});

// If a result is on screen and the unit changes, update it
unitRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    if (!resultsBox.hidden) convert();
  });
});
