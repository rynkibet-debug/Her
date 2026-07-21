/* ==========================================================================
                            STARS.JS
========================================================================== */

const canvas=document.getElementById("starCanvas");
const ctx=canvas.getContext("2d");

let stars=[];

resize();

window.addEventListener("resize",resize);

function resize(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

stars=[];

for(let i=0;i<250;i++)
{

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

r:Math.random()*2,

a:Math.random(),

s:Math.random()*0.015

});

}

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

stars.forEach(star=>{

star.a+=star.s;

if(star.a>1||star.a<0){

star.s*=-1;

}

ctx.beginPath();

ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

ctx.fillStyle=`rgba(255,255,255,${star.a})`;

ctx.fill();

});

requestAnimationFrame(draw);

}

draw();

/* Shooting stars */

setInterval(()=>{

const x=Math.random()*canvas.width;

const y=Math.random()*200;

shoot(x,y);

},6000);

function shoot(x,y){

let length=0;

const interval=setInterval(()=>{

ctx.beginPath();

ctx.moveTo(x+length,y+length*.45);

ctx.lineTo(

x+length+80,

y+length*.45+25

);

ctx.strokeStyle="rgba(255,255,255,.9)";

ctx.lineWidth=2;

ctx.stroke();

length+=18;

if(length>420){

clearInterval(interval);

}

},16);

}