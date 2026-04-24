const filters = {
  brightness: { value: 100, unit: "%", min: 0, max: 200 },
  contrast: { value: 100, unit: "%", min: 0, max: 200 },
  exposure: { value: 0, unit: "", min: -100, max: 100 },
  saturation: { value: 100, unit: "%", min: 0, max: 200 },
  hueRotation: { value: 0, unit: "deg", min: 0, max: 360 },
  blur: { value: 0, unit: "px", min: 0, max: 10 },
  grayscale: { value: 0, unit: "%", min: 0, max: 100 },
  sepia: { value: 0, unit: "%", min: 0, max: 100 },
  opacity: { value: 100, unit: "%", min: 0, max: 100 },
};

const filterContainer = document.querySelector(".filters");
const imageCanvas = document.getElementById("image-canvas");
const imageInput = document.getElementById("image-input");
const resetBtn = document.getElementById("reset-btn");
const downloadBtn = document.getElementById("download-btn");
const canvasCtx = imageCanvas.getContext("2d");

let file = null;
let image = null;

/* =========================
   Create Filter UI
========================= */
function createFilterElement(name, unit, value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const label = document.createElement("label");
  label.innerText = name;

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  const valueLabel = document.createElement("span");
  valueLabel.innerText = `${value}${unit}`;

  input.addEventListener("input", (e) => {
    filters[name].value = e.target.value;
    valueLabel.innerText = `${e.target.value}${unit}`;
    applyFilters();
  });

  div.appendChild(label);
  div.appendChild(input);
  div.appendChild(valueLabel);

  return div;
}

/* =========================
   Generate Filters
========================= */
Object.keys(filters).forEach((key) => {
  const f = filters[key];
  const el = createFilterElement(
    key,
    f.unit,
    f.value,
    f.min,
    f.max
  );
  filterContainer.appendChild(el);
});

/* =========================
   Load Image
========================= */
imageInput.addEventListener("change", (e) => {
  file = e.target.files[0];
  if (!file) return;

  const placeholder = document.querySelector(".placeholder");
  placeholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = function () {
    image = img;

    imageCanvas.width = img.width;
    imageCanvas.height = img.height;

    canvasCtx.drawImage(img, 0, 0);
  };
});

/* =========================
   Apply Filters
========================= */
function applyFilters() {
  if (!image) return;

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  let filterString = `
    brightness(${filters.brightness.value}%)
    contrast(${filters.contrast.value}%)
    saturate(${filters.saturation.value}%)
    hue-rotate(${filters.hueRotation.value}deg)
    blur(${filters.blur.value}px)
    grayscale(${filters.grayscale.value}%)
    sepia(${filters.sepia.value}%)
    opacity(${filters.opacity.value}%)
  `;

  // Simulate exposure
  if (filters.exposure.value !== 0) {
    const exposureFactor = 1 + filters.exposure.value / 100;
    filterString += ` brightness(${exposureFactor})`;
  }

  canvasCtx.filter = filterString;
  canvasCtx.drawImage(image, 0, 0);
}

/* =========================
   Reset Filters
========================= */
resetBtn.addEventListener("click", () => {
  if (!image) return;

  // Reset filter values
  Object.keys(filters).forEach((key) => {
    filters[key].value =
      key === "exposure"
        ? 0
        : filters[key].unit === "%"
        ? 100
        : 0;
  });

  // Reset sliders + labels
  document.querySelectorAll("input[type='range']").forEach((input) => {
    const name = input.id;
    input.value = filters[name].value;

    const valueLabel = input.parentElement.querySelector("span");
    if (valueLabel) {
      valueLabel.innerText = `${filters[name].value}${filters[name].unit}`;
    }
  });

  // 🔥 IMPORTANT: Remove all filters
  canvasCtx.filter = "none";

  // Clear canvas
  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  // Draw original image
  canvasCtx.drawImage(image, 0, 0);
});

/* =========================
   Download Image
========================= */
downloadBtn.addEventListener("click", () => {
  if (!image) return;

  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imageCanvas.toDataURL();
  link.click();
});