//NOTE: switched from hsv to rgb near end

/*let rgbs = [
  //[255, 128,   0], // Orange
  [  0,   0, 255], // Blue
    -->hsv = 240, 100, 100, 0000FF
  [255, 150, 100] //slightly desaturated orange
    -->hsv = 19, 60.8, 100, FF9664
];
*/ 

// circle [x, y, r]
let circles = [   
    [100, 100, 50], 
    [200, 50, 80],
    [70, 350, 130],
    [120, 30, 200],
    [400, 200,40],
    [340, 80, 90],
    [400, 400,120],
    [250,300, 75]
  ];

//threshold and center colors
let threshold;  
let center;
let thresholdValue;
let normalized;
//alpha is for index calculation, and will remain 255 throughout
let alpha = 255;



function setup() {
  createCanvas(500, 500);
  colorMode(RGB, 255);
  background(255, 0, 1);

//Colors
  threshold = color(0, 0, 255);  
  center = color(255, 128, 0);

//Threshold density
  thresholdValue = Math.E ** 2;
  //makes the canvas the same for every viewer since diff monitors have diff pixel num
  pixelDensity(1); 

  
}

function implicitCircle (x, y, cx, cy, r) {

  return Math.exp((r - Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)) / r) ** 2;
  //return (r - Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)) / r
}


function draw() {
  loadPixels();
  

  //iterates through pixels on canvas
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {

      //resets implicit circle value being checked
      let f = 0;
      let gradient;
      let col;
      let t = 0;
      //let final_f;

      for (let p = 0; p< circles.length; p++){
        //the density values are being added together!! 
        //do NOT add them together if not density values!!!
          f+=implicitCircle( x, y, circles[p][0], circles[p][1], circles[p][2] );
          //f=implicitCircle( x, y, circles[p][0], circles[p][1], circles[p][2] );
          
          //max function unionizes shapes
          //min function finds only the inersection
          //final_f = Math.max(final_f, f)
        }
    

    //idx is the index num of the pixel being checked
      let index = (x + y * width) * 4;
      
      
      

      //checks pixel and recolors it
      //normalized = (value - min)/ max, range if 0 to 1
      //--> (total density - threshold)/ e^2
      //--> (total density - thresholdValue)/ thresholdValue
      //aka if total density is greater than threshold
      if (f > thresholdValue)
        {
          //gradient = constrain((f-thresholdValue) / thresholdValue, 0, 1);
          
          t = Math.abs((f-thresholdValue)/(Math.E**2)); 
          let constrainT = constrain(t,0,1);
          //t*c1_(1-t)*c2, t has range of [0,1]
          col = t * threshold +(1-t)*center
          
          //col = lerpColor (threshold, center,gradient);
        let r = t * red(center)   + (1 - t) * red(threshold);
        let g = t * green(center) + (1 - t) * green(threshold);
        let b = t * blue(center)  + (1 - t) * blue(threshold);

        pixels[index] = r;
        pixels[index + 1] = g;
        pixels[index + 2] = b;
        pixels[index + 3] = alpha;

          
        }
        /*
        //checks if outside boundary
        else if (f < thresholdValue){
          pixels[ index + 2 ] = outside; 
          
        } 
        //colors center pixels
        else if (f == c)
        {
          pixels[index] = center[0]; 
          pixels[ index + 1 ] = center[1]; 
          pixels[ index + 2 ] = center[2]; 
           
        }
        //calculate gradient
        else{
          gradient = Math.sqrt(gradient)

          pixels[index] = lerp(center[0],threshold[0], gradient); 
          pixels[ index + 1 ] = lerp(center[1],threshold[1], gradient); 

          


        }*/
       
          //outside --> black pixels
       else {
       col = 0;
       pixels[index] = red(col);
       pixels[ index + 1 ] = green(col);
       pixels[ index + 2 ] = blue(col);
       pixels[ index + 3 ] = alpha;}

    }

  
  }
  updatePixels();

  thresholdValue *= 0.98; 

  if (thresholdValue < 0.97) {
    thresholdValue = Math.E ** 2;
  }
  
  }

  


// explicitly bind p5.js lifecycle functions to the window object
window.setup = setup;
window.draw = draw;
