//main file for gameloop
class GameEngine {
    constructor(canvasID, rows, cols, cell_size) {
        this.canvas = document.getElementById(canvasID);
        this.ctx = this.canvas.getContext("2d");
        this.keyList = {};
        this.objectList = [];

        this.gridLayout = [];

        this.player = new Player(); 
        this.objectList.push(this.player);

        this.rows = rows;
        this.cols = cols;
        this.cell_size = cell_size;
        this.initInput();

    }
    initInput() {
        window.addEventListener("keydown", (e) => {
            this.keyList[e.key] = true; 
        })
        window.addEventListener("keyup", (e) => {
            this.keyList[e.key] = false;
        })
    }
    createGrid() {
        for (let r = 0; r < this.rows; r++) {
            this.gridLayout[r] = [];
            for (let c = 0; c < this.cols; c++) {
                this.gridLayout[r][c] = 0;
                if (c >= 6 && c <= 23 && r >= 9 && r <= 13 ||
                    c == 0 ||
                    c == this.cols - 1 ||
                    r == 0 ||
                    r == this.rows - 1 ||
                    c >= 6 && c <= 7 && r >= 5 && r <= 8 ||
                    c >= 22 && c <= 23 && r >= 5 && r <= 8 ||
                    c >= 14 && c <= 15 && r >= 1 && r <= 4) {
                    this.gridLayout[r][c] = 1;
                }
                if (c >= 24 && c <= 28 && r >= 10 && r <= 11 ||
                    c >= 14 && c <= 15 && r >= 5 && r <= 8 ||
                    c >= 1 && c <= 5 && r >= 10 && r <= 11) {
                    this.gridLayout[r][c] = 2;
                }
                if (c <= 14 && c >= 13 && r >= 14 && r <= 18) {
                    this.gridLayout[r][c] = 3;
                }
            }
        }
       this.drawGrid();
       
    }
    drawGrid(){
        // 0 = track || 1 = obstacle(collide)
        // 2 = checkpoint(check if player drove over) || 3 = finish line
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                let x = c * this.cell_size;
                let y = r * this.cell_size;
                if (this.gridLayout[r][c] == 0) {
                    this.ctx.fillStyle = "white";
                }
                else if (this.gridLayout[r][c] == 1) {
                    this.ctx.fillStyle = "darkgrey";
                }
                else if (this.gridLayout[r][c] == 2) {
                    this.ctx.fillStyle = "lightgreen";
                }
                else if (this.gridLayout[r][c] == 3) {
                    this.ctx.fillStyle = "green";
                }
                this.ctx.strokeStyle = "#cccccc";
                this.ctx.strokeRect(x, y, this.cell_size, this.cell_size);
                this.ctx.fillRect(x, y, this.cell_size, this.cell_size);
                
            }
        }
    }
    drawObject(obj){
        this.ctx.fillStyle = obj.color;
        this.ctx.fillRect(obj.x,obj.y,obj.width,obj.height);
    }
    start(){
        this.createGrid();
        console.log(this.player.x)
        requestAnimationFrame(() => this.gameLoop());
    }
    gameLoop(){

        this.player.hanteraStyrning(this.keyList);
        this.player.uppdatera();
        //1. handle input
        //2. update all objects
        //3. clear screen
        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height)
        //4. redraw everything
        this.drawGrid();
        for(let obj of this.objectList){
            obj.rita(this.ctx);
        }
        //5. request next frame
        requestAnimationFrame(() => this.gameLoop());
    }
}
window.onload = () => {
    const game = new GameEngine("canvas",20,30,20);
    game.start();
}
