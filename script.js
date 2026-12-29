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
    converttosvg(strokes,50,50,letter.value.charCodeAt(0))
    letter.value=String.fromCharCode(letter.value.charCodeAt(0)+1)
    clearctx()
    drawgrid()
}


let fontsvgs={};

function converttosvg(strokes, width, height, charcode){
    let polylinetext=""
    for (const stroke of strokes){
        let polylinearr=[]
        for (const coord of stroke){
            polylinearr.push(`${coord.x},${coord.y}`);
        }
        polylinetext+=`<polyline points="${polylinearr.join(" ")}" fill="none" stroke="black" />\n`
    } 
    const svgcode=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewbox="300 200 200 200" stroke-width="10">\n<title>${charcode}</title>\n${polylinetext}</svg>`
    fontsvgs[`${charcode}`]=svgcode;
}


function drawgrid(){
const grid=document.getElementById("grid")
grid.innerHTML=""
for (let i=0;i<26;i++){
    const newtitle=document.createElement("p");
    const newdiv=document.createElement("div");
    newtitle.innerHTML=String.fromCharCode(65+i)
    if (fontsvgs[`${65+i}`]!==undefined){
        newdiv.innerHTML=fontsvgs[`${65+i}`]
        newtitle.innerHTML=""
    }
        newdiv.classList.add("gridboxes")
    
    grid.append(newdiv);
    newdiv.append(newtitle);
}
for (let i=0;i<26;i++){
    const newdiv=document.createElement("div");
        const newtitle=document.createElement("p");
            newtitle.innerHTML=String.fromCharCode(97+i)


    if (fontsvgs[`${97+i}`]!==undefined){
        newdiv.innerHTML=fontsvgs[`${97+i}`]
                        newtitle.innerHTML=""

    }
        newdiv.classList.add("gridboxes")

    grid.append(newdiv);
        newdiv.append(newtitle);

}
for (let i=0;i<10;i++){
    const newdiv=document.createElement("div");
        const newtitle=document.createElement("p");
                    newtitle.innerHTML=String.fromCharCode(48+i)


    if (fontsvgs[`${48+i}`]!==undefined){
        newdiv.innerHTML=fontsvgs[`${48+i}`]
                newtitle.innerHTML=""

    }
        newdiv.classList.add("gridboxes")

    grid.append(newdiv);
        newdiv.append(newtitle);

}
}


function selectfile(accept='*/', multiple=false){
    return new Promise((resolve)=>{
        const input=document.createElement("input");
        input.type='file'
        input.accept=accept
        input.multiple=false

        input.onchange=()=>{
            const files=Array.from(input.files);
            resolve(multiple ? files: files[0] || null);
        };

        input.oncalcel=()=>{
            resolve(multiple ? []: null);
        };
        input.click();

    });
    
}

document.getElementById('importbtn').addEventListener('click', async ()=>{
    const file = await selectfile(".json");
    if (!file) return;
    
    const text=await file.text();
    fontsvgs=JSON.parse(text);
    drawgrid();
})


function exportjson(){
    jason=JSON.stringify(fontsvgs,null,2);
    const bob=new Blob([jason], {type:"application.json"});
    const url=URL.createObjectURL(bob);

    const link=document.createElement("a")
    link.href=url
    link.download="fontsvgs.json"
    link.click()

    URL.revokeObjectURL(url)


}



function clearboxes(){
    fontsvgs={}
    drawgrid()
}
