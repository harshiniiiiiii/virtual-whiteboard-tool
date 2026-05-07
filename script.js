let canvas=document.getElementById('canvas')
let ctx=canvas.getContext('2d');
let color=document.querySelectorAll('.color');
let clear=document.querySelector('#clear')
let undo=document.getElementById('undo')
let redo=document.getElementById('redo');
let thickness=document.getElementById('volume')
let eraser = document.getElementById('eraser');
let isErasing = false;
let startX;
let startY;
let colorPicker=document.getElementById('color-picker');
let currentShape = null;

let circleBtn = document.getElementById('circle');
let squareBtn = document.getElementById('square');
let rectangleBtn = document.getElementById('rectangle');
let triangleBtn = document.getElementById('triangle');
let starBtn = document.getElementById('star');
let idx=0;

let imageData=[];

let LineThickness=3;



// console.log("hi",imageData);

canvas.width=600;
canvas.height=400;

// console.log(ctx);

imageData.push(ctx.getImageData(0,0,canvas.width,canvas.height))




let isDrawing=false;
let currentcolor='black';

//pc
canvas.addEventListener('mousedown',start);
canvas.addEventListener('mousemove',draw);
canvas.addEventListener('mouseup',stop);

//mobile
canvas.addEventListener('touchstart',start);
canvas.addEventListener('touchmove',draw);
canvas.addEventListener('touchend',stop);


function start(e){
    isDrawing=true;
    const rect = canvas.getBoundingClientRect();
    startX=e.clientX-rect.left;
    startY=e.clientY-rect.top;
    console.log(rect,rect.left,rect.top);
    ctx.beginPath();
    console.log(e.clientX,e.clientY)
    ctx.moveTo(e.clientX-rect.left,e.clientY-rect.top);
}


function draw(e){

    if(!isDrawing)return;

    // 
    if(currentShape)return;

    const rect=canvas.getBoundingClientRect();

    ctx.lineTo(e.clientX-rect.left,e.clientY-rect.top);

    ctx.lineWidth=LineThickness;

    ctx.lineCap='round';

    ctx.lineJoin='round';

    if(isErasing){

        ctx.strokeStyle='white';
    }
    else{

        ctx.strokeStyle=currentcolor;
    }

    ctx.stroke();
}

function stop(e){

    isDrawing=false;

    const rect=canvas.getBoundingClientRect();

    let endX=e.clientX-rect.left;
    let endY=e.clientY-rect.top;

    let width=endX-startX;
    let height=endY-startY;

    ctx.beginPath();

    ctx.strokeStyle=currentcolor;
    ctx.lineWidth=LineThickness;

    // CIRCLE
    if(currentShape==='circle'){

        let radius=Math.sqrt(width*width + height*height);

        ctx.arc(startX,startY,radius,0,Math.PI*2);

        ctx.stroke();
    }

    // SQUARE
    else if(currentShape==='square'){

        ctx.strokeRect(startX,startY,width,width);
    }

    // RECTANGLE
    else if(currentShape==='rectangle'){

        ctx.strokeRect(startX,startY,width,height);
    }

    // TRIANGLE
    else if(currentShape==='triangle'){

        ctx.moveTo(startX,startY);

        ctx.lineTo(endX,endY);

        ctx.lineTo(startX-width,endY);

        ctx.closePath();

        ctx.stroke();
    }

    // STAR
    else if(currentShape==='star'){
        let spikes=5;
        let outerRadius=40;
        let innerRadius=20;
        let rot=Math.PI/2*3
        let x=startX;
        let y=startY;
        ctx.moveTo(startX,startY-outerRadius);

        for(let i=0;i<spikes;i++){
            x=startX + Math.cos(rot)*outerRadius;
            y=startY + Math.sin(rot)*outerRadius;
            ctx.lineTo(x,y);
            rot += Math.PI/spikes;
            x=startX + Math.cos(rot)*innerRadius;
            y=startY + Math.sin(rot)*innerRadius;
            ctx.lineTo(x,y);
            rot += Math.PI/spikes;
        }

        ctx.closePath();
        ctx.stroke();
    }

    let image=ctx.getImageData(0,0,canvas.width,canvas.height);

    if(image){

        if(idx+1 < imageData.length-2){
            imageData.insert(idx+1,image);
        }
        else{
            imageData.push(image);
        }
        idx=idx+1;
    }

    console.log(imageData,idx)
}

function RemoveUndefined(){
    console.log(imageData.length);
    for(let i=0;i<imageData.length;i++){
        if(imageData[i]===undefined){
            delete imageData[i]; 
            console.log('removed');
        }  
    }
}

for(let i=0;i<color.length;i++){
    color[i].addEventListener('click',(e)=>{
        currentcolor=(color[i].id);
    })
}

colorPicker.addEventListener('input',(e)=>{
    currentcolor=e.target.value;
})

clear.addEventListener('click',()=>{
    ctx.clearRect(0, 0, canvas.width, canvas.height);
})

eraser.addEventListener('click',() => {
    isErasing=!isErasing;
});
circleBtn.addEventListener('click',()=>{
    currentShape='circle';
})
squareBtn.addEventListener('click',()=>{
    currentShape='square';
})
rectangleBtn.addEventListener('click',()=>{
    currentShape='rectangle';
})
triangleBtn.addEventListener('click',()=>{
    currentShape='triangle';
})
starBtn.addEventListener('click',()=>{
    currentShape='star';
})
pencil.addEventListener('click',()=>{
    currentShape=null;
    isErasing=false;
})




undo.addEventListener('click',(e)=>{
    // RemoveUndefined() 
    if(idx>=0){
       let image=imageData[idx-1];

        

          idx=idx-1;
          image=imageData[idx];
          console.log(idx,"idx")
             
        ctx.putImageData(image, 0, 0);
        
        
       
       
    } console.log(imageData)
   
})
redo.addEventListener('click',(e)=>{
    RemoveUndefined()
    if(idx<imageData.length){
       
          image=imageData[idx];
          idx++;
          console.log(idx,"idx")
             
        ctx.putImageData(image, 0, 0);
        
    }
})

thickness.addEventListener('change',(e)=>{
    LineThickness=(e.target.value);
})