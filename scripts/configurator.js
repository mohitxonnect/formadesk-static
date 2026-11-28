(() => {
  "use strict";

  const stage = document.querySelector("#product-stage");
  if (!stage) return;

  const finishes = {
    walnut: { name: "Smoked Walnut", color: "#66442f" },
    oak: { name: "Natural Oak", color: "#c2a073" },
    ash: { name: "Matte Ash", color: "#b8b2a1" },
  };
  const sizes = {
    "48": { label: "COMPACT", price: 1399, capacity: 275 },
    "60": { label: "CLASSIC", price: 1599, capacity: 310 },
    "72": { label: "STUDIO", price: 1799, capacity: 350 },
  };

  const finishButtons = [...document.querySelectorAll(".swatch[data-finish]")];
  const sizeButtons = [...document.querySelectorAll(".size-option[data-size]")];
  const finishName = document.querySelector("#finish-name");
  const stageFinishLabel = document.querySelector("#stage-finish-label");
  const stageFinishDot = document.querySelector("#stage-finish-dot");
  const stageSizeLabel = document.querySelector("#stage-size-label");
  const priceValue = document.querySelector("#price-value");
  const capacityValue = document.querySelector("#capacity-value");

  function updateConfiguration() {
    const finish = finishes[stage.dataset.finish];
    const size = sizes[stage.dataset.size];
    if (!finish || !size) return;

    finishName.textContent = finish.name;
    stageFinishLabel.textContent = finish.name;
    stageFinishDot.style.backgroundColor = finish.color;
    stageSizeLabel.textContent = `${stage.dataset.size}" / ${size.label}`;
    priceValue.textContent = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(size.price);
    capacityValue.textContent = `${size.capacity} lb`;
    stage.setAttribute(
      "aria-label",
      `FormaDesk Pro, ${stage.dataset.size}-inch desk in ${finish.name}`,
    );
  }

  finishButtons.forEach((button) => {
    button.addEventListener("click", () => {
      stage.dataset.finish = button.dataset.finish;
      finishButtons.forEach((option) => {
        const selected = option === button;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      updateConfiguration();
    });
  });

  sizeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      stage.dataset.size = button.dataset.size;
      sizeButtons.forEach((option) => {
        const selected = option === button;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      updateConfiguration();
    });
  });

  updateConfiguration();
})();
