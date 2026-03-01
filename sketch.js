let filas = 20;
let cols = 20;
let size = 30;

let grid = [];

let inicio = null;
let fin = null;

let abiertos = [];

let buscando = false;

let algoritmoSeleccionado = "";
let tipoTerreno = "pared";


function setup(){

    let canvas = createCanvas(cols*size, filas*size);
    canvas.parent("panel-centro");

    crearGrid();
}


function crearGrid(){

    for(let i=0;i<filas;i++){

        grid[i]=[];

        for(let j=0;j<cols;j++)
            grid[i][j]=new Nodo(i,j,size);
    }

    for(let i=0;i<filas;i++)
        for(let j=0;j<cols;j++)
            grid[i][j].agregarVecinos(grid,filas,cols);
}


function draw(){

    background(220);

    if(buscando)
        ejecutarPaso();

    for(let fila of grid)
        for(let nodo of fila)
            nodo.mostrar();
}


function mousePressed(){

    let col=floor(mouseX/size);
    let fila=floor(mouseY/size);

    if(col>=cols || fila>=filas)
        return;

    let nodo=grid[fila][col];

    if(!inicio){

        inicio=nodo;
        nodo.inicio=true;
        return;
    }

    if(!fin){

        fin=nodo;
        nodo.fin=true;
        return;
    }

    if(tipoTerreno=="pared"){

        nodo.pared=true;
    }

    if(tipoTerreno=="arena"){

        nodo.tipo="arena";
        nodo.costo=5;
    }

    if(tipoTerreno=="pantano"){

        nodo.tipo="pantano";
        nodo.costo=10;
    }
}


function seleccionarAlgoritmo(tipo){

    algoritmoSeleccionado=tipo;
}


function seleccionarTerreno(tipo){

    tipoTerreno=tipo;
}


function iniciarBusqueda(){

    if(!inicio || !fin || algoritmoSeleccionado=="")
        return;

    limpiarBusqueda();

    inicio.g=0;
    inicio.f=0;

    abiertos.push(inicio);

    buscando=true;
}


function ejecutarPaso(){

    if(abiertos.length==0){

        buscando=false;
        return;
    }

    let actual;

    if(algoritmoSeleccionado=="BFS")
        actual=abiertos.shift();

    else if(algoritmoSeleccionado=="DFS")
        actual=abiertos.pop();

    else{

        let mejor=0;

        for(let i=0;i<abiertos.length;i++)
            if(abiertos[i].f<abiertos[mejor].f)
                mejor=i;

        actual=abiertos.splice(mejor,1)[0];
    }

    actual.cerrado=true;

    if(actual==fin){

        buscando=false;
        reconstruir(actual);
        return;
    }

    for(let vecino of actual.vecinos){

        if(vecino.pared || vecino.cerrado)
            continue;

        let costoMovimiento;

        if(algoritmoSeleccionado=="BFS" || algoritmoSeleccionado=="DFS")
            costoMovimiento=1;
        else
            costoMovimiento=vecino.costo;

        let nuevoG=actual.g+costoMovimiento;

        if(!abiertos.includes(vecino) || nuevoG<vecino.g){

            vecino.g=nuevoG;

            if(algoritmoSeleccionado=="ASTAR")
                vecino.h=distancia(vecino,fin);
            else
                vecino.h=0;

            vecino.f=vecino.g+vecino.h;

            vecino.padre=actual;

            if(!abiertos.includes(vecino)){

                abiertos.push(vecino);
                vecino.abierto=true;
            }
        }
    }
}


function reconstruir(nodo){

    let actual=nodo;

    while(actual.padre){

        actual.camino=true;
        actual=actual.padre;
    }
}


function distancia(a,b){

    return abs(a.fila-b.fila)+abs(a.col-b.col);
}


function limpiarBusqueda(){

    abiertos=[];

    for(let fila of grid)
        for(let nodo of fila){

            nodo.abierto=false;
            nodo.cerrado=false;
            nodo.camino=false;

            nodo.g=Infinity;
            nodo.f=Infinity;
            nodo.padre=null;
        }
}


function reiniciar(){

    inicio=null;
    fin=null;

    abiertos=[];

    for(let fila of grid)
        for(let nodo of fila){

            nodo.inicio=false;
            nodo.fin=false;
            nodo.pared=false;

            nodo.tipo="normal";
            nodo.costo=1;

            nodo.abierto=false;
            nodo.cerrado=false;
            nodo.camino=false;

            nodo.padre=null;
        }

    buscando=false;
}
