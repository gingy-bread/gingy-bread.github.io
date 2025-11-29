import {Matrix4} from './matrix.js';


let currMatrix = []; let matrixStack;
let rotateXj1 = 0; let rotateXj2 = 0; let clawrotateX = 0;
let rotateYj1 = 0; let rotateYj2 = 0; 
let rotateZj1 = 0; let rotateZj2 = 0; 

let pivotX = 0; let pivotY = -10; let pivotZ = 0;
let armlen =40;

let directionj1 = 1;
let directionj2 = 1;
let directionclaw = 1;

function setup() {
  createCanvas(600,600, WEBGL); colorMode(RGB, 255); background(0);
}

class Stack{

  constructor(){ this.items = [];}

  push(item){ this.items.push(item); }

  pop(){ return this.items.pop(); }

  top(){ return this.items[this.items.length - 1]; }

  toString(){ return JSON.stringify(this.items);}



}



//set up objects

function floorObject(){
  push();
  translate(0, 0.5, 0);
  scale(10000, 1, 10000);
  box(1,1,1);
  pop();
}

function baseObject(){
  push();
  translate(0, -10/2, 0);
  scale(45, 10, 45);
  box(1,1,1);
  pop();
}

//creates object at specified location, size, and shape
function customObject( x, y, z, sizex, sizey, sizez, shape){
  push();
    translate(x, y, z);
    scale( sizex, sizey, sizez);
    if (shape == true){ box(1,1,1);}
    else {sphere(1);}
  pop();



}

// root clawmachine--> joint 1 --> arm1 --> joint2 --> arm2 --> claw

//remember, translate affects everything in a function and sets its pivot
function clawMachine(){ 
  rotateX(rotateXj1); 
  rotateY(rotateYj1); 
  rotateZ(rotateZj1); 

    joint1();
    joint2();
  }


    function joint1(){
        push();
        translate(pivotX, pivotY ,pivotZ);
        customObject (0, 0 ,0, 15, 15, 15, false);
        arm1();
      }
    

    function arm1(){ 
      push();
        customObject (0, -armlen/2,0, 15, armlen, 15, true); 
      pop(); pop();
      }
  

    function joint2(){
      push();
      //this is joint2's pivot, the same as joint 1 plus arm1's height
        translate(pivotX, pivotY-armlen ,pivotZ);
        
        customObject (0, 0 ,0, 15, 15, 15, false);
        arm2();
      }
    

    function arm2(){
      push();
        rotateX(rotateXj2); rotateY(rotateYj2); rotateZ(rotateZj2);
        customObject (0, -armlen/2 ,0, 15, 40, 15, true); 
        
        clawBase();
        pop(); pop();
     }


    function clawBase(){ 
      push();
      translate(0, -armlen,0);
      //clawrotateX = osilate(clawrotateX, .01, .5);
        customObject (0, 0 ,0, 20, 10, 20, true); 
        
        //claw1
        push();
          rotateX(clawrotateX); 
          customObject (0, -10 , -10, 20, 20, 10, true);
       pop();

        //claw2
        push();
          rotateX(-clawrotateX); 
          customObject (0, -10 ,10, 20, 20, 10, true);
        pop();
      
      };


   

  

//reset transform
function myReset(){
  currMatrix = new Matrix4([
    [ 1, 0, 0, 0 ],
    [ 0, 1, 0, 0 ],
    [ 0, 0, 1, 0 ],
    [ 0, 0, 0, 1 ]
  ]);

  matrixStack = new Stack();
  matrixStack.push(currMatrix);
}

function osilate(rotate, value, dis, dir){
  rotate += value * dir;
    if (rotate >= dis) dir = -1;
    if (rotate <= -dis) dir = 1;
    return {rotate, dir};
}

//transformations
//not necessary for current code
function myRotateX(angle){
  let c = cos(angle);
  let s = sin(angle);
  let rotationMatrix = new Matrix4([
    [ 1, 0, 0, 0 ],
    [ 0, c, -s, 0 ],
    [ 0, s, c, 0 ],
    [ 0, 0, 0, 1 ]
  ]);

  currMatrix = currMatrix.multiplyMatrix(rotationMatrix);
}

function draw(){

  //reset transformation matrix

  myReset();
  background(0);

  //set lights ( r, g, b, x, y, z)
  pointLight( 255, 255, 255, 220, -140, 120 ); 
  
  //objects
  baseObject();
  floorObject();

  //set camera: (eye level, eye level, eye level, target, target, target, rise, rise, rise)
  camera(260, -120, 260, 0, 0, 0, 0, 1, 0);
  noStroke(); fill(255);

  //scene
  
  let xj1 =  osilate(rotateXj1, 0.01, 1, directionj1); 
  rotateXj1 = xj1.rotate;
  directionj1 = xj1.dir;
 

  
  let yj2 =  osilate(rotateYj2, 0.1, 1, directionj2);
  rotateYj2 = yj2.rotate;
  directionj2 = yj2.dir;
  rotateXj2 = -2*rotateXj1;


  let clawx = osilate(clawrotateX, 0.1, .5, directionclaw);
  clawrotateX = clawx.rotate;
  directionclaw = clawx.dir;
  clawMachine(); 
  
  
}



window.setup = setup;
window.draw = draw;
