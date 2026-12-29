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
    drawgrid()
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
const letter=document.getElementById("letter");
function save(){
    converttosvg(strokes,200,200,letter.value.charCodeAt(0))
    letter.value=String.fromCharCode(letter.value.charCodeAt(0)+1)
    clearctx()
    
    console.log(fontsvgs)
}


const fontsvgs={};

function converttosvg(strokes, width, height, charcode){
    let polylinetext=""
    for (const stroke of strokes){
        let polylinearr=[]
        for (const coord of stroke){
            polylinearr.push(`${coord.x},${coord.y}`);
        }
        polylinetext+=`<polyline points="${polylinearr.join(" ")}" fill="none" stroke="black" />\n`
    } 
    const svgcode=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewbox="300 200 200 200">\n<title>${charcode}</title>\n${polylinetext}</svg>`
    fontsvgs[`${charcode}`]=svgcode;
}


function drawgrid(){
const grid=document.getElementById("grid")

for (let i=0;i<26;i++){
    const newdiv=document.createElement("div");
    newdiv.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewbox="300 200 200 200">\n<title>79</title>\n<polyline points="302,204 302,205 302,206 302,207 302,208 302,213 303,225 304,231 305,244 305,248 306,253 306,258 306,259 306,264 306,268 306,271 306,274 306,278 306,280 306,285 306,289 306,290 306,292 306,296 306,298 306,302 306,303 306,308 306,313 306,315 305,319 305,323 304,325 304,328 303,332 303,334 303,338 303,341 303,343 303,346 303,348 303,349 303,350 303,352 303,354 303,355 303,358 303,358 303,361 303,362 303,364 303,366 303,368 303,370 303,373 303,374 303,377 303,379 304,381 304,382 305,384 305,385 305,386 306,388 306,389 306,390 306,392 306,393 306,394 306,394 306,395 306,396 306,397 306,398 306,398 306,398 306,399 307,399 308,399 310,399 312,399 326,395 357,390 374,388 398,386 412,386 417,386 422,386 429,386 431,386 437,386 440,386 446,386 451,386 453,385 458,385 462,384 464,384 468,384 472,384 474,384 477,384 480,384 481,384 484,385 487,386 489,386 490,386 491,386 493,386 494,386 494,386 495,386 496,386 497,386 497,386 497,382 497,374 497,358 497,317 496,293 494,284 494,270 493,262 492,260 492,258 491,255 491,254 491,251 491,249 491,246 491,245 491,243 491,242 491,241 491,240 491,238 491,236 491,235 491,234 491,234 491,232 491,230 491,230 491,228 491,227 491,225 492,224 492,220 492,218 492,217 492,215 492,214 492,213 492,211 492,210 492,210 492,208 492,207 492,206 492,206 492,205 492,204 492,203 491,203 491,202 490,202 489,202 488,202 486,202 480,202 475,202 455,203 431,204 422,204 405,204 398,204 390,204 382,204 378,204 371,204 364,203 360,203 353,203 347,203 345,202 338,202 329,201 325,201 319,200 314,199 312,198 308,198 306,197 304,197 302,197 302,197 301,197 299,196 298,196 298,196" fill="none" stroke="black" />\n</svg>`
    newdiv.classList.add("gridboxes")

    grid.append(newdiv);
}
}
