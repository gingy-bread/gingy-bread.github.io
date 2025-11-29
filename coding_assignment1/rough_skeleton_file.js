//TA PROVIDED SKELETON
// Use Coordinate frame function from coordsys file that we have imported


  let circles = [   [100, 100, 50],]; //Create circles here


  // iterate over all pixels, coloring each pixel based on the implicit function at that location
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
       
      // accumulate the implicit values for all circles at the pixel's location
      // Loop through the circle
      // calculate the implicit values then accumulate it
      
  //   let f = 0;
        //   for () {
                // f += function that calculates the implicit values
        //   }


        let c0;    // color near boundary of implicit surface
        let c1;    // color near center of implicit surface


        // color the pixel black if below threshold,
        // or interpolated between c0 & c1 if above threshold


        let c; // we can store color here


        // using the density i.e f (field value) we got from above, now we need to compare it with threshold to
        // interpolate color. Maxthreshold will be useful for normalizing; i.e bring it between 0 and 1
        // Below threshold → black (outside blob).
        // Above threshold → colored (inside blob).
            // create a color interpolation function to take care of it
            // if () {
           
            // } else {
           
            // }


    // Set pixel color in the image


    }
  }


  // update the pixmap in the image and draw it to the screen
  img.updatePixels();
  image(img, 0, 0);


  // reduce threshold by 1/20 of maximum on each drawing loop
  // stopping at 1/10 of the maximum







//////////////////////////////////////////////////



//PROF PROVIDED REF CODE
 let img;

function implicitCircle(x, y, cx, cy, r) {
    //let root = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
  return Math.exp((r - Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)) / r) ** 2;
}

function setup() {
    createCanvas(400, 400);

    img = createImage(400, 400);
}

function draw() {
    // Load the pixel array of the image
    img.loadPixels();


    // Loop over every pixel
    for (let i = 0; i < img.pixels.length; i += 1) {
        const x = i % img.width;
        const y = Math.floor(i / img.width);
        
        // Compute the implicit circle function value
        const value = implicitCircle(x, y, img.width / 2, img.height / 2, 100);
        if (value > 1.9) {
            img.pixels[i] = color(255, 0, 0); // Red color for pixels inside the circle
        } else if (value > 1.6) {
            img.pixels[i] = color(200, 0, 0); 
        } else if (value > 1.3) {
            img.pixels[i] = color(150, 0, 0); 
        } else if (value > 1) {
            img.pixels[i] = color(100, 0, 0); 
        }
    }

    // Update the pixel array of the image
    img.updatePixels();

    // Draw the image to the canvas
    image(img, 0, 0);
}

window.setup = setup;
window.draw = draw;
