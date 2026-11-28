(() => {
  "use strict";

  const metricInputs = document.querySelector("#metric-inputs");
  const imperialInputs = document.querySelector("#imperial-inputs");
  const heightCm = document.querySelector("#height-cm");
  const heightFeet = document.querySelector("#height-feet");
  const heightInches = document.querySelector("#height-inches");
  const sittingHeight = document.querySelector("#sitting-height");
  const standingHeight = document.querySelector("#standing-height");
  const eyeHeight = document.querySelector("#eye-height");
  const help = document.querySelector("#height-help");
  const unitButtons = [...document.querySelectorAll(".unit-button")];
  if (!metricInputs || !imperialInputs) return;

  let unit = "cm";

  function setHeightError(message) {
    help.textContent = message;
    help.classList.toggle("is-error", Boolean(message));
  }

  function updateRecommendations() {
    let centimeters;
    if (unit === "cm") {
      centimeters = Number(heightCm.value);
    } else {
      const feet = Number(heightFeet.value);
      const inches = Number(heightInches.value);
      centimeters = Math.round((feet * 12 + inches) * 2.54);
    }

    if (!Number.isFinite(centimeters) || centimeters < 120 || centimeters > 220) {
      setHeightError("Enter a height between 120 and 220 cm.");
      return;
    }

    setHeightError("");
    sittingHeight.value = String(Math.round(centimeters * 0.245));
    standingHeight.value = String(Math.round(centimeters * 0.625));
    eyeHeight.value = String(Math.round(centimeters * 0.925));
  }

  unitButtons.forEach((button) => {
    button.addEventListener("click", () => {
      unit = button.dataset.unit;
      unitButtons.forEach((option) => {
        const selected = option === button;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      metricInputs.hidden = unit !== "cm";
      imperialInputs.hidden = unit !== "ft";
      help.textContent = unit === "cm"
        ? "Enter a height between 120 and 220 cm."
        : "Enter a height between 4 ft 0 in and 7 ft 2 in.";
      updateRecommendations();
    });
  });

  [heightCm, heightFeet, heightInches].forEach((input) => {
    input.addEventListener("input", updateRecommendations);
    input.addEventListener("change", updateRecommendations);
  });

  updateRecommendations();
})();
