function setup() {
    createCanvas(window.innerWidth, window.innerHeight);
}

// wrap offsets to keep values reasonable
const OFFSET_SIZE = 60;

// pattern offset for animation
let patternOffsetX = 0;
let patternOffsetY = 0;

function windowResized() {
    resizeCanvas(window.innerWidth, window.innerHeight);
}

function draw() {
    background("#f7f7ef");

    const patternMovementSpeed = 1

    // move pattern diagonally from bottom-left to top-right
    patternOffsetX -= patternMovementSpeed;
    patternOffsetY += patternMovementSpeed;

    patternOffsetX = (patternOffsetX + OFFSET_SIZE) % OFFSET_SIZE;
    patternOffsetY = patternOffsetY % OFFSET_SIZE;

    createHoundstoothPattern(patternOffsetX, patternOffsetY);
}

function createHoundstoothPattern(offsetX = 0, offsetY = 0) {
    const cols = Math.ceil(window.innerWidth / OFFSET_SIZE) + 1;
    const rows = Math.ceil(window.innerHeight / OFFSET_SIZE) + 1;

    for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
            const startX = i * OFFSET_SIZE - offsetX;
            const startY = j * OFFSET_SIZE - offsetY;

            const t = new Houndstooth(startX, startY, "#181a46");
            t.display();
        }
    }
}

// Source: https://www.graphicpear.com/houndstooth-seamless-pattern/
class Houndstooth {
    constructor(startX, startY, backgroundColour, size) {
        this.startX = startX
        this.startY = startY
        this.backgroundColour = backgroundColour
        this.size = size || 30
    }
    
    display() {
        fill(this.backgroundColour)
        
        // center square
        square(this.startX, this.startY, 30)
        
        // bottom left tooth
        quad(this.startX, this.startY, this.startX-30, this.startY+30, this.startX-15, this.startY+30, this.startX, this.startY+15)
        
        // bottom right tooth
        quad(this.startX+15, this.startY+30, this.startX, this.startY+45, this.startX, this.startY+60, this.startX+30, this.startY+30)
        
        // top left tooth
        triangle(this.startX+15, this.startY, this.startX+30, this.startY, this.startX+30, this.startY-15)
        
        // top right tooth
        triangle(this.startX+30, this.startY, this.startX+45, this.startY, this.startX+30, this.startY+15)
        
        noStroke()
    }
}
