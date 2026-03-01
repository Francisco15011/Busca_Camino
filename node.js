class Nodo {

    constructor(fila, col, size){

        this.fila = fila;
        this.col = col;

        this.x = col * size;
        this.y = fila * size;

        this.size = size;

        this.vecinos = [];

        // estados
        this.inicio = false;
        this.fin = false;
        this.pared = false;

        this.abierto = false;
        this.cerrado = false;
        this.camino = false;

        // COSTOS 
        this.tipo = "normal";
        this.costo = 1;

        this.g = Infinity;
        this.h = 0;
        this.f = Infinity;

        this.padre = null;
    }

    mostrar(){

        if(this.inicio)
            fill(0,0,255);

        else if(this.fin)
            fill(128,0,128);

        else if(this.pared)
            fill(0);

        else if(this.tipo == "arena")
            fill(255,165,0);

        else if(this.tipo == "pantano")
            fill(139,69,19);

        else if(this.camino)
            fill(255,255,0);

        else if(this.cerrado)
            fill(255,0,0);

        else if(this.abierto)
            fill(0,255,0);

        else
            fill(255);

        stroke(200);
        rect(this.x, this.y, this.size, this.size);
    }

    agregarVecinos(grid, filas, cols){

        if(this.fila > 0)
            this.vecinos.push(grid[this.fila-1][this.col]);

        if(this.fila < filas-1)
            this.vecinos.push(grid[this.fila+1][this.col]);

        if(this.col > 0)
            this.vecinos.push(grid[this.fila][this.col-1]);

        if(this.col < cols-1)
            this.vecinos.push(grid[this.fila][this.col+1]);
    }
}
