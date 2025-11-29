import {coordinateFrame} from "./coordsys.js"
import {Matrix3, Vector2} from './matrix.js';
let planets; let sPosX = 0, sPosY = 0; let sun; let suns =[];

let w = 600; let l = 600;

// global coordinates = global transformation * local transformation * local coordinates

// global coordinates of the star = star position

// global coordinates of the planets = star's transformation * planet's transformation * planet's position

function mouseClicked(){

  if (mouseX < w && mouseX > 0 && mouseY > 0 && mouseY < l)
    {

    let randRadius = (Math.random() * (.2)*(.2 -.05+1)+0.05 );

    let pos = frameConversion(mouseX,mouseY);


    let rPlanets = randomPlanets(randRadius);
    let temp = new Sun("Sun", randRadius, color(255, 255, 0), pos);
    temp.setPlanets(rPlanets);
    suns.push(temp);
    
    }

}

function translation (v){
  return new Matrix3([
    [1,0, v.x],
    [0,1, v.y],
    [0,0,1]
  ]);
}

function rotation(degree) {
  const theta = radians(degree);
  return new Matrix3([
    [cos(theta), -sin(theta), 0],
    [sin(theta), cos(theta), 0],
    [0,0,1]
  ]);
}

function scale(v){
  return new Matrix3([
    [v, 0,0],
    [0,v, 0],
    [0,0,1]
  ])
}

function frameConversion(x, y) {
  return new Vector2(
    map(x, 0, w, -1, 1),
    map(y, 0, l, 1, -1) 
  );
}

function randomPlanets(baseRadius){
  //randomize values: number of items/planets, radius, distance, speed, color
  //let randPlanets, radius, dist, speed, r,g,b;

  const numPlanets = Math.floor(Math.random() * 5) + 2;
  const baseDistance = baseRadius/50 + Math.random()*.2;
  const baseSpeed = 1;
  const planetList = [];

  for (let i = 0; i < numPlanets; i++) {
    const r = baseRadius * (0.2 + Math.random() * 0.5);  
    const distance = baseDistance * (i + 1) * 4;         
    const speed = baseSpeed / (i + 1);                   
    const colorVal = color(random(255), random(255), random(255));
    planetList.push(new Planet(r, distance, speed, colorVal));
  }
  return planetList;
  


}



class Planet {

   constructor( radius, distance, speed, color) {
    //this.name = name;      
    this.radius = radius;  
    this.distance = distance; 
    this.speed = speed;    
    this.color = color;    
    this.angle = 0;        
  }

  display(){
    fill(this.color);
     
    //calculate the position of the planet
    let v = new Vector2(this.distance, 0);
    v = rotation(this.angle).multiplyVector(v);

    //apply the transformation of the star
    v = this.sun.matrix.multiplyVector(v);
    circle(v.x, v.y, this.radius);
    
  }

  move() {this.angle +=this .speed;}

  setSun(sun){ this.sun = sun;}
}


class Sun {
  //will store the properties of the star (name, radius, color, position, transformation)
    constructor (name, radius, color, pos){
      this.name = name;
      this.radius = radius;
      this.color = color;
      this.pos = pos;
      this.matrix = translation(pos);
    }

    display() {
      fill(this.color);
      circle(this.pos.x, this.pos.y, this.radius);

      for (let i = 0; i< this.planets.length; i +=1){
        this.planets[i].display();
        this.planets[i].move();
      }

    }

    setPlanets(planets){
      this.planets = planets;
      //for (let planet of this.planets) {planet.setStar(this);}
      for (let i = 0; i < this.planets.length; i +=1){
        let planet = planets[i];
        planet.setSun(this);
      }
    }
}

function setup() {
  createCanvas(w,l); colorMode(RGB, 255); background(0, 0, 0);
}

function draw(){
  background(0); coordinateFrame(-1, -1, 1, 1);
  
 
  for (let i = 0; i < suns.length; i++) {
    suns[i].display();
  }
  
  

}

window.setup = setup;
window.mouseClicked = mouseClicked;
window.draw = draw;

