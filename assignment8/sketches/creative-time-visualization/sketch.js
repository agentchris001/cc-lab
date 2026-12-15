let rippleX = 0;
let rippleY = 0;
let rippleSize = 0;
let isRippling = false; 

let rewindOffset = 0;   
let lastClickTime = 0;  

let cx, cy;
let clockRadius = 270;
let frameWeight = 10;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  angleMode(DEGREES);

  cx = width / 2;
  cy = height / 2;
}

function draw() {
  background(0);

  if (millis() - lastClickTime > 5000) {
    rewindOffset = lerp(rewindOffset, 0, 0.05); 
  }

  let h = hour();
  let m = minute();
  let s = second();

  let realTotalSeconds = (h % 12) * 3600 + m * 60 + s;
  let displaySeconds = realTotalSeconds - rewindOffset;

  let secAngle = displaySeconds * 6;          
  let minAngle = displaySeconds * 0.1;        
  let hourAngle = displaySeconds * (1 / 120); 

  fill(0, 70, 255);
  noStroke();
  circle(cx, cy, clockRadius * 2);

  if (isRippling) {
    let opacity = map(rippleSize, 0, 200, 255, 0);

    noStroke();

	 push();
	 blendMode(HARD_LIGHT);
    fill(220, 47, 47, opacity);
    circle(rippleX, rippleY, rippleSize);

    fill(242, 138, 20, opacity * 0.7);
    circle(rippleX, rippleY, rippleSize * 0.7);

    fill(248, 255, 6, opacity * 0.4);
    circle(rippleX, rippleY, rippleSize * 0.4);
	 pop();

    rippleSize += 3;
    if (rippleSize > 200) {
      isRippling = false;
    }
  }

  stroke(255, 253, 238);
  strokeWeight(7);

  for (let i = 0; i < 12; i++) {
    push();
      translate(cx, cy);
      rotate(i * 30);
      line(0, -clockRadius, 0, -clockRadius + 28);
    pop();
  }

  stroke(255, 253, 238);
  strokeWeight(frameWeight);
  noFill();
  circle(cx, cy, clockRadius * 2);

  strokeCap(ROUND);

  push();
    translate(cx, cy);
    rotate(hourAngle);
    stroke(255, 110, 0);
    strokeWeight(8);
    line(0, 0, 0, -130);
  pop();

  push();
    translate(cx, cy);
    rotate(minAngle);
    stroke(255, 110, 0);
    strokeWeight(5);
    line(0, 0, 0, -200);
  pop();

  push();
    translate(cx, cy);
    rotate(secAngle);
    stroke(255, 253, 238);
    strokeWeight(2.5);
    line(0, 0, 0, -220);
  pop();

  fill(255, 253, 238);
  noStroke();
  circle(cx, cy, 12);
}

function mousePressed() {
  let d = dist(mouseX, mouseY, cx, cy);
  if (d < clockRadius) {
    rippleX = mouseX;
    rippleY = mouseY;
    rippleSize = 10;
    isRippling = true;
    rewindOffset += 10;
    lastClickTime = millis();
  }
}