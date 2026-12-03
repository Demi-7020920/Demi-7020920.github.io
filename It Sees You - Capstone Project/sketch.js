// It Sees You
// Demi Bejide
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let bg1,bg2, character;
//let xPos =0, yPos = 0;
async function setup() {
  bg1 = await loadImage("/images/night_forest.png");
  bg2 = await loadImage("/images/night_forest.png");
  character = await loadImage("/images/night_forest.png");
  createCanvas(950, 720);
  
}

let xPos = 450;
let yPos = 400;
let bgx = 475, bgy = 360;
function draw() {
  background(0);
  bg1.resize(950,720);
  bg2.resize(950,720);
  image(bg1,bgx - bg1.width/2,bgy - bg1.height/2);
  image(bg2,bgx - bg2.width/2 + bg1.width,bgy - bg2.height/2);
  loadPixels();
  fill(255);
  square(xPos,yPos,15);

  
  if(xPos >= width/2 && keyIsDown(RIGHT_ARROW)){
    backgroundScroll();
  }
  else{
    keyboardControls();
  }
  
}

function keyboardControls(){
  if(keyIsDown(UP_ARROW) === true){
    if(yPos > 0){
      yPos -= 1;
    }
  }
  else if(keyIsDown(DOWN_ARROW) === true){
    if(yPos < height){
      yPos += 1;
    }
  }
  else if(keyIsDown(LEFT_ARROW) === true){
    if(xPos > 0){
      xPos -= 1;
    }
  }
  else if(keyIsDown(RIGHT_ARROW) === true){
    if(xPos < width){
      xPos += 1;
    }
  }
}

function backgroundScroll(){
  bgx -= 1;
}


class Zombies{
  constructor(x,y,amount){

  }

}
