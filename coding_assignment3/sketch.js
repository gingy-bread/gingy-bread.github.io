let toy1;
let original_toy; let blurred_toy; let highpass_toy;


let gausKernel = [

        [1,6,15,20,15,6,1],  //1
        [6,36,90,120,90,36,6],  //2
        [15,90,225,300,225,90,15],  //3
        [20,120,300,400,300,120,20],  //4
        [15,90,225,300,225,90,15],  //5
        [6,36,90,120,90,36,6],  //6
        [1,6,15,20,15,6,1]   //7
                ];

let highpassKernel =[
        [0, -1, 0],
        [-1, 5, -1],
        [0, -1, 0]  
                    ];

function preload(){

  toy1 = loadImage("small-toys.png");
 

}

function Blur (image, newimage) {

image.loadPixels();
newimage.loadPixels();

  //kernel size = 7, kernel sum = 49
  let kernelSum = 0;
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 7; c++) {kernelSum += gausKernel[r][c];}

  
 // for (let y = 0; y < image.height; y++) {
   // for (let x = 0; x < image.width; x++) {
  for (let i = 0; i < image.pixels.length; i++){

    let rSum = 0; let gSum = 0; let bSum = 0;

    let x = i % (image.width);

    let y = Math.floor (i / (image.width));

    console.log("x " + x);
    console.log("y " + y)

    for (let j = -1; j < 6; j++)
    {
       
      for (let k = -1; k <6; k++) 
        {
              //let c = image.pixels[i];
/*
              let clampX = constrain(x+k, 0, image.width - 1);
              let clampY = constrain(y+j, 0, image.height - 1);
              let c = image.get(clampX, clampY);

              //console.log("pixel c " + c);

              let ave = aveKernel[j+3][k+3];

              rSum += red(c) * ave;
              gSum += green(c) * ave;
              bSum += blue(c) * ave;
              //console.log("rrr" + rSum);*/
          if (x + j >= 0 && x + j < image.width && y + k >= 0 && y + k < image.height) {
            let c = image.pixels[(y + k) * image.width + (x + j)];
            let blur = (gausKernel[j + 1][k + 1]/kernelSum);
            rSum += red(c) * blur;
            gSum += green(c) * blur;
            bSum += blue(c) * blur;
        }
          
           
        }


      
    //}
      
    
      let aveR = Math.floor(rSum);
      let aveG = Math.floor(gSum);
      let aveB = Math.floor(bSum);
      console.log("red  " + aveR + "  blue  " + aveB + " green  " + aveG)

  

      newimage.pixels[i]=color(aveR, aveG, aveB);
      
  }
   
}

newimage.updatePixels();
  

}

function Highpass (image, newimage) {

image.loadPixels();
newimage.loadPixels();

 
  let kernelSum = 0;
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {kernelSum += highpassKernel[r][c];}

  

  for (let i = 0; i < image.pixels.length; i++){

    let rSum = 0; let gSum = 0; let bSum = 0;

    let x = i % (image.width);

    let y = Math.floor (i / (image.width));

    console.log("x " + x);
    console.log("y " + y)

    for (let j = -1; j < 2; j++)
    {
       
      for (let k = -1; k <2; k++) 
        {
          if (x + j >= 0 && x + j < image.width && y + k >= 0 && y + k < image.height) {
            let c = image.pixels[(y + k) * image.width + (x + j)];
            let blur = (highpassKernel[j + 1][k + 1]/kernelSum);
            rSum += red(c) * blur;
            gSum += green(c) * blur;
            bSum += blue(c) * blur;
        }
          
           
        }


      
  
      
    
      let aveR = Math.floor(rSum);
      let aveG = Math.floor(gSum);
      let aveB = Math.floor(bSum);
      console.log("red  " + aveR + "  blue  " + aveB + " green  " + aveG)

  

      newimage.pixels[i]=color(aveR, aveG, aveB);
      
  }
   
}

newimage.updatePixels();
  

}
function setup() {
  //{image}.pixels.length

  let w = toy1.width * 2 ; let l = toy1.height * 2  + 50;


  createCanvas(w, l);
  colorMode(RGB, 255);

  toy1.loadPixels();


  blurred_toy = createImage(toy1.width, toy1.height);
  blurred_toy.loadPixels();
  Blur(toy1, blurred_toy);
  //blurred_toy.updatePixels();
  
  
  highpass_toy = createImage(toy1.width, toy1.height);
  highpass_toy.loadPixels();
  Highpass(toy1, highpass_toy);
  


  
}



function draw() {
  image(toy1, 0, 0);

  //switch out with blurred image
  image(blurred_toy, toy1.width + 20, 0)

  //switch out with highpass image
  image(highpass_toy, 0, toy1.height + 20)
   
  }

  



window.setup = setup;
window.preload = preload;
window.Blur = Blur;
window.Highpass = Highpass;
window.draw = draw;

