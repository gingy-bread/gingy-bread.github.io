import {coordinateFrame} from "./coordsys.js"
import {Vector2} from './matrix.js';
let trianglePoints =[];
let completeTriangles = [];
let tempVector;




let w = 600; let l = 600;

function frameConversion(x, y) {

  //redefines the coordinate plan
  return new Vector2(
    map(x, 0, w, 0, w),
    map(y, 0, l, l, 0) 
  );
}


function implicitLine(p1,p2,x,y){ return (p2.y - p1.y) * x - (p2.x - p1.x) * y + p2.x * p1.y - p2.y * p1.x;}



function drawLine(p1, p2){
  let c;
  let totalDist = Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2);
  let steps = int(totalDist); // how many pixels to step along the line

  for (let i = 0; i <= steps; i++) {
    let t = i / steps;
    let x = p1.x * (1 - t) + p2.x * t;
    let y = p1.y * (1 - t) + p2.y * t;
    //if(Math.abs(implicitLine(p1, p2,x,y))<500){c = color(255);}
    
    c = interpolateColor(p1.c, p2.c, t);
    stroke(c);
    point(x, y);
  }
}


function interpolateColor(c1, c2, t){
  let r = red(c1) * ( 1 - t ) + red(c2) * t;
  let g = green(c1)* ( 1 - t ) + green (c2) * t;
  let b = blue(c1)* ( 1 - t ) + blue(c2) * t;
  return color(r, g, b);

}


function interpolate3Color(c1, c2, c3, a, b, c){
  let R = red(c1) * a + red(c2) * b + red(c3) * c;
  let G = green(c1)* a + green (c2) * b + green (c3) * c;
  let B = blue(c1)* a + blue(c2) * b + blue(c3) * c;
  return color(R, G, B);

}


function checkInTriangle(p1, p2, p3, x, y){
    let a = implicitLine(p1, p2, x, y);
    let b = implicitLine(p2, p3, x, y);
    let c = implicitLine(p3, p1, x, y);

    //only inside the triangle if all are same pos value
    return (a >= 0 && b >= 0 && c >= 0) || (a <= 0 && b <= 0 && c <= 0);

  }

class drawTriangle {

  constructor(point1, point2, point3) {
    this.point1 = point1; 
    this.point2 = point2;
    this.point3 = point3;
    
    
  }


  
  findBarycentric(p){
    const A = this.findArea(this.point1, this.point2, this.point3);
    const U = this.findArea(p, this.point2, this.point3) / A;
    const V = this.findArea(p, this.point3, this.point1) / A;
    const W = 1 - U - V;
    return { U, V, W };

  }


  findArea(a, b, c) {
    return Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2;
  }


  GouraudShade(minX, minY, maxX, maxY){
    

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {

        if (checkInTriangle(this.point1, this.point2, this.point3, x, y)){
          


          const p = { x, y };
          const { U, V, W } = this.findBarycentric(p);
        //bay check
        if (U >= 0 && V >= 0 && W >= 0) {

          //old
          /*
          const r = red(this.point1.c) * U + red(this.point2.c) * V + red(this.point3.c) * W;
          const g = green(this.point1.c) * U + green(this.point2.c) * V + green(this.point3.c) * W;
          const b = blue(this.point1.c) * U + blue(this.point2.c) * V + blue(this.point3.c) * W;
          stroke(r, g, b);
          point(x, y);*/

          //new
          let c = interpolate3Color(this.point1.c, this.point2.c, this.point3.c, U, V, W);
          //stroke(c);
          //point(x,y);
          let ycoordshift = l - y;
          set(x,ycoordshift,c);

          
        } //else {stroke(0); point(x,y);}

        
      }}
    }
  }

draw() {
    const minX = Math.min(this.point1.x, this.point2.x, this.point3.x);
    const maxX = Math.max(this.point1.x, this.point2.x, this.point3.x);
    const minY = Math.min(this.point1.y, this.point2.y, this.point3.y);
    const maxY = Math.max(this.point1.y, this.point2.y, this.point3.y);
  
    this.GouraudShade(minX, minY, maxX, maxY); updatePixels();

    //redraw verts
          noStroke();
          fill(this.point1.c);
          circle(this.point1.x, this.point1.y, 15);

          noStroke();
          fill(this.point2.c);
          circle(this.point2.x, this.point2.y, 15);

          noStroke();
          fill(this.point3.c);
          circle(this.point3.x, this.point3.y, 15);

    
  }

}






//mouseclicked adds points to the list trianglepoints
//when trianglepoints is divisble by three, 3 points are added to the complete triangle list
function mouseClicked(){
  if (mouseX < w && mouseX > 0 && mouseY > 0 && mouseY < l)
    {

      
    let { x: newMouseX, y: newMouseY } = frameConversion(mouseX, mouseY);  
    
    tempVector = new Vector2(newMouseX, newMouseY);
    const colorVal = color(random(255), random(255), random(255));
    
    trianglePoints.push({ x: newMouseX, y: newMouseY, c: colorVal });
    

    noStroke(); fill(colorVal); circle(newMouseX, newMouseY, 15);


    

  
    
//checks if triangle points list is divisable by 3, adds most recent points if so
    if (trianglePoints.length % 3 === 0){

      //creates empty/new triangle object
      const t = new drawTriangle(
        trianglePoints[trianglePoints.length - 3],
        trianglePoints[trianglePoints.length - 2],
        trianglePoints[trianglePoints.length - 1]);
      
      completeTriangles.push(t);
      //triangleRun +=3;
    } //else if (trianglePoints.length > 1){
      
      //drawLine(  trianglePoints[trianglePoints.length - 2],  trianglePoints[trianglePoints.length - 1]);}
      
      
      
    }

}






function setup() {
  createCanvas(w,l); colorMode(RGB, 255); background(0);
}

function draw(){
  background(0); coordinateFrame(0,0,w,l);
  


  
  //draws lines
  let remainder = trianglePoints.length % 3;
  if (remainder >= 2) {
  //contains lines to individual triangles
  let newtri = trianglePoints.length - remainder;
  for (let i = newtri; i < trianglePoints.length - 1; i++) {
    drawLine(trianglePoints[i], trianglePoints[i + 1]);
  }
}
  //calls triangle object and draws its area
  for (let t of completeTriangles) {
    t.draw();}

    //draws vertices
  for (let p of trianglePoints) {
    noStroke();
    fill(p.c);
    circle(p.x, p.y, 15);
  }
  

}

window.setup = setup;
window.mouseClicked = mouseClicked;
window.draw = draw;
