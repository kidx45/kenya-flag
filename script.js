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

// Build the emblem's shield from nested oval shapes.
const centerX = flagWidth / 2;
const centerY = canvas.height / 2;
const emblemScale = flagWidth / 240;

const drawOval = (
  centerOffsetX,
  radiusX,
  radiusY,
  color,
  centerOffsetY = 0,
  startAngle = 0,
  endAngle = Math.PI * 2,
  loop = false
) => {
  ctx.beginPath();
  ctx.ellipse(
    centerX + centerOffsetX * emblemScale,
    centerY + centerOffsetY * emblemScale,
    radiusX * emblemScale,
    radiusY * emblemScale,
    0,
    startAngle,
    endAngle,
    loop
  );
  ctx.fillStyle = color;
  ctx.fill();
};

// Draw mirrored spear shafts and oval heads behind the emblem.
const drawSpear = (spearHeadX, spearHeadY, spearAngle) => {
  ctx.save();
  ctx.translate(spearHeadX, spearHeadY);
  ctx.rotate(spearAngle);
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 0.25 * emblemScale;
  ctx.fillRect(-1 * emblemScale, 12 * emblemScale, 2 * emblemScale, 100 * emblemScale);
  ctx.strokeRect(-1 * emblemScale, 12 * emblemScale, 2 * emblemScale, 100 * emblemScale);
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(
    spearHeadX,
    spearHeadY,
    3 * emblemScale,
    13 * emblemScale,
    spearAngle,
    0,
    Math.PI * 2,
  );
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 0.25 * emblemScale;
  ctx.stroke();
};

drawSpear(centerX + 30 * emblemScale, centerY - 40 * emblemScale, Math.PI / 6);
drawSpear(centerX - 30 * emblemScale, centerY - 40 * emblemScale, -Math.PI / 6);

drawOval(0, 24, 48, "#BB0000");

// Keep the black side ovals inside the red base so their outer edges follow its curve.
ctx.save();
ctx.beginPath();
ctx.ellipse(centerX, centerY, 24 * emblemScale, 48 * emblemScale, 0, 0, Math.PI * 2);
ctx.clip();
drawOval(-18, 6, 32, "#000000");
drawOval(18, 6, 32, "#000000");
ctx.restore();

// Add red ovals above and below the center, with paired white ovals clipped inside.
[-24, 24].forEach((centerOffsetY) => {
  drawOval(0, 10, 24, "#BB0000", centerOffsetY);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(
    centerX,
    centerY + centerOffsetY * emblemScale,
    10 * emblemScale,
    24 * emblemScale,
    0,
    0,
    Math.PI * 2,
  );
  ctx.clip();
  drawOval(-1, 3, 20, "#FFFFFF", centerOffsetY + Math.sign(centerOffsetY) * 3, -Math.PI / 2, Math.PI / 2, true);
  drawOval(1, 3, 20, "#FFFFFF", centerOffsetY + Math.sign(centerOffsetY) * 3, Math.PI / 2, (Math.PI * 3) / 2, true);
  ctx.restore();
});

drawOval(0, 4, 6, "#FFFFFF");


