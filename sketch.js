function setup() {
    createCanvas(window.innerWidth, window.innerHeight);
}

function windowResized() {
    resizeCanvas(window.innerWidth, window.innerHeight);
}

function draw() {
    background("#f7f7ef");
    let startX = 20;
    let startY = 20;
    
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            startX = 60 * i
            startY = 60 * j
            
            const t = new Houndstooth(startX, startY, "#181a46")
            t.display()
        }
    }
}

// Source: https://www.graphicpear.com/houndstooth-seamless-pattern/
class Houndstooth {
    constructor(startX, startY, backgroundColour) {
        this.startX = startX
        this.startY = startY
        this.backgroundColour = backgroundColour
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
