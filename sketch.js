// Commodore 64 "10 PRINT" style but with corrugated panels
let panelLength = 60; // smaller so it looks like a maze
let panelHeight = 40;
let ribDensity = 20;

let grd;
let cnv;

//let cols, rows;
let x = panelLength * 1.2;
let y = panelHeight;

function preload() {
  grd = loadImage("g16.png");
}

function setup() {
  cnv = createCanvas(800, 800);
  let cx = (windowWidth - width) / 2;
  let cy = (windowHeight - height) / 2;
  cnv.position(cx, cy);
  grd.resize(width, height);
  //noStroke();
  background(255);
  image(grd, 0, 0);

  //cols = int(width / panelLength);
  //rows = int(height / panelHeight);
  //print(cols, rows);
}

function draw() {
  // choose random angle: 0, 45, or 135
  let ang = random([0, 45, 135]);

  drawPanel(x, y, panelLength, panelHeight, ang, ribDensity);

  // move to next "print position"
  x += panelLength;
  if (x >= width - panelLength) {
    x = panelLength * 1.2;
    y += panelHeight * 1.3;
  }

  // stop when full
  if (y >= height - panelHeight * 2) {
    noLoop();
  }
}

function touchStarted() {
  background(255);
  image(grd, 0, 0);
  x = panelLength * 1.2;
  y = panelHeight;
  loop();
  draw();
}

function drawPanel(x, y, len, h, angleDeg, ribs) {
  let a = radians(angleDeg);

  let topA = createVector(x, y);
  let topB = createVector(x + cos(a) * len, y + sin(a) * len);
  let botA = createVector(topA.x, topA.y + h);
  let botB = createVector(topB.x, topB.y + h);

  for (let k = 0; k < ribs; k++) {
    let u0 = k / ribs;
    let u1 = (k + 1) / ribs;
    let ta = p5.Vector.lerp(topA, topB, u0);
    let tb = p5.Vector.lerp(topA, topB, u1);
    let ba = p5.Vector.lerp(botA, botB, u0);
    let bb = p5.Vector.lerp(botA, botB, u1);

    let c1 = color(30, 120, 220);
    let c2 = color(10, 70, 160);
    let c = lerpColor(c1, c2, k / ribs);
    if (k % 2 === 0) c = lerpColor(c, color(0, 0, 30), 0.3);

    fill(c);
    quad(ta.x, ta.y, tb.x, tb.y, bb.x, bb.y, ba.x, ba.y);
  }
}
