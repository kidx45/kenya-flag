const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Draw the three main bands and the thin white dividers of the Kenya flag.
const flagWidth = canvas.width;
const flagHeight = flagWidth * (2 / 3);
const flagTop = (canvas.height - flagHeight) / 2;
const unitHeight = flagHeight / 20;

const flagBands = [
  { color: "#000000", height: 6 },
  { color: "#FFFFFF", height: 1 },
  { color: "#BB0000", height: 6 },
  { color: "#FFFFFF", height: 1 },
  { color: "#006600", height: 6 },
];

let bandTop = flagTop;
flagBands.forEach((band) => {
  const bandHeight = band.height * unitHeight;
  ctx.fillStyle = band.color;
  ctx.fillRect(0, bandTop, flagWidth, bandHeight);
  bandTop += bandHeight;
});
