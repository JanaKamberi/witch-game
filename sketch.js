let platform = []; //krijimi i platformave si konstrukt
var platformNumber = 50; // numri i platformave te gjenerueshme
var platformGap = 80; //hapsira mes platformave
var karakter; //krijimi i karakterit qe kontollojme
var r = 0; //largesa e karakterit nga platformat

let img;
let bg;

function preload() {
  img = loadImage("witch.gif");
  bg=loadImage("https://static.wikia.nocookie.net/little_witch_in_the_woods/images/5/50/Lwidw_scr1.png/revision/latest/scale-to-width-down/1000?cb=20200602074715");
     
}

function karakter() {
  //konstrukton karakterin
  this.x = 10;
  this.y = 10;
}

function Platform() {
  //konstrukton platformat
  this.x = 10;
  this.y = 10;
  this.height = 10;
}

function setup() {
  createCanvas(600, 500);
    image(img, 0, 0); //kordinatat ku vendoset imaxhi dhe me cfare masash

  //Krijim i platformave
  for (let i = 0; i < platformNumber; i++) {
  
    platform[i] = new Platform();
    platform[i].x = random(0, 500);
    platform[i].y = 500 + i * platformGap;
  }

  //Kodi per vendodhjen e karakterit ne baze te platformave

  platform[0].x = 0;
  karakter = new karakter();
  karakter.x = platform[0].x + 50;
  karakter.y = platform[0].y - 5;
}

function draw() {
  background(bg);
  drawPlatform();
  drawkarakter();

  //fizika e levizjes se mousit me karakterin
  karakter.x = mouseX;
  if (mouseX < platform[r].x || mouseX > platform[r].x + 100) {
    karakter.y = karakter.y + 5;

    if (karakter.y > platform[r].y + 5) {
      r++;
    }
  } else {
    karakter.y = platform[r].y - 5;
  }
}

function drawPlatform() {
  //krijimi i platformave

  stroke(0);
  strokeWeight(2);
  fill('#2196F3');
  
  for (let i = 0; i < platformNumber; i++) {
    rect(platform[i].x, platform[i].y, 100, platform[i].height, 10);
    platform[i].y =
      500 + i * platformGap - ((frameCount / 0.7) % (500 + i * platformGap));
   

    
    //Kodimi i pikeve
    noStroke();
    rect(0, 10, 120, 22);
    
    fill('#F4E0DA')
    
    textSize(20);
    textFont("Courrier New");
    text("Pike:", 50, 30);
    var score = parseInt(frameCount / 42) + 1;
    text(score, 100, 30);
    noStroke();
    fill('#2196F3'); 
    stroke(0);
    strokeWeight(2);
  }
}

function drawkarakter() {
  //vizatimi i karakterit

  push(); //fillojme nje vizatim ne p5
  translate(karakter.x, karakter.y);
  image(img, -25, -52);
  img.resize(50, 60);
  pop();//mbarojme se vizatuari karakterin

  //Humje Loje
  if (karakter.y < 0 || karakter.y > 500) {
    noStroke();
    fill("#FBF8A1");
    rect(0, 197, width, 80);
    
    fill("#92B8AB");
    textSize(60);
    textAlign(CENTER);
    text("Humbje!", 300, 250);
    
    noLoop();//nuk vazhdon loja pasi kemi humbur
  }
}
