//this sketch is a visualization of my third to last week of marathon training before my 1st marathon here in nyc 11/01/2026

let img, currentDay = 1, ripples = [], tileSize = 8, artWidth = 600;
let trainingData = [
	//october 11
	{day: 1, date: "sun", label: "mile1", pace: 668, elev: 17, steps: 20686},
	{day: 1, date: "sun", label: "mile2", pace: 617, elev: -25, steps: 20686},
	{day: 1, date: "sun", label: "mile3", pace: 626, elev: 0, steps: 20686},
	{day: 1, date: "sun", label: "mile4", pace: 607, elev: 0, steps: 20686},
	{day: 1, date: "sun", label: "mile5", pace: 587, elev: 1, steps: 20686},
	{day: 1, date: "sun", label: "mile6", pace: 682, elev: -2, steps: 20686},
	{day: 1, date: "sun", label: "mile7", pace: 639, elev: 0, steps: 20686},

	//october 12
	{day: 2, date: "mon", label: "restDay", pace: 0, elev: 0, steps: 8155},

	//october 13
	{day: 3, date: "tue", label: "mile1", pace: 649, elev: 11, steps: 14124},
	{day: 3, date: "tue", label: "mile2", pace: 679, elev: -2, steps: 14124},
	{day: 3, date: "tue", label: "mile3", pace: 646, elev: -3, steps: 14124},
	{day: 3, date: "tue", label: "mile4", pace: 685, elev: 2, steps: 14124},
	{day: 3, date: "tue", label: "mile5", pace: 665, elev: -1, steps: 14124},
	{day: 3, date: "tue", label: "mile6", pace: 662, elev: 1, steps: 14124},

	//october 14
	{day: 4, date: "wed", label: "mile1", pace: 596, elev: -1, steps: 17123},
	{day: 4, date: "wed", label: "mile2", pace: 626, elev: -1, steps: 17123},
	{day: 4, date: "wed", label: "mile3", pace: 592, elev: 1, steps: 17123},
	{day: 4, date: "wed", label: "mile4", pace: 720, elev: -3, steps: 17123},
	{day: 4, date: "wed", label: "mile5", pace: 777, elev: 0, steps: 17123},
	{day: 4, date: "wed", label: "mile6", pace: 631, elev: 4, steps: 17123},
	{day: 4, date: "wed", label: "mile7", pace: 644, elev: -3, steps: 17123},
	{day: 4, date: "wed", label: "mile8", pace: 728, elev: 2, steps: 17123},

	//october 15
	{day: 5, date: "thu", label: "mile1", pace: 649, elev: -11, steps: 35267},
	{day: 5, date: "thu", label: "mile2", pace: 679, elev: -10, steps: 35267},
	{day: 5, date: "thu", label: "mile3", pace: 662, elev: 3, steps: 35267},
	{day: 5, date: "thu", label: "mile4", pace: 671, elev: 5, steps: 35267},
	{day: 5, date: "thu", label: "mile5", pace: 688, elev: -8, steps: 35267},
	{day: 5, date: "thu", label: "mile6", pace: 657, elev: 10, steps: 35267},
	{day: 5, date: "thu", label: "mile7", pace: 861, elev: 113, steps: 35267},
	{day: 5, date: "thu", label: "mile8", pace: 742, elev: -58, steps: 35267},
	{day: 5, date: "thu", label: "mile9", pace: 875, elev: 22, steps: 35267},
	{day: 5, date: "thu", label: "mile10", pace: 884, elev: -66, steps: 35267},
	{day: 5, date: "thu", label: "mile11", pace: 920, elev: 118, steps: 35267},
	{day: 5, date: "thu", label: "mile12", pace: 709, elev: -114, steps: 35267},
	{day: 5, date: "thu", label: "mile13", pace: 825, elev: -19, steps: 35267},
	{day: 5, date: "thu", label: "mile14", pace: 766, elev: 37, steps: 35267},
	{day: 5, date: "thu", label: "mile15", pace: 732, elev: -33, steps: 35267},
	{day: 5, date: "thu", label: "mile16", pace: 777, elev: 120, steps: 35267},
	{day: 5, date: "thu", label: "mile17", pace: 749, elev: -86, steps: 35267},
	{day: 5, date: "thu", label: "mile18", pace: 718, elev: -21, steps: 35267},
	{day: 5, date: "thu", label: "mile19", pace: 793, elev: -6, steps: 35267},

	 //october 16
	{day: 6, date: "fri", label: "restDay", pace: 0, elev: 0, steps: 4421},

	//october 17
	{day: 7, date: "sat", label: "restDay", pace: 0, elev: 0, steps: 11516}
];

function setup() {
    let canvas = createCanvas(750, 800);
    canvas.parent("sketch-holder");

    describe("An orange tiled image on a dark background with animated coral and blue ripples. A sidebar displays the selected training day, activity, average running pace, and total daily steps.");

    rectMode(CENTER);

    loadImage("sketches/nyc-marathon-training/images/tcsLibBW.png", (loadedImg) => {
        img = loadedImg;
        img.resize(600, height);
    });
}



function draw() {
  background(15, 15, 25); 
  if (!img) return; 
  let dayEntries = trainingData.filter(d => d.day === currentDay);
  let avgPace = 0;
  let maxElev = 0;
  let isRest = (dayEntries.length === 1 && dayEntries[0].label === "restDay");
  
  if (!isRest) {
    let totalPace = 0;
    for (let i = 0; i < dayEntries.length; i++) {
      totalPace += dayEntries[i].pace;
      if (abs(dayEntries[i].elev) > maxElev) {
        maxElev = abs(dayEntries[i].elev);
      }
    }
    avgPace = totalPace / dayEntries.length;
  }

  for (let x = tileSize / 2; x < artWidth; x += tileSize) {
    for (let y = tileSize / 2; y < height; y += tileSize) {
      
      let c = img.get(x, y);
      let b = brightness(c);
      
      let tileColor = color(255, 100, 50); //corral orange
      let scaleFactor = (b < 50) ? 0.6 : 0.8;
      
      for (let r of ripples) {
        for (let ringR of r.rings) {
          if (ringR >= 0 && abs(dist(x, y, r.x, r.y) - ringR) < 8) {
            if (!r.isRest) {
              tileColor = color('Coral');
              scaleFactor = 1.0 + (maxElev / 300); 
            } else {
              tileColor = color('DodgerBlue');
              scaleFactor = 0.9;
            }
          }
        }
      }
      
      fill(tileColor);
      noStroke();
      rect(x, y, tileSize * scaleFactor, tileSize * scaleFactor, 2);
    }
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    let r = ripples[i];
    let allRingsFinished = true;
    
    for (let j = 0; j < r.rings.length; j++) {
      r.rings[j] += r.speed;
      if (r.rings[j] < r.maxRadius) {
        allRingsFinished = false;
      }
    }
    
    if (allRingsFinished) {
      ripples.splice(i, 1); 
    }
  }

  drawSidebar(artWidth, dayEntries, isRest, avgPace);
}

function drawSidebar(startX, dayEntries, isRest, avgPace) {
  push();
  fill(15, 15, 25);
  noStroke();
  rectMode(CORNER);
  rect(startX, 0, width - startX, height);

  noStroke();
  fill('Fuchsia');
  textSize(11);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textFont('Helvetica');
  text("selectedDay", startX + 15, 25);

  let daysText = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  let label = daysText[currentDay - 1];
  
  fill('DodgerBlue');
  textSize(26);
  textStyle(BOLD);
  text(label, startX + 15, 42);

  noStroke();
  fill('Fuchsia');
  textSize(10);
  textStyle(BOLD);
  text("activity", startX + 15, 95);

  fill('DodgerBlue');
  textSize(11);
  textStyle(BOLD);
  text("type", startX + 15, 115);
  
  fill('DodgerBlue');
  textStyle(BOLD);
  let activityText = isRest ? "restDay" : dayEntries.length + " mileRun";
  text(activityText, startX + 15, 130);

  fill('DodgerBlue');
  textSize(11);
  textStyle(BOLD);
  text("averagePace", startX + 15, 160);
  
  fill('DodgerBlue');
  textStyle(BOLD);
  let paceText = isRest ? "0" : formatPace(avgPace) + " / mi";
  text(paceText, startX + 15, 175);

  fill('DodgerBlue');
  textSize(11);
  textStyle(BOLD);
  text("totalStepsEntireDay", startX + 15, 205);
  
  fill('DodgerBlue');
  textStyle(BOLD);
  let stepsVal = dayEntries[0].steps;
  text(stepsVal.toLocaleString(), startX + 15, 220);

  noStroke();
  fill('Fuchsia');
  textSize(10);
  textStyle(BOLD);
  text("controls", startX + 15, 275);

  fill('DodgerBlue');
  textSize(11);
  textStyle(BOLD);
  text("mouse click\ncanvas for\nrunning activity", startX + 15, 295);
  
  text("use keys 1-7\nto change days", startX + 15, 355);
  
  pop();
}

//converting second to min for sidebar
function formatPace(sec) {
  let mins = floor(sec / 60);
  let secs = floor(sec % 60);
  return mins + ":" + (secs < 10 ? "0" : "") + secs;
}

function keyPressed() {
  if (key >= '1' && key <= '7') {
    currentDay = int(key);
    ripples = []; 
  }
}

function mousePressed() {
  if (mouseX < 600 && mouseY >= 0 && mouseY <= height) {
    let dayEntries = trainingData.filter(d => d.day === currentDay);
    let isRest = (dayEntries.length === 1 && dayEntries[0].label === "restDay");
    
    let avgPace = 0;
    if (!isRest) {
      let totalPace = 0;
      for (let i = 0; i < dayEntries.length; i++) {
        totalPace += dayEntries[i].pace;
      }
      avgPace = totalPace / dayEntries.length;
    }
    
    let rippleSpeed = isRest ? 1.5 : map(avgPace, 550, 900, 3.8, 2.2);
    
    let ringCount = dayEntries.length;
    let rings = [];
    for (let i = 0; i < ringCount; i++) {
      rings.push(-i * 38); 
    }
    
    ripples.push({
      x: mouseX,
      y: mouseY,
      rings: rings,
      speed: rippleSpeed,
      isRest: isRest,
      maxRadius: height * 1.4
    });
  }
}