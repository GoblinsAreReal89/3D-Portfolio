///Look at 3JS eventually

// Player rotation
let theta = 0;

let px = 0;
let py = 0;
let pz = 0;

let playerX = 265;
let playerZ = 245;

async function setup(){
    stroke(0,0) // No stroke doesn't work on the models, so they are just invisible

    //Loading and texturing the environment, then the render painting in the first room
	  galleryMesh = await loadModel('/Assets/Models/SimplifiedGallery.obj',true);
    galleryTexture = await loadImage('/assets/Textures/GalleryTexture.png');


    CastleWallsRenderMesh = await loadModel('/Assets/Models/CastleWallsRender.obj',true);
    CastleRenderTexture = await loadImage('/Assets/Textures/ExperimentWithOnly1Texture.png');

    CastleModelMesh = await loadModel('/Assets/Models/CastleWithPodium.obj',true);

    GrasshopperMesh = await loadModel('/Assets/Models/GrasshopperRe-Export.obj');
    GrasshopperTexture = await loadImage('/Assets/Textures/defaultMat_BaseColorGRASSHOPPER.png');

    ChilhowieRenderModel = await loadModel('/Assets/Models/ChangedChilhowieRender.obj');
    ChilhowieRenderTexture = await loadImage('/Assets/Textures/ResizedChilhowie.png');    

    FrogModel = await loadModel('/Assets/Models/EvilSmallFrog.obj');
    FrogTexture = await loadImage('/Assets/Textures/defaultMat_BaseColorFROG.png');    


    SignGrassModel = await loadModel('/Assets/Models/SignBody.obj');
    SignGrassTexture = await loadImage('/Assets/Textures/SignDefault.png');

    SousaModel = await loadModel('/Assets/Models/SousaUV.obj');
    SousaTexture = await loadImage('/Assets/Textures/SousaTexture.png');

    ProbBrokenCrabModel = await loadModel('/Assets/Models/CrabMaybe.obj')
    CrabTexture = await loadImage('/Assets/Textures/CrabTexture.png');


	createCanvas(900, 600,WEBGL); //Window is small to allow other things on screen and so the arrow keys wont scroll the page
	background(50, 90, 190); // Blue background, visible above the gallery and out of bounds
	

startingPosition();

}

function draw(){
    stroke(0,0) //Making sure that the stroke is reset at start of draw loop
    strokeWeight(1)
	background(50, 90, 190);
	
	checkInput();
	
	// Position at center of 
	// world, then rotate by
	// player's rotation.
	translate(0,0,700);
	rotateY(radians(theta));
	
	
	// Now move to player's position.
	translate(px, py, pz);
	
    //Gallery Environment itself
    push();
    rotate(3.14159);
    scale(3, 3, 3);
    translate(0, 7, 0);
    texture(galleryTexture);
    model(galleryMesh);
    pop();

    //Castle Wall render in first room
    push();
    rotate(3.14159);
    scale(.4, .4, .4);
    translate(-118, 35, +525);
    texture(CastleRenderTexture);
    model(CastleWallsRenderMesh);
    pop();

    //Castle Wall model in first room 
    push();
    rotate(3.14159);
    scale(.2, .2, .2);
    translate(-458, -85, +1255);
    model(CastleModelMesh);
    pop();

        
    push();
    rotate(3.14159);
    scale(10,10,10);
    translate(+25, -2, 10);
    rotateY(2.7)
    texture(GrasshopperTexture);
    model(GrasshopperMesh);
    pop();

    push();
    rotate(3.14159);
    scale(15,15,15);
    translate(+12, -2.65, +3);
    rotateY(3.14159)
    texture(ChilhowieRenderTexture);
    model(ChilhowieRenderModel);
    pop();

    
    push();
    rotate(3.14159);
    translate(+210, -35.65, -120);
    rotateY(2.1)
    scale(8,8,8);
    texture(FrogTexture);
    model(FrogModel);
    pop();
    
    
    push();
    rotate(3.14159);
    translate(+290, -2.65, +40);
    texture(SignGrassTexture);
    scale(3)
    model(SignGrassModel);
    pop();


    push();
    rotate(3.14159);
    translate(90, -8.65, 20);
    rotateY(-2.1)
    texture(SousaTexture);
    scale(3)
    model(SousaModel);
    pop();


    push();
    rotate(3.14159);
    translate(230, -34, 180);
    rotateY(1)
    scale(8)
    texture(CrabTexture)
    model(ProbBrokenCrabModel);
    pop();
    
}



function checkInput(){

//Left arrow rotates the camera to the left
if (keyIsDown(LEFT_ARROW) === true) {
            theta = theta - 2;              //ADD MINIMAP UPDATE LATER
    }

//Right arrow rotates the camera to the right
if (keyIsDown(RIGHT_ARROW) === true) {
             theta = theta + 2;             //ADD MINIMAP UPDATE LATER
    }

//Up arrow makes the camera "walk" forward
if (keyIsDown(UP_ARROW) === true) {
        px += sin(-radians(theta));
        pz += cos(-radians(theta));
        px += sin(-radians(theta));
        pz += cos(-radians(theta));         //ADD MINIMAP UPDATE LATER
    }

//Down arrow makes the camera backpeddle
if (keyIsDown(DOWN_ARROW) === true) {
        px -= sin(-radians(theta));
        pz -= cos(-radians(theta));
        px -= sin(-radians(theta));
        pz -= cos(-radians(theta));         //ADD MINIMAP UPDATE LATER

    }

    
}

function startingPosition(){
    
    for (let i = 0; i < 65; i += 1) {
    //Rotate to the right 65 times, this makes the player look directly at the intended starting point
    theta = theta + 2;
                    //ADD MINIMAP UPDATE LATER
  }
                
    for (let i = 0; i < 385; i += 1) {
    //Walk forward a bunch, this brings the player to the rough starting point
    pz += cos(-radians(theta));
    px += sin(-radians(theta));
                    //ADD MINIMAP UPDATE LATER
  }

    for (let i = 0; i < 73; i += 1) {
    //Rotate to the right 65 times, this makes the player look at the painting instead of the wall
    theta = theta + 2;
                    //ADD MINIMAP UPDATE LATER
  }

    for (let i = 0; i < 30; i += 1) {
    //Walk forward a bunch, this brings the player to the precise starting point
    pz += cos(-radians(theta));
    px += sin(-radians(theta));
                    //ADD MINIMAP UPDATE LATER
  }
        
}

function updateMinimapPlayerPosition(){
MapX = (px * 0.4) + 150; //IF PX is LOW THEN playerX should be LOW 265
MapZ = (pz * 0.4) + 160; //IF Z IS HIGH THEN PLAYERZ SHOULD BE HIGH 245
}

// Function for map sketch canvas
function MapSketch(p) {
      p.setup = async function () {
        p.createCanvas(300, 300);
        p.noStroke();
        p.imageMode(CENTER);
        p.renderMap = await p.loadImage('/Assets/Textures/300X300TopdownRender2.png');
      };

      p.draw = async function () {
        updateMinimapPlayerPosition(); //Drawing the player icon at the correct position
        p.image(p.renderMap, 150, 150,300,300); //Drawing the map
        p.fill(255, 252, 84) //All four of these are for the player icon
        p.circle(MapX, MapZ, 15);
        p.fill(255, 252, 84,200)
        p.circle(MapX, MapZ, 20);


        //Coordinates to help me out
        p.fill(170,0); //COPIES ARE MONOCHROME
        p.text(MapX, 10, 10,10);
        p.text(MapZ, 100, 15,10);
          p.fill(255,0,0,0); //RED MEANS ORIGINAL
          p.text(px, 10, 40,10);
          p.text(pz, 100, 45,10);
        
      };

    }

    /*
function Decoder(t) {
t.setup = async function (){
t.createCanvas(300,300);
t.fill(100);
t.rect(0, 0, 300, 300);
}
draw = async function (){
t.fill(100);
t.rect(0, 0, 300, 300);
}
}
    */

// Run second p5 instance
new p5(MapSketch);

//new p5(Decoder);