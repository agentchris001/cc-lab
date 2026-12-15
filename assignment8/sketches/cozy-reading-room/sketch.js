function setup() {
	let canvas = createCanvas(400, 400);
    canvas.parent("sketch-holder");
	background(255);
	noStroke();
}

function draw() {
//frame within a frame = room itself; back wall
	fill(80, 95, 50);
	rect(100, 60, 200, 160);

//ceiling 
	fill(95, 110, 65);
	quad(0, 0, 400, 0, 300, 60, 100, 60);

//floor
	fill(140, 110, 70);
	quad(0, 400, 400, 400, 300, 220, 100, 220);

//left and right walls
	fill(100, 120, 60);
	quad(0, 0, 100, 60, 100, 220, 0, 400);
	quad(400, 0, 300, 60, 300, 220, 400, 400);

//window
	push();
	stroke('white');
	fill(25, 35, 50);
	rect(135, 90, 130, 100);
	pop();

//busy city 
	fill(255, 220, 100);
	rect(150, 105, 8, 8);
	rect(225, 100, 7, 7);
	rect(245, 140, 6, 6);
	rect(165, 160, 5, 5);
	rect(210, 175, 8, 8);

//left bookshelf
	fill(92, 60, 35); 
	rect(30, 120, 55, 150);

//shelves
	fill(65, 42, 25);
	rect(30, 160, 55, 6);
	rect(30, 205, 55, 6);
	rect(30, 250, 55, 6);

//top
	fill(115, 78, 45);
	rect(27, 115, 61, 8);

//side edge
	fill(70, 45, 28);
	rect(30, 120, 5, 150);

//right bookshelf
	fill(92, 60, 35); 
	rect(315, 120, 55, 150);

//shelves
	fill(65, 42, 25);
	rect(315, 160, 55, 6);
	rect(315, 205, 55, 6);
	rect(315, 250, 55, 6);

//top
	fill(115, 78, 45);
	rect(312, 115, 61, 8);

//side
	fill(70, 45, 28);
	rect(365, 120, 5, 150);

//light
	push();
	fill(255, 170, 50, 35);
	ellipse(200, 170, 130, 120);
	blendMode(BLEND);
	pop();

	push();
	translate(200, 75);
//hanging wire
	stroke(60, 45, 30);
	strokeWeight(3);
	line(0, -20, 0, 25);
//lamp body
	noStroke();
	fill(245, 160, 50);
	quad(-25, 25, 25, 25, 17, 45, -17, 45);
//light bulb
	fill(255, 220, 120);
	ellipse(0, 30, 12, 12);
	pop();

//table
	push();
	translate(200, 285);
//table base
	fill(75, 45, 25);
	rect(-18, 5, 36, 65, 8);
//tabletop edge
	fill(75, 45, 25);
	ellipse(0, 5, 145, 45);
//tabletop
	fill(105, 68, 35);
	ellipse(0, 0, 145, 40);
	pop();

//book
	push();
	translate(200, 275);
	rotate(QUARTER_PI / 2);
	fill(245, 235, 210);
//left page
	rect(-32, -15, 32, 30, 3);
//right page
	rect(0, -15, 32, 30, 3);
//middle of book
	stroke(150, 130, 110);
	line(0, -14, 0, 14);
	noStroke();
	pop();

//"isabella pan"
	push();
	translate(200, 235);
//legs
	fill('purple');
	rect(-14, 55, 12, 65, 6);
	rect(2, 55, 12, 65, 6);
//head
	fill(210, 170, 135);
	ellipse(0, 0, 30, 30);
//body
	fill('pink');
	rect(-15, 15, 30, 45, 8);
//left arm
	push();
	rotate((QUARTER_PI / 2));
	rect(-30, 25, 12, 40, 6);
	pop();
//right arm
	push();
	rotate(-(QUARTER_PI / 2));
	rect(18, 25, 12, 40, 6);
	pop();
//pop to close off translation for isabella
	pop();
}