let eyeX = 200, eyeY = 200, faceSize = 240;

let leftEyeX = 150, leftEyeY = 170;
let rightEyeX = 250, rightEyeY = 170;
let socketRadius = 25, pupilRadius = 10;  

let noseX = 200, noseY = 215, hourHand = 20, minuteHand = 35;
let hourAngle = 0, minuteAngle = 0;

function setup() {
   let canvas = createCanvas(400, 400);
    canvas.parent("sketch-holder");
  angleMode(DEGREES);   
  randomizeClockNose(); 
}

function draw() {
  background(255, 255, 255);
    
  // 1. Face
  fill(70, 130, 180); 
  noStroke();
  ellipse(eyeX, eyeY, faceSize);

  fill(255);
  ellipse(leftEyeX, leftEyeY, socketRadius * 2);
  ellipse(rightEyeX, rightEyeY, socketRadius * 2);

  let leftPupilX = map(mouseX, 0, width, leftEyeX - 10, leftEyeX + 10);
  let leftPupilY = map(mouseY, 0, height, leftEyeY - 10, leftEyeY + 10);
  
  fill(30);
  noStroke();
  ellipse(leftPupilX, leftPupilY, pupilRadius * 2);

  let rightPupilX = map(mouseX, 0, width, rightEyeX - 10, rightEyeX + 10);
  let rightPupilY = map(mouseY, 0, height, rightEyeY - 10, rightEyeY + 10);
  
  fill(30);
  ellipse(rightPupilX, rightPupilY, pupilRadius * 2);

  push();
  translate(noseX, noseY);

  push();
  rotate(hourAngle);
  stroke(30);
  strokeWeight(5);
  strokeCap(ROUND);
  line(0, 0, 0, -hourHand);
  pop();

  push();
  rotate(minuteAngle);
  stroke(30);
  strokeWeight(3);
  strokeCap(ROUND);
  line(0, 0, 0, -minuteHand);
  pop();

  fill(220, 50, 50);
  noStroke();
  ellipse(0, 0, 7, 7);

  pop();
}

function mousePressed() {
  randomizeClockNose();
}

function keyPressed() {
  randomizeClockNose();
}

function randomizeClockNose() {
  hourAngle = random(360);
  minuteAngle = random(360);
}