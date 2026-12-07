// It Sees You
// Demi Bejide
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let bg1,bg2, walkAnim = [], walkIndex = 0;
//let xPos =0, yPos = 0;
async function setup() {
  await loadImages();
  createCanvas(950, 720);
  bg1.resize(950,720);
  bg2.resize(950,720);
}

async function loadImages(){
  bg1 = await loadImage("/images/night_forest.png");
  bg2 = await loadImage("/images/night_forest.png");
  character = await loadImage("/images/night_forest.png");
  for(let i = 0; i <12; i++){
    walkAnim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/walk/frame/" + i + ".png"));
  }
}

let xPos = 450;
let yPos = 595;
let bgx = 475, bgy = 360;
function draw() {
  background(255);
  
  image(bg1,bgx - bg1.width/2,bgy - bg1.height/2);
  image(bg2,bgx - bg2.width/2 + bg1.width,bgy - bg2.height/2);
  loadPixels();
  fill(255);
  //square(xPos,yPos,15);

  if(keyIsDown("d")){
    draw_walkAnim();
  }
  
  if(xPos >= width/2 && keyIsDown("d")){
    backgroundScroll();
  }
  else{
    keyboardControls();
  }
  
}

function keyboardControls(){
  if(keyIsDown("w") === true){
    if(yPos > 0){
      //yPos -= 5;
   
    }
  }
  else if(keyIsDown("s") === true){
    if(yPos < height){
      //yPos += 5;
    }
  }
  else if(keyIsDown('a') === true){
    if(xPos > 0){
      xPos -= 5;
    }
  }
  else if(keyIsDown("d") === true){
    if(xPos < width){
      xPos += 5;
    }
  }
}

function backgroundScroll(){
  bgx -= 5;
  if(bgx < -width/2){
    bgx = width/2;
  }
}

function draw_walkAnim(){
  image(walkAnim[walkIndex],xPos - walkAnim[walkIndex].width/2,yPos- walkAnim[walkIndex].height/2);
  if(frameCount %2 === 0){
    if(walkIndex < 11){
      walkIndex++;
    }
  
    else{
      walkIndex = 0;
    }
  }
}

function draw_runAnim(){

}


class Zombies{
  constructor(x,y,amount){

  }

}
