document.addEventListener("DOMContentLoaded",()=>{

const items=document.querySelectorAll(".future-item");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(40px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:800,

fill:"forwards"

});

}

});

});

items.forEach(item=>observer.observe(item));

});