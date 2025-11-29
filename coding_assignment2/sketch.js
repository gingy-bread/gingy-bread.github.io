let room;

let check;
let bubble;
let bubble_green;
let pipe;
let pipe_green;

let bubbles = [];
//an array for bubble image movement


// alpha value must be lower than max value (0.5 or 127) over another background image
//green must be zero
// color set 
function preload(){

  room = loadImage("living-room.png");
  bubble_green = loadImage("bubble.png");
  pipe_green = loadImage("pipe.png");

}

class Floating_bubbles {

  //'this' keyword refers to the object/variable/etc being called
  constructor (x, y){ 
    this.x = x;
    this.y = y;
    this.speed = 2;
    this.drift = 1;
  
  }

  update() { this.y -= this.speed; console.log(this.y);}

  display() { image(bubble, this.x, this.y,bubble.width, bubble.height) }


}

function removeGreen(image, newimage, tf){

  for (let i = 0; i < image.pixels.length; i +=1){

    let c = image.pixels[i];
    let r = red(c);
    let g = green(c);
    let b = blue(c);
    let a = alpha(c);
    console.log(a);
    
    


     if (g > 0.8 && r < 0.2 && b < 0.2) {
      a = 0;
    }
    else if (tf == true) {a = 0.75;} 
    
    else {
      a = 1;
    }

    newimage.pixels[i] = color(r,g,b,a);
  
  }
  newimage.updatePixels();

}

function mouseClicked()
{
  if (mouseX > 510 && mouseX < 710 && mouseY > 300 && mouseY < 500){
    //will spawn image at (510, 130)
    bubbles.push( new Floating_bubbles(510, 130) );
  }
}

function setup() {
  
  createCanvas(960, 540);
  colorMode(RGB, 1.0, 1.0, 1.0, 1.0);

 

  room.loadPixels();
  pipe_green.loadPixels();
  bubble_green.loadPixels();

  bubble = createImage(bubble_green.width, bubble_green.height);
  bubble.loadPixels();


  pipe = createImage(pipe_green.width, pipe_green.height);
  pipe.loadPixels();

  removeGreen(pipe_green, pipe, false);
  removeGreen(bubble_green, bubble, true);

  

  

  
}



function draw() {
  image(room, 0,0, width, height);
  
  image(pipe, 100, 200);

  //edge of pipe is (510, 130)
  //rect(510, 300, 200, 200);
  //location of mouse click zone

  for (let i = bubbles.length - 1; i >= 0; i--) {

    bubbles[i].update(); bubbles[i].display();

    //this will remove bubble when its out of sight
     if (bubbles[i].y + bubble.height < 0) { bubbles.splice(i, 1);}
  }
      
  }

  


//window.Floating_bubbles = Floating_bubbles;
window.setup = setup;
window.preload = preload;
window.Floating_bubbles = Floating_bubbles;
window.removeGreen = removeGreen;
window.mouseClicked = mouseClicked;
window.draw = draw;

