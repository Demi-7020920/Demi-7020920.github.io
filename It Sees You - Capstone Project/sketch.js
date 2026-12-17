// It Sees You
// Demi Bejide
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let bg1, bg2;
let walkAnim = [], walkIndex = 0;
let idleAnim = [], idleIndex = 0;
let runAnim = [], runIndex = 0, run = false;
let attack1Anim = [], attack2Anim = [],attack_AnimOver = true, attackIndex = 0, recent = 0;
let zombies = [], zombies_dead = true, zombieAnim = [];
let universalIndex = 0;

async function setup() {
  await loadImages();
  createCanvas(950, 720);
  bg1.resize(950, 720);
  bg2.resize(950, 720);
}

async function loadImages() {
  bg1 = await loadImage("/images/night_forest.png");
  bg2 = await loadImage("/images/night_forest.png");
  character = await loadImage("/images/night_forest.png");
  for (let i = 0; i < 12; i++) {
    walkAnim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/walk/frame/" + i + ".png"));
  }
  for (let i = 0; i < 17; i++) {
    idleAnim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/idle/No BG/" + i + ".png"));
  }
  for (let i = 0; i < 6; i++) {
    runAnim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/run/No BG/" + i + ".png"));
  }
  for (let i = 0; i < 11; i++) {
    attack1Anim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/attack1/No BG/" + i + ".png"));
  }
  for (let i = 0; i < 10; i++) {
    attack2Anim.push(await loadImage("/images/Moonstone_Keeper Eldermoon_Grove - By SUCART/attack2/No BG/" + i + ".png"));
  }
  for (let i = 0; i < 28; i++) {
    zombieAnim.push(await loadImage("/images/zombies/" + i + ".png"));
  }
  loadPixels();
  
}

let xPos = 450;
let yPos = 595;
let bgx = 475, bgy = 360;

function draw() {
  background(255);
  image(bg1, bgx - bg1.width / 2, bgy - bg1.height / 2);
  image(bg2, bgx - bg2.width / 2 + bg1.width, bgy - bg2.height / 2);
  
  fill(255);



  if (keyIsDown("d")) {
    if (run === true) {
      draw_runAnim();
    }
    else {
      draw_walkAnim();
    }
  }
  else {
    if(!attack_AnimOver){
      if(recent === 0){
        draw_attack1Anim();
        
      }
      else{
        draw_attack2Anim();
        
      }
      
    }
    else{
      draw_idleAnim();
    }
  }
  if (xPos >= width / 2 && keyIsDown("d")) {
    backgroundScroll();
  }
  else {
    keyboardControls();
  }

  if(zombies_dead === true){
    for(let i = random([1,2,3,4,5]); i > zombies.length; i--){
      zombies.push(new Zombie(width,595));
    }
    zombies_dead = false;
    console.log(zombies.length);
  }
  
  let i = 0;
  for(let z of zombies){
    //const z = zombies[i];
    z.display();
    z.update();
    z.isDamaged();
    if(z.hp <= 0){
      zombies.splice(i,i+1);
      if(zombies.length === 0){
        zombies_dead = true;
      }
    }
    i++;
  }
}

function mousePressed(){
  if(attack_AnimOver === true){
    attack_AnimOver = false;
  }
}

function keyPressed() {
  if (key === "f") {
    if (run === true) {
      run = false;
    }
    else {
      run = true;
    }
  }
}



function keyboardControls() {
  if (keyIsDown('a') === true) {
    if (xPos > 0) {
      xPos -= 2;
    }
  }
  else if (keyIsDown("d") === true) {
    if (xPos < width) {
      xPos += 2;
    }
  }
}

class Zombie {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.type = random([1, 2, 3]);
    this.hp = random([50,100,150]);
    this.speed = random(0,5);
  }
  display() {
    if (this.type === 1) {
      square(this.x, this.y, 50);
    }
    if (this.type === 2) {
      square(this.x, this.y, 70);
    }
    if (this.type === 3) {
      square(this.x, this.y, 100);
    }
  }
  update() {
    if(keyIsDown("d")){
      universalAnim(this.x,this.y,20,27,1);
      if(run === true){
        this.x -= 3;
      }
      else{
        this.x -= 1;
      }
    }
    if(this.x - xPos <= 200 ){
      if(this.x > xPos + 20){
        this.x -= 2;
      }
      else{
        if(this.x > xPos){
          this.x -= 1;
        }
      }
    }
  }
  isDamaged(){
    if(mouseIsPressed === true && this.x <= xPos + 40 && attack_AnimOver === false){
      this.hp -=10;
      this.x += 30;
      //console.log(this.hp);
    }
  }
}















function backgroundScroll() {
  if (run === true) {
    bgx -= 3;
  }
  else {
    bgx -= 1;
  }

  if (bgx < -width / 2) {
    bgx = width / 2;
  }
}



function draw_walkAnim() {
  image(walkAnim[walkIndex], xPos - walkAnim[walkIndex].width / 2, yPos - walkAnim[walkIndex].height / 2);
  if (frameCount % 2 === 0) {
    if (walkIndex < 11) {
      walkIndex++;
    }

    else {
      walkIndex = 0;
    }
  }
}

function draw_idleAnim() {
  image(idleAnim[idleIndex], xPos - idleAnim[idleIndex].width / 2, yPos - idleAnim[idleIndex].height / 2);
  if (frameCount % 3 === 0) {
    if (idleIndex < 16) {
      idleIndex++;
    }

    else {
      idleIndex = 0;
    }
  }
}

function draw_runAnim() {
  image(runAnim[runIndex], xPos - runAnim[runIndex].width / 2, yPos - runAnim[runIndex].height / 2);
  if (frameCount % 3 === 0) {
    if (runIndex < 5) {
      runIndex++;
    }

    else {
      runIndex = 0;
    }
  }
}

function draw_attack1Anim() {
  image(attack1Anim[attackIndex], xPos - attack1Anim[attackIndex].width / 2, yPos - attack1Anim[attackIndex].height / 2);
  if (frameCount % 3 === 0) {
    if (attackIndex < 10) {
      attackIndex++;
    }

    else {
      attackIndex = 0;
      attack_AnimOver = true;
      recent = 1;
    }
  }
  
}
function draw_attack2Anim() {
  image(attack2Anim[attackIndex], xPos - attack2Anim[attackIndex].width / 2, yPos - attack2Anim[attackIndex].height / 2);
  if (frameCount % 3 === 0) {
    if (attackIndex < 9) {
      attackIndex++;
    }

    else {
      attackIndex = 0;
      attack_AnimOver = true;
      recent = 0;
    }
  }
  
}

function universalAnim(x,y,start,stop,type){
  universalIndex = start;
  if (type === 1){
    image(zombieAnim[universalIndex], x - zombieAnim[universalIndex].width / 2, y - zombieAnim[universalIndex].height / 2);
  }
  if (frameCount % 3 === 0) {
    if (universalIndex < stop) {
      universalIndex++;
    }

    else {
      universalIndex = 0;
    }
  }
}
