const drawer=document.getElementById("drawer");

drawer.width=800;
drawer.height=600;

const ctx=drawer.getContext("2d")
ctx.fillStyle="black"

window.addEventListener('load', ()=>{
    document.addEventListener('mousedown', start_painting);
    document.addEventListener('mouseup', stop_painting)
    document.addEventListener('mousemove', sketch)
    markbounds()
})
let strokes=[]
let currentstroke=[]

let coord={x:0,y:0}

let paint=false

function get_position(event){
    const rect=drawer.getBoundingClientRect();
    coord.x=event.clientX-rect.left;
    coord.y=event.clientY-rect.top;
}

function start_painting(event){
    paint=true;
    get_position(event)
    currentstroke=[]
}
function stop_painting(){
    paint=false;
    if (currentstroke.length>0){
        strokes.push(currentstroke)
    }
    currentstroke=[]
    
    console.log(strokes)
    
}

function sketch(event){
    if (!paint) return;

    ctx.beginPath();
    ctx.strokeStyle='black'
    ctx.moveTo(coord.x,coord.y);
    get_position(event)
    ctx.lineTo(coord.x,coord.y);
    if (coord.x<=800 && coord.x>=0 && coord.y>=0 && coord.y<=600){
    currentstroke.push({x:coord.x,y:coord.y})
    }
    
    ctx.stroke();
    

}

function clearctx(){
    ctx.clearRect(0,0,drawer.width,drawer.height);
    strokes=[]
    markbounds()
}

function markbounds(){
    ctx.beginPath();
    ctx.strokeStyle='grey'
    ctx.moveTo(0,200);
    ctx.lineTo(800,200);
    ctx.stroke()
    ctx.moveTo(0,400);
    ctx.lineTo(800,400);
    ctx.stroke()
    ctx.moveTo(300,0);
    ctx.lineTo(300,600);
    ctx.stroke()
    ctx.moveTo(500,0);
    ctx.lineTo(500,600);
    ctx.stroke()
}