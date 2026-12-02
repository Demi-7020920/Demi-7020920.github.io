// It Sees You
// Demi Bejide
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let test;
let xPos =0, yPos = 0;
async function setup() {
  test = await loadImage("/images/TestRoom.jpg");
  createCanvas(windowWidth, windowHeight);
  
}

function draw() {
  background(0);
  image(test,width/2 - test.width/2,height/2 - test.height/2);
  loadPixels();
  fill(255);
  square(xPos,yPos,15);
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

function keyPressed(){
  
}