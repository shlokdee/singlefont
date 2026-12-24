const drawer=document.getElementById("drawer");

drawer.width=800;
drawer.height=600;

const ctx=drawer.getContext("2d")
ctx.fillStyle="black"

window.addEventListener('load', ()=>{
    document.addEventListener('mousedown', start_painting);
    document.addEventListener('mouseup', stop_painting)
    document.addEventListener('mousemove', sketch)
})

let coord={x:0,y:0}

let paint=false

function get_position(event){
    coord.x=event.clientX;
    coord.y=event.clientY
}

function start_painting(event){
    paint=true;
    get_position(event)
}
function stop_painting(){
    paint=false;
}

function sketch(event){
    if (!paint) return;

    ctx.beginPath();
    ctx.strokeStyle='black'
    ctx.moveTo(coord.x,coord.y);
    get_position(event)
    ctx.lineTo(coord.x,coord.y);
    ctx.stroke();
}

function clearctx(){
    ctx.clearRect(0,0,drawer.width,drawer.height);
}