let spacing = 40;
let cols = 15;
let rows = 15;

let animOffset = 0;
let animSpeed = 0.15;

let isBurgundyMode = false;
let colorProgress = 0;

let heartCoords = [ //{column, row}
  { c: 1, r: 4 }, { c: 1, r: 5 }, { c: 1, r: 6 },
  { c: 2, r: 2 }, { c: 2, r: 3 }, { c: 2, r: 4 }, { c: 2, r: 5 }, { c: 2, r: 6 }, { c: 2, r: 7 }, { c: 2, r: 8 },
  { c: 3, r: 1 }, { c: 3, r: 2 }, { c: 3, r: 3 }, { c: 3, r: 4 }, { c: 3, r: 5 }, { c: 3, r: 6 }, { c: 3, r: 7 }, { c: 3, r: 8 }, { c: 3, r: 9 },
  { c: 4, r: 1 }, { c: 4, r: 2 }, { c: 4, r: 3 }, { c: 4, r: 4 }, { c: 4, r: 5 }, { c: 4, r: 6 }, { c: 4, r: 7 }, { c: 4, r: 8 }, { c: 4, r: 9 }, { c: 4, r: 10 },
  { c: 5, r: 1 }, { c: 5, r: 2 }, { c: 5, r: 3 }, { c: 5, r: 4 }, { c: 5, r: 5 }, { c: 5, r: 6 }, { c: 5, r: 7 }, { c: 5, r: 8 }, { c: 5, r: 9 }, { c: 5, r: 10 }, { c: 5, r: 11 },
  { c: 6, r: 2 }, { c: 6, r: 3 }, { c: 6, r: 4 }, { c: 6, r: 5 }, { c: 6, r: 6 }, { c: 6, r: 7 }, { c: 6, r: 8 }, { c: 6, r: 9 }, { c: 6, r: 10 }, { c: 6, r: 11 }, { c: 6, r: 12 },
  { c: 7, r: 3 }, { c: 7, r: 4 }, { c: 7, r: 5 }, { c: 7, r: 6 }, { c: 7, r: 7 }, { c: 7, r: 8 }, { c: 7, r: 9 }, { c: 7, r: 10 }, { c: 7, r: 11 }, { c: 7, r: 12 }, { c: 7, r: 13 },
  { c: 8, r: 2 }, { c: 8, r: 3 }, { c: 8, r: 4 }, { c: 8, r: 5 }, { c: 8, r: 6 }, { c: 8, r: 7 }, { c: 8, r: 8 }, { c: 8, r: 9 }, { c: 8, r: 10 }, { c: 8, r: 11 }, { c: 8, r: 12 },
  { c: 9, r: 1 }, { c: 9, r: 2 }, { c: 9, r: 3 }, { c: 9, r: 4 }, { c: 9, r: 5 }, { c: 9, r: 6 }, { c: 9, r: 7 }, { c: 9, r: 8 }, { c: 9, r: 9 }, { c: 9, r: 10 }, { c: 9, r: 11 },
  { c: 10, r: 1 }, { c: 10, r: 2 }, { c: 10, r: 3 }, { c: 10, r: 4 }, { c: 10, r: 5 }, { c: 10, r: 6 }, { c: 10, r: 7 }, { c: 10, r: 8 }, { c: 10, r: 9 }, { c: 10, r: 10 },
  { c: 11, r: 1 }, { c: 11, r: 2 }, { c: 11, r: 3 }, { c: 11, r: 4 }, { c: 11, r: 5 }, { c: 11, r: 6 }, { c: 11, r: 7 }, { c: 11, r: 8 }, { c: 11, r: 9 },
  { c: 12, r: 2 }, { c: 12, r: 3 }, { c: 12, r: 4 }, { c: 12, r: 5 }, { c: 12, r: 6 }, { c: 12, r: 7 }, { c: 12, r: 8 },
  { c: 13, r: 4 }, { c: 13, r: 5 }, { c: 13, r: 6 }
];

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
}

function draw() {
  background(30);
  noStroke();

  animOffset += animSpeed;

  if (animOffset > 6 || animOffset < 0) {
    animSpeed = -animSpeed;
  }

  let targetProgress = isBurgundyMode ? 1.0 : 0;
  colorProgress = lerp(colorProgress, targetProgress, 0.05);

  let black = color(0);
  let burgundy = color(128, 0, 32);
  let currentFillColor = lerpColor(black, burgundy, colorProgress);
  fill(currentFillColor);

  let normalDiameter = 32;
  let heartDiameter = 40;

  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      let x = col * spacing + spacing / 2;
      let y = row * spacing + spacing / 2;
      let isHeart = isCoordinateInHeart(col, row, heartCoords);
      let currentDiameter = isHeart ? heartDiameter : normalDiameter;
      if ((col + row) % 2 === 0) {
        currentDiameter += animOffset;
      } else {
        currentDiameter -= animOffset;
      }
      ellipse(x, y, currentDiameter, currentDiameter);
    }
  }
}

function mousePressed() {
  isBurgundyMode = !isBurgundyMode;
  if (isBurgundyMode) {
    animSpeed = (animSpeed > 0) ? 0.02 : -0.02;
  } else {
    animSpeed = (animSpeed > 0) ? 0.15 : -0.15;
  }
}

function isCoordinateInHeart(c, r, coords) {
  for (let i = 0; i < coords.length; i++) {
    if (coords[i].c === c && coords[i].r === r) {
      return true;
    }
  }
  return false;
}