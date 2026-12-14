///Look at 3JS eventually

// Player rotation
let theta = 0;

let px = 0;
let py = 0;
let pz = 0;

let playerX = 265;
let playerZ = 245;

async function setup(){
    noStroke()
    stroke(0,0) // No stroke doesn't work on the models, so they are just invisible

//Loading and texturing the building
	galleryMesh = await loadModel('/Assets/Models/SimplifiedGallery.obj',true);
    galleryTexture = await loadImage('/assets/Textures/GalleryBake.png');


//Render and Tutorial Texture in first room
    CastleWallsRenderMesh = await loadModel('/Assets/Models/CastleWallsRender.obj',true);
    CastleRenderTexture = await loadImage('/Assets/Textures/ExperimentWithOnly1Texture.png');
    
        //Signs 
    TutorialTexture = await loadImage('/Assets/Textures/ArrowTutorialSign.png');
    IntroTexture = await loadImage("/Assets/Textures/IntroTextUVs.png");
    WideSign = await loadModel("/Assets/Models/SignWide.obj");




//Many models and textures in second room
    GrasshopperMesh = await loadModel('/Assets/Models/GrasshopperRe-Export.obj');
    GrasshopperTexture = await loadImage('/Assets/Textures/defaultMat_BaseColorGRASSHOPPER.png');

    ColumnsMesh = await loadModel('/Assets/Models/Columnobj.obj');
    ColumnsTexture = await loadImage('/Assets/Textures/ColumnBake.png');


    ChilhowieRenderModel = await loadModel('/Assets/Models/ChangedChilhowieRender.obj');
    ChilhowieRenderTexture = await loadImage('/Assets/Textures/ResizedChilhowie.png');    

    ChilhowieStatement = await loadImage('/Assets/Textures/ChangedChilhowieStatement.png');

    TechnicianModel = await loadModel('/Assets/Models/Technician0001.obj');
    TechnicianTexture = await loadImage('/Assets/Textures/TechnicianTexture.png');

    FrogModel = await loadModel('/Assets/Models/EvilSmallFrog.obj');
    FrogTexture = await loadImage('/Assets/Textures/defaultMat_BaseColorFROG.png');    

    TallSign = await loadModel('/Assets/Models/SignBody.obj');
    SquareSign = await loadModel('/Assets/Models/SignBasic.obj');
    GrasshopperStatement = await loadImage('/Assets/Textures/GrasshopperTextTemp.png'); //Generic sign model, decently important, re-used a lot
    
    SousaModel = await loadModel('/Assets/Models/SousaFixed.obj');
    SousaTexture = await loadImage('/Assets/Textures/BakedSousa.png');

    ProbBrokenCrabModel = await loadModel('/Assets/Models/CrabFixed.obj');
    CrabTexture = await loadImage('/Assets/Textures/CrabFixedTexture.png');
    CrabStatement = await loadImage('/Assets/Textures/CrabStatement.png')


//Textures in last room, they're applied to the generic sign model
    GenuinePic = await loadImage('/Assets/Textures/GenuinePortrait.png');
    SignBluejaminTexture = await loadImage('/Assets/Textures/drive-download-20261209T161653Z-1-001/BluejaminTextureSign.png');
    ProjectStatementTexture = await loadImage('/Assets/Textures/ProjectStatementTexture.png');


    


	createCanvas(800, 600,WEBGL); //Window is small to allow other things on screen and so the arrow keys wont scroll the page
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

    
    
    
//FIRST ROOM
    //Render of early work
    push();
    rotate(3.14159);
    scale(.4, .4, .4);
    translate(-118, 35, +525);
    texture(CastleRenderTexture);
    model(CastleWallsRenderMesh);
    pop();

    push();
    rotate(3.14159);
    translate(-55, -2.65, +280);
    texture(TutorialTexture); //Basic sign with info on it
    scale(8)
    model(TallSign);
    pop();

    push();
    rotate(3.14159);
    translate(-55, -14.65, +210);
    rotateY(1.6);
    texture(IntroTexture); //Basic sign with welcome text
    scale(10)
    model(WideSign);
    pop();


      
    
 //SECOND ROOM
 
 
    push();
    rotate(3.14159);
    rotateY(3.14) //This swaps the coordinates
    translate(-15, -2, -63);
    scale(3.6,4.4,4);
    texture(ColumnsTexture);            //Columns environment model
    model(ColumnsMesh);
    pop();


    
    push();
    //BEWARE: COORDINATES ARE FLIPPED
    translate(-125, 16, 175);               //Crab model
    scale(6)
    rotateY(-1.4)
    rotateZ(-.35)
    texture(CrabTexture)
    model(ProbBrokenCrabModel);
    pop();

    push();
    rotate(3.14159);
    translate(+185, 4, 220);            //Crab info board
    rotateY(-1.55)
    texture(CrabStatement);
    scale(16.5)
    model(SquareSign);
    pop();
    

    push();
    rotate(3.14159);
    scale(10);
    translate(+25, -2, 13);
    scale(1.8); //Scale affects the coordinates 
    //so im scaling twice instead of rewriting
    texture(GrasshopperTexture);                //Grasshopper model
    model(GrasshopperMesh);
    pop();

    push();
    rotate(3.14159);
    translate(+295, 4, 100);                    //Grasshopper info board
    texture(GrasshopperStatement);
    scale(16.5)
    model(SquareSign);
    pop();

    push();
    rotate(3.14159);
    translate(170, -28, -80);
    scale(40,40,40);
    texture(TechnicianTexture);                   //Technician Character from chilhowie project
    model(TechnicianModel);
    pop();

    push();
    rotate(3.14159);
    scale(15,15,15);
    translate(+8.8, -5.65, +2);
    rotateY(3.14159);
    rotateZ(-0.2);
    //Same thing with scaling twice 
    // instead of rewriting coordinates
    scale(1.5)
    texture(ChilhowieRenderTexture);            //Flat render of changed chilhowie project
    model(ChilhowieRenderModel);
    pop();

    
    
    push();
    rotate(3.14159);
    translate(+295, -2, 25);                    //Chilhowie statement
    texture(ChilhowieStatement);
    scale(16.5)
    model(SquareSign);
    pop();

    

    push();
    rotate(3.14159);
    translate(90, -8.65, 20);               //Sousaphone model
    rotateY(-2.1)
    texture(SousaTexture);
    scale(3.3)
    model(SousaModel);
    pop();
    
    push();
    rotate(3.14159);
    translate(+200, -35.65, -120);
    rotateY(2.1)
    scale(8,8,8);
    texture(FrogTexture);                   //Frog gargoyle
    model(FrogModel);
    pop();
    


//THIRD ROOM
    push();
    rotate(3.14159);
    translate(-35, -2.65, -210);
    texture(SignBluejaminTexture);          //Basic sign with blue benjamin on it
    scale(8)
    model(TallSign);
    pop();



    push();
    rotate(3.14159);
    translate(-265, +6.65, -210);
    rotateY(3.14159);
    texture(GenuinePic);
    scale(10)
    model(TallSign);                  //large sign with my face on it
    pop();


    push();
    rotate(3.14159);
    translate(-265, +6.65, -140);
    rotateY(3.14159);
    texture(ProjectStatementTexture);
    scale(14.5)
    model(TallSign);                  //large sign with my face on it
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

    
function Decoder(p) { //Unused right now
    p.setup = async function (){ //Normal setup things, declaring variables and assigning backgrounds
    p.createCanvas(300,300);
    p.fill(120);
    p.rect(0, 0, 300, 300);
    p.Numpad = await p.loadImage("/Assets/Textures/Numpad.png")
    p.TextCode = String("XXXX")
    p.textSize(50)
    p.fill(0,255,0)
    p.text(p.TextCode,82,40)
}
        p.draw = async function (){ //This is loading the numpad picture and the background
        p.fill(120);
        p.rect(0, 0, 300, 300);
        p.image(p.Numpad,25,55,250,250)
        p.fill(0,255,0)
        p.text(p.TextCode,82,40)
        }
}

// Run second p5 instance
new p5(MapSketch);

//new p5(Decoder); Commenting this out because it's not neccessary



//TO RESEARCH: input field html, check input test against passphrase