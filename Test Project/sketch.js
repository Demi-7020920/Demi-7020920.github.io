// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"



async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  console.log(find33("30910310"));
}
function find33( str ){
	if(str.length < 2){
		if( str === "3"){
			return 1;
		}
		else{
			return 0;
		}
	}
	else{
		if(str.slice(0,1) === "3"){
			return 1 + find33(str.slice(1));
		}
		else{
			return 0 + find33(str.slice(1));
		}
	}
}