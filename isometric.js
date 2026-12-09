// Example: https://www.magnific.com/free-vector/abstract-background-with-isometric-cube-seamless-pattern-design_9465773.htm#fromView=keyword&page=1&position=1&uuid=c0587d99-e91c-498b-b371-249ac1ba19a3&track=ais_hybrid&query=Isometric+pattern

function setup() {
  createCanvas(385, 385);
}

function draw() {
  background(220);

  const widthCubeCount = 8;
  const heightCubeCount = 8;
  
  let startX = 0;
  let startY = 0;

  for (var i = 0; i < widthCubeCount; i++) {
    startY = 55 * i;

    for (var j = 0; j < heightCubeCount; j++) {
      if (i % 2 == 0) {
        startX = 60*j;
      } else {
        startX = (60*j) - 30;
      }

      const cube = new Cube(startX, startY);
      cube.draw();
    }
  }
}


class Cube {
  constructor(startX, startY) {
    this.startX = startX;
    this.startY = startY;
  }

  draw () {
      // Always draw shape in clockwise fashion, starting from shape's top-left point.
      // Consider top diamond's top-left to be the top-middle point.
    
    fill("#5798ae");
    quad(this.startX, this.startY, this.startX + 30, this.startY + 20, this.startX, this.startY + 40, this.startX - 30, this.startY + 20);

    fill("#cd8948");
    quad(this.startX, this.startY+40, this.startX+30, this.startY+20, this.startX+30, this.startY + 55, this.startX, this.startY+75);

    fill("#1e4870");
    quad(this.startX-30, this.startY+20, this.startX, this.startY+40, this.startX, this.startY+75, this.startX-30, this.startY+55);

    stroke("#f0e6c6");
    strokeWeight(1.5);
  }
}