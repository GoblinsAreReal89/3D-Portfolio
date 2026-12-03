/*




///Look at 3JS eventually 

let galleryMesh;

let testcat;

//Player rotation
let theta = 0;

let px = 0;
let py = 0;
let pz = 0;

async function setup() {
    createCanvas(800, 600,WEBGL);
    
    galleryMesh = await loadModel('/assets/GalleryTestUPYFORWARDZ.obj',true);

    

    angleMode(DEGREES);

    //testcat = await loadModel('/assets/TestAssetLARGE.obj',true);

    textAlign(CENTER,CENTER);
    ellipseMode(CENTER);
    textSize(25);

  

}
    */
//let cameraWatch;

let boxes = [];


// Player rotation.
let theta = 0;

let px = 0;
let py = 0;
let pz = 0;

async function setup(){
    stroke(0,0)
    //cameraWatch = createCamera();
	galleryMesh = await loadModel('/Assets/SimplifiedGallery.obj',true);
    galleryTexture = await loadImage('/assets/GalleryTexture.png');

    CastleWallsRenderMesh = await loadModel('/Assets/CastleWallsRender.obj',true);
    CastleRenderTexture = await loadImage('/Assets/Spring2025CaslteWallsTemp.png');
    


	createCanvas(600,
				 600,WEBGL);
	background(50, 90, 190);
	


}
function draw(){ //DRAW LOOP FROM THE VIDEO
    stroke(0,0)
    strokeWeight(1)
	background(50, 90, 190);
	
	checkInput();
	
	// Position at centre of 
	// world, then rotate by
	// player's rotation.
	translate(0,0,700);
	rotateY(radians(theta));
	
	
	// Now move to player's position.
	translate(px, py, pz);
	
    push();
    rotate(3.14159);
    scale(3, 3, 3);
    translate(0, 7, 0);
    texture(galleryTexture);
    model(galleryMesh);
    pop();

    push();
    rotate(3.14159);
    scale(.4, .4, .4);
    translate(-118, 35, +525);
    texture(CastleRenderTexture);
    model(CastleWallsRenderMesh);
    pop();
}

//THIS IS MY ORIGINAL DRAW LOOP, THE OTHER ONE IS FROM THE TUTORIAL
/*
function draw() {
background(120,120,250)


//Position at center of world then rotate by player rotation

translate(0,0,700);
rotateY(radians((theta)));


//Move to player's position
translate(px,py,pz);

//Loading environment based on player postion
model(galleryMesh);

checkInput();


//fill(230,100,100);
//stroke(20,130);
//strokeWeight(1)

//rotate(10);
//scale(10);
//model(testcat);



//translate (0,0)
}
*/


function checkInput(){
	// Left arrow or A.

//    if (keyIsDown(LEFT_ARROW) === true) {


if (keyIsDown(LEFT_ARROW) === true) {
            theta = theta - 2;
    }


if (keyIsDown(RIGHT_ARROW) === true) {
             theta = theta + 2;
    }


if (keyIsDown(UP_ARROW) === true) {
        px += sin(-radians(theta));
        pz += cos(-radians(theta));
        px += sin(-radians(theta));
        pz += cos(-radians(theta));
    }


if (keyIsDown(DOWN_ARROW) === true) {
        px -= sin(-radians(theta));
        pz -= cos(-radians(theta));
        px -= sin(-radians(theta));
        pz -= cos(-radians(theta));
    }
	
}
