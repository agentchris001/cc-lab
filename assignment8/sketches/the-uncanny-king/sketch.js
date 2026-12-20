function setup() {
  let canvas = createCanvas(400, 600);
  canvas.parent("sketch-holder");
  angleMode(DEGREES);
}

function draw() {
  background(230);
  drawLowerBody();
  drawUpperBody();
  drawHead();
}

function drawHead() {
  noStroke();

  fill(232, 93, 53);
  ellipse(200, 91, 120, 92);
  ellipse(200, 138, 150, 130);

  fill(255, 215, 0);
  beginShape();
  vertex(163, 55); 
  vertex(163, 24); 
  vertex(182, 29); 
  vertex(200, 22); 
  vertex(213, 29); 
  vertex(236, 24); 
  vertex(236, 55); 
  endShape(CLOSE);

  ellipse(164, 13, 5.5, 5.5);
  ellipse(200, 12, 9, 9);
  ellipse(236, 13, 5.5, 5.5);

  fill(255, 215, 0);
  ellipse(177, 105, 18);
  ellipse(225, 105, 18);
  
  fill(232, 93, 53); 
  ellipse(179, 102, 9);
  ellipse(225, 102, 9);

  fill(255, 215, 0);
  ellipse(200, 159, 32, 32); 
  fill(232, 93, 53);
  ellipse(200, 165, 25, 15);

  noFill();
  stroke(255, 215, 0);
  strokeWeight(3);
  arc(177, 100, 24, 12, 180, 360);
  arc(225, 100, 24, 12, 180, 360);
  arc(200, 193, 24, 10, 0, 180);
  noStroke();
}

function drawUpperBody() {
  noStroke();

  let mainOrange = color(232, 93, 53);
  let darkOrange = color(195, 65, 30);
  let tummyColor = color(245, 130, 35);

  fill(darkOrange);
  ellipse(117, 245, 30, 30);
  
  push();
  translate(89, 288);
  rotate(21.317);
  ellipse(0, 0, 50, 87);
  pop();

  fill(mainOrange);
  beginShape();
  vertex(179, 202);
  vertex(101, 271);
  vertex(86, 379);
  vertex(89, 393);
  vertex(106, 404);
  vertex(270, 409);
  vertex(278, 408);
  vertex(284, 398);
  vertex(275, 277);
  vertex(264, 225);
  vertex(254, 199);
  vertex(243, 190);
  endShape(CLOSE);

  fill(tummyColor);
  ellipse(119, 340, 97, 137);
	
  fill(darkOrange);
  beginShape();
  vertex(60, 333);
  vertex(69, 338);
  vertex(67, 348);
  vertex(75, 341);
  vertex(84, 347);
  vertex(80, 337);
  vertex(88, 329);
  vertex(77, 331);
  vertex(72, 321);
  vertex(70, 331);
  endShape(CLOSE);

  fill(darkOrange);
  ellipse(219, 286, 49, 49);
  ellipse(202, 310, 37, 37);

  push();
  translate(178, 329);
  rotate(334.645);
  ellipse(0, 0, 59, 27);
  pop();

  beginShape();
  vertex(143, 354);
  vertex(147, 343);
  vertex(158, 343);
  vertex(149, 337);
  vertex(152, 327);
  vertex(143, 335);
  vertex(135, 327);
  vertex(138, 337);
  vertex(129, 343);
  vertex(140, 343);
  endShape(CLOSE);
}

function drawLowerBody() {
  noStroke();

  let mainOrange = color(232, 93, 53);
  let darkOrange = color(195, 65, 30);
  let bgColor = color(230);

  fill(darkOrange);
  ellipse(200, 412, 156, 43);

  fill(bgColor);
  ellipse(200, 424, 49, 14);

  fill(darkOrange);
  ellipse(260, 559, 20, 90);
  fill(bgColor);
  ellipse(263, 559, 3, 48);

  fill(darkOrange);
  ellipse(138, 559, 20, 90);
  fill(bgColor);
  ellipse(141, 553, 6, 48);

  fill(mainOrange);
  ellipse(134, 508, 22, 16);

  fill(mainOrange);
  push();
  translate(261, 508);
  rotate(11.123);
  ellipse(0, 0, 22, 17);
  pop();

  fill(darkOrange);
  push();
  translate(258, 471);
  rotate(5.269);
  ellipse(0, 0, 20, 79);
  pop();

  fill(darkOrange);
  ellipse(134, 471, 18, 79);

  fill(mainOrange);
  push();
  translate(134, 431);
  rotate(345.771);
  ellipse(0, 0, 22, 17);
  pop();

  fill(mainOrange);
  push();
  translate(254, 436);
  rotate(11.123);
  ellipse(0, 0, 22, 17);
  pop();
}