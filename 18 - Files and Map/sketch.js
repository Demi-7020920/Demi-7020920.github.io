// 18 Files and Map
// Demi Bejide
// 16th December, 2026.
// Loading from file, using Maps, split/spread

let textFile;
let imgFile, rows, cols, colorMap;


async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();
  noLoop();

  //Construct a Map of Colors
  colorMap = new Map([
    ["b", "gray"],
    ["w", color(255)],
    ["r","pink"],
    ["l","cyan"],
    ["p","gold"],

  ]);              
  // Determine the # of rows and cols
  rows = imgFile.length;
  cols = imgFile[0].length;
}

async function loadAssets(){
  textFile = await loadStrings("assets/info.txt");
  imgFile = await loadStrings("assets/colorImage.txt");
}

function draw() {
  background(220);
  //processText();
  drawImage();
}

function processText(){
  // look at 3 different ways to split up
  // larger string into words or chars
  // split() and...spread syntax
  print("SPLIT() into words");
  let splitWords = textFile[0].split(" ");
  print(splitWords);

  print("SPLIT() into characters");
  let splitChars = textFile[1].split("");
  print(splitChars);

  print("SPREAD into chars");
  let spreadChars = [ ...textFIle[2] ];
  print(spreadChars);
}

function drawImage(){
  //read through our text info and draw and
  //construct our image
  let pixelSize = 30;
  for(let y = 0; y < rows; y++){
    let currentRow = imgFile[y];
    for(let x = 0; x < cols; x++){
      let currentKey = currentRow[x];
      fill(colorMap.get(currentKey));
      square(x*pixelSize, y*pixelSize,pixelSize);
    }
  }
}