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
            }
        }
       this.drawGrid();
       
    }
    drawGrid(){
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                let x = c * this.cell_size;
                let y = r * this.cell_size;
                this.ctx.strokeStyle = "#cccccc";
                this.ctx.strokeRect(x,y,this.cell_size,this.cell_size);
                
            }
        }
    }
    drawObject(obj){
        this.ctx.fillStyle = obj.color;
        this.ctx.fillRect(obj.x,obj.y,obj.width,obj.height);
    }
    start(){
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

        for (const cp of checkpoints) {
            if (cp.level === 1) {
                check(cp);
            }
        }

        for (const obj of this.objectList) {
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
