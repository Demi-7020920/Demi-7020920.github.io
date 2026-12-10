// It Sees You
// Demi Bejide
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let bg1,bg2;
let walkAnim = [], walkIndex = 0;
let idleAnim = [], idleIndex = 0;
let runAnim = [], runIndex = 0, run = false;
let zombies = [];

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
  for(let i = 0; i <17; i++){
    idleAnim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/idle/No BG/" + i + ".png"));
  }
  for(let i = 0; i <6; i++){
    runAnim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/run/No BG/" + i + ".png"));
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
    if(run === true){
      draw_runAnim();
    }
    else{
      draw_walkAnim();
    }
  }
  else{
    draw_idleAnim();
  }
  
  if(xPos >= width/2 && keyIsDown("d")){
    backgroundScroll();
  }
  else{
    keyboardControls();
  }

  if(zombies.length < 5){
    zombies.push(new Zombie(width,595));
  }
  for(let i of zombies){
    i.display();
    i.update();
    //if(zombies[i].x < 0){
      //zombies.splice(i,i+1);
    //}
  }
}



function keyPressed(){
  if(key === "f"){
    if(run === true){
      run = false;
    }
    else{
      run = true;
    }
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
      xPos -= 2;
    }
  }
  else if(keyIsDown("d") === true){
    if(xPos < width){
      xPos += 2;
    }
  }
}

class Zombie{
  constructor(x,y){
    this.x = x;
    this.y = y;
    this.type = random([1,2,3]);
  }
  display(){
    if(this.type === 1){
      square(this.x,this.y,50);
    }
    if(this.type === 2){
      square(this.x,this.y, 70);
    }
    if(this.type === 3){
      square(this.x,this.y,100);
    }
  }
  update(){
    this.x -=1;
  }
}















function backgroundScroll(){
  if(run === true){
    bgx -= 5;
  }
  else{
    bgx -= 2;
  }
  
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

function draw_idleAnim(){
  image(idleAnim[idleIndex],xPos - idleAnim[idleIndex].width/2,yPos- idleAnim[idleIndex].height/2);
  if(frameCount %2 === 0){
    if(idleIndex < 16){
      idleIndex++;
    }
  
    else{
      idleIndex = 0;
    }
  }
}

function draw_runAnim(){
  image(runAnim[runIndex],xPos - runAnim[runIndex].width/2,yPos- runAnim[runIndex].height/2);
  if(frameCount %2 === 0){
    if(runIndex < 5){
      runIndex++;
    }
  
    else{
      runIndex = 0;
    }
  }
}

