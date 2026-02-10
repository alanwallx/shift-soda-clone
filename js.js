function jsMazeThing()
{
    class Dot {
        constructor(x, y, direction) {
            this.x = Math.floor(Math.random() * cols);
            this.y = Math.floor(Math.random() * rows);
            this.direction = "east";
            dots.push(this);
            logConsole("created new dot at " + this.x + "," + this.y);
        }
        // pick a random colour for the dot
        colours = ["blue", "green", "purple", "orange"];
        colour = this.colours[Math.floor(Math.random() * this.colours.length)];
        colour = "red";
        moveDot()
        {
            logConsole("inside moveDot, current position: " + this.x + "," + this.y + " direction: " + this.direction);
            const newDir = getNewDirection(this.x, this.y, this.direction); 
            this.x = newDir.x;
            this.y = newDir.y;
            this.direction = newDir.dir;
            renderDot(this.x, this.y, this.colour);
        }

    }
    // set up variables and constants
    let iWantDebug = false;
    let maze = [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ]
    const cols = maze[0].length;
    const rows = maze.length;
    const c = document.getElementById("myCanvas");
    const ctx = c.getContext("2d");
    const pixelSize = 10;
    c.width = cols * pixelSize;
    c.height = rows * pixelSize;
    const directionNames = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
    const coordinatesDisplay = document.getElementById("coordinates");
    let direction;
    let sleepTime = 35; // time in ms between each move, can be adjusted with the speed slider
    let dots = [];
    const dot1 = new Dot();


    // then render maze
    renderMaze();

    run();

    async function run() {
        for (let i = 0; i < 10000; i++) { // run it 10000 times
            logConsole("we have " + dots.length + " dots");
            renderMaze();
            dots.forEach((dot, index) => { // do this for each dot
                logConsole("moving dot " + index + " at position " + dot.x + "," + dot.y + " going " + dot.direction);
                dot.moveDot();
            });
            await sleep(sleepTime);
            iWantDebug && updateSpeedDisplay();
        }
    }

    function invertColour(event) {
        // get cursor position // todo move this to new function so we can use it for adding new dots too
        const rect = c.getBoundingClientRect();
        let x = event.clientX - rect.left;
        let y = event.clientY - rect.top;
        // translate to maze coords
        let mazeX = Math.floor(x / pixelSize);
        let mazeY = Math.floor(y / pixelSize);
        if (mazeX < 0 || mazeX >= cols || mazeY < 0 || mazeY >= rows) {
            //out of bounds
            return;
        }
        // invert colour
        if (maze[mazeY][mazeX] === 1) {
            maze[mazeY][mazeX] = 0;
        } else {
            maze[mazeY][mazeX] = 1;
        }
        renderMaze();
    }

    function renderMaze()
    {
        // clear canvas
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.fillStyle = "grey";
        for (let row = 0; row < maze.length; row++) {
            for (let col = 0; col < maze[row].length; col++) {
                if (maze[row][col] === 1) {
                    ctx.fillRect(col * pixelSize, row * pixelSize, pixelSize, pixelSize);
                }
            }
        }
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function renderDot(x, y, colour = "red")
    {
        logConsole("inside renderDot, rendering dot at " + x + "," + y);
        ctx.fillStyle = colour;
        ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        iWantDebug && (coordinatesDisplay.textContent = x + ", " + y);
    }


    function checkValid(x, y) {
        // check if next position is valid
        if (x < 0 || x >= cols || y < 0 || y >= rows) {
            logConsole(x + "," + y + " out of bounds");
            return false;
        }
        if (maze[y][x] === 0) {
            logConsole(x + "," + y + " valid");
            // logConsole("location at" + x + ", " + y + " is " + maze[y][x])
            return true;
        } else {
            logConsole(x + "," + y + " INvalid");
            // logConsole("location at" + x + ", " + y + " is " + maze[y][x])
            return false;
        }
    }

    function getNewDirection(x, y, dir){
        // logConsole("getting new direction, starting with " + dir);
        const loc = directionNames.indexOf(dir);
        // logConsole("location of current direction in array: " + loc + " which is " + directionNames[loc]);
        const directionsToTryNow = [
            directionNames[loc], // straight ahead
            directionNames[loc+1] ? directionNames[loc+1] : directionNames[loc-7], // 45 degrees clockwise
            directionNames[loc-1] ? directionNames[loc-1] : directionNames[loc+7], // 45 degrees anticlockwise
            directionNames[loc+2] ? directionNames[loc+2] : directionNames[loc-6], // 90 degrees clockwise
            directionNames[loc-2] ? directionNames[loc-2] : directionNames[loc+6], // 90 degrees anticlockwise
            directionNames[loc+3] ? directionNames[loc+3] : directionNames[loc-5], // 135 degrees clockwise
            directionNames[loc+4] ? directionNames[loc+4] : directionNames[loc-4], // 180 degrees
            directionNames[loc+5] ? directionNames[loc+5] : directionNames[loc-3], // 225 degrees clockwise
        ]
        // logConsole("directions to try now: " + directionsToTryNow);
        for (let i = 0; i < directionsToTryNow.length; i++) {
            const newDir = directionsToTryNow[i];
            // logConsole("checking direction: " + newDir);
            const nextPos = calculateNextPosition(x, y, newDir);
            if (checkValid(nextPos.x, nextPos.y)) {
                direction = newDir;
                // logConsole("direction " + newDir + " is valid, moving there");
                return { 
                    x: nextPos.x, 
                    y: nextPos.y, 
                    dir: direction 
                };
            }
        }
    }

    function calculateNextPosition(x, y, dir){
        logConsole("calculating next position from " + x + "," + y + " going " + dir);
        switch (dir) {
            case 'east':
                x++;
                break;
            case 'south':
                y++;
                break;
            case 'west':
                x--;
                break;
            case 'north':
                y--;
                break;
            case 'northeast':
                x++;
                y--;
                break;
            case 'southeast':
                x++;
                y++;
                break;
            case 'southwest':
                x--;
                y++;
                break;
            case 'northwest':
                x--;
                y--;
                break;
        }
        // logConsole("will be: " + x + "," + y);
        return {x: x, y: y};
    }

    // draw dots:
    window.addEventListener('click', invertColour);

    // restart button:
    const restartButton = document.querySelector('button[name="restart"]');
    restartButton.addEventListener('click', function() {
        run();
        sleepTime = 35; 
    });

    // stop button:
    const stopButton = document.querySelector('button[name="stop"]');
    stopButton.addEventListener('click', function() {
        // stop the run loop by setting sleep time to a very high value
        sleepTime = 999999;
    });

    // speed slider:
    const speedSlider = document.getElementById("speedRange");
    speedSlider.addEventListener('input', function() {
        sleepTime = 500-(parseInt(speedSlider.value)); // invert the slider value so that higher means faster
    });

    const commentsButton = document.querySelector('button[name="comments"]');
    commentsButton.addEventListener('click', function() {
        iWantDebug = !iWantDebug;
    });

    const speedDisplay = document.getElementById("speed");
    function updateSpeedDisplay() {
        speedDisplay.textContent = "Speed: " + sleepTime + "ms per move";
    }

    const newDotButton = document.getElementById("newDot");
    newDotButton.addEventListener('click', function() {
        // create a new dot and add it to the maze
        const newDot = new Dot();
        // newDot.draw();
    });

    // debugger
    function logConsole(text){
        if (iWantDebug) console.log(text);
    }
} // everything wrapped in jsMazeThing

window.addEventListener('DOMContentLoaded', function () {
    jsMazeThing();
});

    
